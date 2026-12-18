import React from 'react';
import { Table, TableBody, TableCell, TableRow } from 'flowbite-react';
import { Train } from '@simrail/types';
import { useTranslation } from 'react-i18next';
import { TrainTimeTableRow } from '.';

type Props = {
    trainNumber: string | undefined;
    trainDetails: Train;
    trainTimeTable: TrainTimeTableRow[];
}

export const TrainDetails: React.FC<Props> = ({ trainDetails, trainNumber, trainTimeTable }) => {
    const { t } = useTranslation();

    return (
        <div className="child:!rounded-none child:shadow-none">
            <Table striped={true}>
                <TableBody>
                    <TableRow>
                        <TableCell>
                            {t("DRIVER_DETAILS_train_number")}:
                        </TableCell>
                        <TableCell>
                            {trainNumber}
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>
                            {t("DRIVER_DETAILS_start_station")}:
                        </TableCell>
                        <TableCell>
                            {trainDetails.StartStation}
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>
                            {t("DRIVER_DETAILS_end_station")}:
                        </TableCell>
                        <TableCell>
                            {trainDetails.EndStation}
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>
                            {t("DRIVER_DETAILS_service_type")}:
                        </TableCell>
                        <TableCell>
                            {trainTimeTable[0].trainType}
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>
                            {t("DRIVER_DETAILS_train_model")}:
                        </TableCell>
                        <TableCell>
                            {trainDetails.Vehicles[0]}
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    );
}