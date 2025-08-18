import { useState, useEffect } from 'react';
import React from 'react';
import {Box, Card, CardContent, Typography, Chip, Grid, TextField, CircularProgress} from '@mui/material';
import PageLayout from '../layouts/PageLayout';
import AppointmentsCard from "../components/AppointmentsCard.tsx";
import type { DeliveryAppointment } from '../types/Appointment';
import { useAppointments } from '../hooks/useFetchAppointments.ts'; // Hook for fetching games

const AppointmentsPage = () => {
    const [selectedDate, setSelectedDate] = useState<string>(() => {
        const today = new Date();
        return today.toLocaleDateString('en-CA'); // YYYY-MM-DD in local timezone
    });

    const { data: appointments, isLoading, isError } = useAppointments(selectedDate);

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedDate(e.target.value);
    };

    const getStatusColor = (appointment: DeliveryAppointment) => {
        if (appointment.completed) return 'success';
        if (appointment.actualArrivalTime && new Date(appointment.actualArrivalTime) > new Date(appointment.appointmentTime)) return 'error';
        return 'warning';
    };

    return (
        <PageLayout title="Appointments">
            <Box sx={{ mb: 3 }}>
                <TextField
                    type="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    InputLabelProps={{ shrink: true }}
                />
            </Box>

            {isLoading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', padding: 4 }}>
                    <CircularProgress color='secondary' />
                </Box>
            )}


            {appointments && (
                <Grid container spacing={2}>
                    {appointments?.map((appt: DeliveryAppointment) => (
                        <Grid item xs={12} key={appt.appointmentId}>
                            <AppointmentsCard appointment={appt}/>
                        </Grid>
                    ))}
                </Grid>)}



            {!appointments?.length && !isLoading && <Typography>No appointments found for this date.</Typography>}
        </PageLayout>
    );
};

export default AppointmentsPage;
