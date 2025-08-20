import React, { useState } from 'react';
import {Grid, Stack} from '@mui/material';
import PageLayout from '../layouts/PageLayout';
import { useAppointments } from '../hooks/useFetchAppointments';
import { useFetchInSiteTrucks } from '../hooks/useFetchInSiteTrucks';
import { Link } from 'react-router-dom';
import {useFetchWarehouses} from "../hooks/useFetchWarehouses.ts";
import DashboardAppointmentsCard from "../components/DashboardAppointmentsCard.tsx";
import WarehousesCard from "../components/DashboardWarehouseCard.tsx";
const DashboardPage = () => {
    const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toLocaleDateString('en-CA'));

    const { data: appointments = [] } = useAppointments(selectedDate);
    const { data: trucksOnSite } = useFetchInSiteTrucks(selectedDate);
    const { data: warehouses = [] } = useFetchWarehouses();
    console.log(warehouses)
    return (
        <PageLayout title="Dashboard">
            <Stack direction="column" >
                <Grid item xs={12}>
                    <DashboardAppointmentsCard
                        selectedDate={selectedDate}
                        setSelectedDate={setSelectedDate}
                        appointments={appointments}
                        trucksOnSite={trucksOnSite}
                    />
                </Grid>
                <Grid item xs={12}>
                    <WarehousesCard warehouses={warehouses} />
                </Grid>
            </Stack>
        </PageLayout>
    );
};

export default DashboardPage;
