import React, { useState } from 'react';
import {Grid, Stack} from '@mui/material';
import PageLayout from '../layouts/PageLayout';
import { useAppointments } from '../hooks/useFetchAppointments';
import { useFetchInSiteTrucks } from '../hooks/useFetchInSiteTrucks';
import { Link } from 'react-router-dom';
import {useFetchWarehouses} from "../hooks/useFetchWarehouses.ts";
import DashboardAppointmentsCard from "../components/DashboardAppointmentsCard.tsx";
import DashboardWarehousesCard from "../components/DashboardWarehouseCard.tsx";
import {useFetchPurchaseOrders} from "../hooks/useFetchOrders.ts";
import DashboardPurchaseOrdersCard from "../components/DashboardOrdersCard.tsx";
const DashboardPage = () => {
    const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toLocaleDateString('en-CA'));

    const { data: appointments = [] } = useAppointments(selectedDate);
    const { data: trucksOnSite } = useFetchInSiteTrucks(selectedDate);
    const { data: warehouses = [] } = useFetchWarehouses();
    const { data: orders = [] } = useFetchPurchaseOrders(selectedDate);
    console.log(orders)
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
                    <DashboardWarehousesCard warehouses={warehouses} />
                </Grid>
                <Grid item xs={12}>
                    <DashboardPurchaseOrdersCard
                        selectedDate={selectedDate}
                        purchaseOrders={orders ?? []}
                    />
                </Grid>
            </Stack>
        </PageLayout>
    );
};

export default DashboardPage;
