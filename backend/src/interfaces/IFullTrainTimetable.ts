import { IAllTrainTimeTable } from "./IAllTrainTimeTable.js";
import { IEdrTrainTimeTable } from "./IEdrTrainTimeTable.js";

export interface IFullTrainTimetable extends IAllTrainTimeTable, IEdrTrainTimeTable { }