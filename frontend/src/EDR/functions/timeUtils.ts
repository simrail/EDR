import { addDays, differenceInMinutes, set, subDays } from "date-fns";

export const getDateWithHourAndMinutes = (dateNow: Date, expectedHours: number, expectedMinutes: number, isArrivalNextDay: boolean, isArrivalPreviousDay: boolean) => {
    if (isArrivalNextDay) {
        return set(addDays(dateNow, 1), { hours: expectedHours, minutes: expectedMinutes })
    } else if (isArrivalPreviousDay) {
        return set(subDays(dateNow, 1), { hours: expectedHours, minutes: expectedMinutes })
    } else {
        return set(dateNow, { hours: expectedHours, minutes: expectedMinutes });
    }
}

export const getTimeDelay = (actual: Date, expected: Date) =>
    differenceInMinutes(actual, expected);
