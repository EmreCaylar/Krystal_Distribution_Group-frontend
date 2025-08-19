import React, { useState } from 'react';
import {Box, Typography, Grid, Paper, TextField, CircularProgress, Chip, Select, MenuItem} from '@mui/material';
import PageLayout from '../layouts/PageLayout';
import { useAppointments } from '../hooks/useFetchAppointments';
import { useFetchInSiteTrucks } from '../hooks/useFetchInSiteTrucks';
import { Link } from 'react-router-dom';
import {useFetchWarehouses} from "../hooks/useFetchWarehouses.ts";
const DashboardPage = () => {
    const [selectedDate, setSelectedDate] = useState<string>(() => {
        const today = new Date();
        return today.toLocaleDateString('en-CA');
    });

    const [selectedSeller, setSelectedSeller] = useState("all"); // default is "all"
    const { data: appointments = [], isLoading: appointmentsLoading } = useAppointments(selectedDate);
    const { data: trucksOnSite, onSiteLoading } = useFetchInSiteTrucks(selectedDate);

    const { data: warehouses = [], isLoading, isError } = useFetchWarehouses();


    const totalWarehouses = Array.isArray(warehouses) ? warehouses.length : 0;
    const totalCapacity = Array.isArray(warehouses)
        ? warehouses.reduce((sum, w) => sum + w.capacityInKT, 0)
        : 0;
    const uniqueSellers = Array.isArray(warehouses)
        ? Array.from(
            new Map(
                warehouses
                    .map((w) => w.seller)
                    .filter(Boolean)
                    .map((s) => [s.sellerId, s]) // use UUID as key
            ).values()
        )
        : [];

    console.log("seller: ", uniqueSellers)
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedDate(e.target.value);
    };

    // Compute appointment status counts
    const completedCount = Array.isArray(appointments) ? appointments.filter(a => a.completed).length : 0;
    const inProgressCount = Array.isArray(appointments) ? appointments.filter(a => !a.completed && a.onSite).length : 0;
    const waitingCount = Array.isArray(appointments) ? appointments.filter(a => !a.completed && !a.onSite).length : 0;

    return (
        <PageLayout title="Dashboard">


            <Grid item xs={12}>
                <Paper
                    sx={{
                        p: 3,
                        display: 'flex',
                        justifyContent: 'space-between',
                        '&:hover': { boxShadow: 6 },
                        mb: 2, // adds margin below this paper
                    }}
                >
                    {/* Calendar outside Link */}
                    <TextField
                        type="date"
                        value={selectedDate}
                        onChange={handleDateChange}
                        InputLabelProps={{ shrink: true }}
                        sx={{ bgcolor: "#fcfcfc", width: 200, mr: 2 }} // fixed width
                    />

                    <Link to="/appointments" style={{ textDecoration: 'none', flex: 1, display: 'flex', justifyContent: 'space-between' }}>
                        {/* Total Appointments */}
                        <Box sx={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                            <Typography variant="h6">Total Appointments</Typography>
                            <Typography variant="h4">{appointments.length}</Typography>
                        </Box>

                        {/* Appointments by Status */}
                        <Box sx={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                            <Typography variant="h6">Status</Typography>
                            <Chip label={`Completed: ${completedCount}`} color="success" sx={{ mb: 0.5 }} />
                            <Chip label={`In Progress: ${inProgressCount}`} color="warning" sx={{ mb: 0.5 }} />
                            <Chip label={`Waiting: ${waitingCount}`} color="default" />
                        </Box>

                        {/* Trucks on Site */}
                        <Box sx={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                            <Typography variant="h6">Trucks on Site</Typography>
                            <Typography variant="h4">{trucksOnSite}</Typography>
                        </Box>
                    </Link>
                </Paper>
                <Paper
                    sx={{
                        p: 3,
                        display: "flex",
                        justifyContent: "space-between",
                        "&:hover": { boxShadow: 6 },
                    }}
                >
                    <Box sx={{ width: 200, mr: 2 }} />
                    {/* Total Warehouses */}
                    <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
                        <Typography variant="h6">Total Warehouses</Typography>
                        <Typography variant="h4">{totalWarehouses}</Typography>
                    </Box>

                    {/* Total Capacity */}
                    <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
                        <Typography variant="h6">Total Capacity</Typography>
                        <Typography variant="h4">{totalCapacity} KT</Typography>
                    </Box>

                    {/* Sellers */}
                    <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
                        <Typography variant="h6">Sellers</Typography>
                        <Chip label={`Unique Sellers: ${uniqueSellers.length}`} color="primary" />
                    </Box>
                </Paper>
            </Grid>

        </PageLayout>
    );
};

export default DashboardPage;
