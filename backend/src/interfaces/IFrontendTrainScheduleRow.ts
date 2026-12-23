import { IEdrTrainTimeTable } from "./IEdrTrainTimeTable.js";
import { ISpeedLimit } from "./ISpeedLimit.js";

export interface IFrontendTrainScheduleRow extends IEdrTrainTimeTable {
    actualArrivalObject: Date,
    actualDepartureObject: Date,
    scheduledArrivalObject: Date,
    scheduledDepartureObject: Date,
    speedLimitsToNextStation: ISpeedLimit[],
}