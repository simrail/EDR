import { IAllServerTrain } from "./IAllServerTrain.js";
import { IEdrServerTrain } from "./IEdrServerTrain.js";
import { IFullTrainTimetable } from "./IFullTrainTimetable.js";

export interface IFullServerTrain extends IAllServerTrain, IEdrServerTrain {
    timetable: IFullTrainTimetable[];
}