import { useState, useEffect } from 'react';
import React from 'react';
import {Box, Card, CardContent, Typography, Chip, Grid, TextField, CircularProgress, Stack} from '@mui/material';
import PageLayout from '../layouts/PageLayout';
import AppointmentsCard from "../components/AppointmentsCard.tsx";
import type { DeliveryAppointment } from '../types/Appointment';
import { useAppointments } from '../hooks/useFetchAppointments.ts';
import {useFetchInSiteTrucks} from "../hooks/useFetchInSiteTrucks.ts"; // Hook for fetching games

const AppointmentsPage = () => {
    const [selectedDate, setSelectedDate] = useState<string>(() => {
        const today = new Date();
        return today.toLocaleDateString('en-CA'); // YYYY-MM-DD in local timezone
    });

    const { data: appointments = [], isLoading, isError } = useAppointments(selectedDate);
    const { data: trucksOnSite, onSiteLoading, onSiteError } = useFetchInSiteTrucks(selectedDate);
    // console.log("appointments:", appointments)
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedDate(e.target.value);
    };


    return (
        <PageLayout title="Appointments">
            <Stack direction="row">
            <Box sx={{ mb: 3 }}>
                <TextField
                    type="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    InputLabelProps={{ shrink: true }}
                    sx={{
                        bgcolor: "#fcfcfc"
                    }}
                />
            </Box>
            <Box sx={{ mt: 2 }}>
                {onSiteLoading ? (
                    <CircularProgress size={20} />
                ) : onSiteError ? (
                    <Typography color="error">Failed to load trucks on site</Typography>
                ) : trucksOnSite !== null ? (
                    <Chip label={`Trucks on site: ${trucksOnSite}`} color="info" />
                ) : null}
            </Box>

            {isLoading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', padding: 4 }}>
                    <CircularProgress color='secondary' />
                </Box>
            )}
            </Stack>

            {appointments?.length > 0 && (
                <Grid container spacing={2}>
                    {appointments.map((appt: DeliveryAppointment) => (
                        <Grid item xs={12} key={appt.appointmentId}>
                            <AppointmentsCard appointment={appt} />
                        </Grid>
                    ))}
                </Grid>
            )}



            {!appointments?.length && !isLoading && <Typography>No appointments found for this date.</Typography>}
        </PageLayout>
    );
};

export default AppointmentsPage;
