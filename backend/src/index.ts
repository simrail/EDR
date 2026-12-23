import express from "express";
import morgan from "morgan";
import cors, { CorsOptions } from "cors";
import compression from "compression";
import fs from "node:fs";
import Cron from "cron";
const app = express();
const Logger = morgan('tiny');

import { dispatchController, trainTimetableController } from "./dispatchController.js";
import { getServerList, getStationsList, getTrainsListForPost, getServerTz, getPlayer, getFullTimetable, getSpeedLimitsFromSimkol, getServerCodeList, getTrainsList, getServerTime, getEdrTimetable } from "./serverController.js";
import helmet from "helmet";
import { ISpeedLimitApi } from "./interfaces/ISpeedLimitApi.js";
import { ISpeedLimit } from "./interfaces/ISpeedLimit.js";
import { ConvertSpeedsApiToInternal } from "./helper/speedLimitHelper.js";
import { ICompleteTrainList } from "./interfaces/ICompleteTrainList.js";
import { IFullServerTrain } from "./interfaces/IFullServerTrain.js";
import { IFullTrainTimetable } from "./interfaces/IFullTrainTimetable.js";
import { IAllServerTrain } from "./interfaces/IAllServerTrain.js";
import { IEdrServerTrain } from "./interfaces/IEdrServerTrain.js";

let completeTrainList: ICompleteTrainList = {};
let speeds: ISpeedLimit[];
const updateTimetable = async () => {
    try {
        const serverList = await getServerCodeList();
        const fullTimetableList = await Promise.all(serverList.map(serverCode => getFullTimetable(serverCode)));
        const edrTimetableList = await Promise.all(serverList.map(serverCode => getEdrTimetable(serverCode)));
        for (const serverCode of serverList) {
            try {
                const response1 = fullTimetableList[serverList.indexOf(serverCode)];

                const detailedTimetable = response1.data as IAllServerTrain[];
                const response2 = edrTimetableList[serverList.indexOf(serverCode)];
                const edrTimetable = response2.data as IEdrServerTrain[];

                const finalTimetable: IFullServerTrain[] = detailedTimetable.map(entry => {
                    const edrEntry = edrTimetable.find(edrEntry => edrEntry.trainNoLocal === entry.trainNoLocal);

                    return {
                        ...entry,
                        usageNotes: edrEntry?.usageNotes,
                        ownNotes: edrEntry?.ownNotes,
                        isQualityTracked: edrEntry?.isQualityTracked,
                        isOverGauge: edrEntry?.isOverGauge,
                        isOverWeight: edrEntry?.isOverWeight,
                        isOtherExceptional: edrEntry?.isOtherExceptional,
                        isHighRiskCargo: edrEntry?.isHighRiskCargo,
                        isDangerousCargo: edrEntry?.isDangerousCargo,
                        carrierName: edrEntry?.carrierName,
                        timetable: entry.timetable.map((row, i) => {
                            const edrTimetableEntry = edrEntry?.timetable?.find(edrRow => edrRow.indexOfPoint === i);
                            const stopType = row?.stopType?.toLowerCase();
                            let stopTypeNumber = 0;
                            if (stopType === 'commercialstop') {
                                stopTypeNumber = 1;
                            } else if (stopType === 'noncommercialstop') {
                                stopTypeNumber = 2;
                            }

                            return {
                                ...row,
                                actualArrivalTime: edrTimetableEntry?.actualArrivalTime,
                                actualDepartureTime: edrTimetableEntry?.actualDepartureTime,
                                confirmedBy: edrTimetableEntry?.confirmedBy,
                                indexOfPoint: i,
                                isActive: edrTimetableEntry?.isActive,
                                isConfirmed: edrTimetableEntry?.isConfirmed,
                                isStoped: edrTimetableEntry?.isStoped,
                                leftTrack: edrTimetableEntry?.leftTrack,
                                plannedStop: edrTimetableEntry?.plannedStop,
                                stopDuration: edrTimetableEntry?.stopDuration,
                                stopTypeNumber,
                                timetableType: edrTimetableEntry?.timetableType,
                            } as IFullTrainTimetable;
                        }).toSorted((entry1, entry2) => new Date(entry1.arrivalTime || 0).getTime() - new Date(entry2.arrivalTime || 0).getTime()),
                    } as IFullServerTrain;
                });

                completeTrainList[serverCode] = finalTimetable;
            } catch (e: any) {
                console.log(`[${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}] Error while fetching server timetable (${serverCode}), skipping update!`);
                console.log(e.message);
            };
        }
    } catch {
        console.log("Cannot fetch server code list, skipping timetable update!");
    };
}

const updateSpeedLimits = () => {
    getSpeedLimitsFromSimkol().then((result) => speeds = ConvertSpeedsApiToInternal(result.data)).catch(() => {
        console.log("Error while fetching speed limits from the API, falling back to the bundled version!");
        speeds = ConvertSpeedsApiToInternal(JSON.parse(fs.readFileSync("../speeds.json", "utf8")) as ISpeedLimitApi[]);
    });
}

const cronTimetableUpdater = new Cron.CronJob(
    '30 0,8,16 * * *',
    () => { void updateTimetable() },
    null,
    false,
    'Europe/Warsaw'
);

const cronSpeedLimitUpdater = new Cron.CronJob(
    '0 4 * * *',
    () => { updateSpeedLimits() },
    null,
    false,
    'Europe/Warsaw'
);

cronTimetableUpdater.start();
cronSpeedLimitUpdater.start();
updateSpeedLimits();
await updateTimetable();

const corsConfig: CorsOptions = {
    allowedHeaders: "content-type",
    maxAge: 3600
};

app.use(cors(corsConfig)).use(Logger).use(helmet()).use(express.json()).use(compression());
app
    .get("/", (req: express.Request, res: express.Response) => res.send("Simrail Community EDR"))
    .get("/servers", getServerList)
    .get("/server/time/:serverCode", getServerTime)
    .get("/server/tz/:serverCode", getServerTz)
    .get("/stations/:serverCode", getStationsList)
    .get("/trains/:serverCode", getTrainsList)
    .get("/trains/:serverCode/:post", (req: express.Request, res: express.Response) => getTrainsListForPost(req, res, completeTrainList[typeof req.params.serverCode === 'string' ? req.params.serverCode : req.params.serverCode?.[0]]))
    .get("/dispatch/:serverCode/:post", (req: express.Request, res: express.Response) => dispatchController(req, res, completeTrainList[typeof req.params.serverCode === 'string' ? req.params.serverCode : req.params.serverCode?.[0]]))
    .get("/train/:serverCode/:trainNo", (req: express.Request, res: express.Response) => trainTimetableController(req, res, completeTrainList[typeof req.params.serverCode === 'string' ? req.params.serverCode : req.params.serverCode?.[0]], speeds))
    .get("/steam/:steamId", getPlayer);
app.listen(process.env.LISTEN_PORT);

console.log("🚆 Simrail Community EDR backend v2.8");
console.log("💻 https://github.com/simrail/EDR");
console.log("🐛 https://github.com/simrail/EDR/issues")
