import { newInternalIdToSrId, POSTS } from "./config.js";
import express from "express";
import { getStationTimetable } from "./dataTransformer/stations.js";
import { getTrainTimetable } from "./dataTransformer/train.js";
import keyBy from "lodash/keyBy.js";
import sortBy from "lodash/sortBy.js"
import { IFrontendStationTrainRow } from "./interfaces/IFrontendStationTrainRow.js";
import { IEdrServerTrain } from "./interfaces/IEdrServerTrain.js";
import { ISpeedLimit } from "./interfaces/ISpeedLimit.js";

const mergePostRows = (allPostsResponse: IFrontendStationTrainRow[][]) => {
    const primaryPostRows = allPostsResponse[0];
    const secondaryPostsRows = allPostsResponse.slice(1);

    const keyedSecondaryPostsRows = secondaryPostsRows.map((secondaryPostRows) => keyBy(secondaryPostRows, 'trainNoLocal'));

    // Handle stations that have multiple posts, merge their data into a single entry
    const mergedPostsRows = primaryPostRows.reduce((acc, v) => [
        ...acc,
        {
            ...v,
            secondaryPostsRows: keyedSecondaryPostsRows.map((kspr) => kspr[v.trainNoLocal]).filter((row): row is Exclude<typeof row, undefined> => row !== undefined)
        }
    ], new Array<IFrontendStationTrainRow>());

    const keyedFirstPostTrains = keyBy(primaryPostRows, 'trainNoLocal');

    for (const secondaryPostTrains of secondaryPostsRows) {
        for (const train of secondaryPostTrains) {
            if (!keyedFirstPostTrains[train.trainNoLocal]) {
                mergedPostsRows.push(train);
            }
        }
    }

    return sortBy(mergedPostsRows, 'scheduledArrivalObject');
}

export function dispatchController(req: express.Request, res: express.Response, trainList: IEdrServerTrain[]) {
    const { post } = req.params;
    if (typeof post !== 'string') {
        return;
    }

    if (trainList === undefined || trainList === null) {
        console.error("Timetable is empty, cannot process dispatch request!")
        return res.sendStatus(500);
    }

    if (!newInternalIdToSrId[post]) {
        return res.status(400).send({
            "error": "PEBKAC",
            "message": "Server or post is not supported"
        });
    }

    try {
        const mergePosts = req.query.mergePosts === "true";
        const postsToFetch = mergePosts ? POSTS[post] : [newInternalIdToSrId[post]];
        const data = postsToFetch.map(post => getStationTimetable(post, trainList));
        const mergedPosts = mergePostRows(data);
        return res
            .setHeader("Cache-control", 'public, max-age=28800 stale-if-error=604800 must-revalidate')
            .send(mergedPosts);
    } catch (e) {
        console.error("Internal server error on dispatch timetable ", e);
        return res.sendStatus(500);
    }
}

export function trainTimetableController(req: express.Request, res: express.Response, trainList: IEdrServerTrain[], speedLimits: ISpeedLimit[]) {
    const { trainNo } = req.params;
    if (typeof trainNo !== 'string') {
        return;
    }

    if (trainList === undefined || trainList === null) {
        console.error("Timetable is empty, cannot process train timetable request!")
        return res.sendStatus(500);
    }

    try {
        const data = getTrainTimetable(trainNo, trainList, speedLimits);
        res
            .setHeader("Cache-control", 'public, max-age=28800 stale-if-error=604800 must-revalidate')
            .send(data);
    } catch (e) {
        console.error("Internal server error on train timetable ", e);
        return res.sendStatus(500);
    }
}
