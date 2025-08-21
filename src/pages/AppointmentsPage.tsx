import { useState } from 'react';
import React from 'react';
import {Box, Typography, Chip, Grid, TextField, CircularProgress, Stack, Drawer, Divider} from '@mui/material';
import PageLayout from '../layouts/PageLayout';
import AppointmentsCard from "../components/AppointmentsCard.tsx";
import type { DeliveryAppointment } from '../types/Appointment';
import { useAppointments } from '../hooks/useFetchAppointments.ts';
import {useFetchInSiteTrucks} from "../hooks/useFetchInSiteTrucks.ts";
import {formatDateTime} from "../utils/dateUtils.ts"; // Hook for fetching games

const AppointmentsPage = () => {
    const [selectedDate, setSelectedDate] = useState<string>(() => {
        const today = new Date();
        return today.toLocaleDateString('en-CA'); // YYYY-MM-DD in local timezone
    });

    const { data: appointments = [], isLoading } = useAppointments(selectedDate);
    const { data: trucksOnSite, isLoading: onSiteLoading, isError: onSiteError } = useFetchInSiteTrucks(selectedDate);
    // console.log("appointments:", appointments)
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedDate(e.target.value);
    };

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState<DeliveryAppointment | null>(null);

    const handleOpenDrawer = (appointment: DeliveryAppointment) => {
        setSelectedAppointment(appointment);
        setDrawerOpen(true);
    };
    console.log(appointments)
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
                        <Grid columns={12} key={appt.appointmentId}
                               onClick={() => handleOpenDrawer(appt)}>
                            <AppointmentsCard appointment={appt} />
                        </Grid>
                    ))}
                </Grid>
            )}
            <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
            >
                    {selectedAppointment && (
                        <Box sx={{ width: 400, p: 3 }}>
                            <Typography variant="h5" gutterBottom>
                                Appointment Details
                            </Typography>
                            <Divider sx={{ mb: 2 }} />

                            <Typography><strong>Appointment ID:</strong> {selectedAppointment.appointmentId}</Typography>
                            <Typography><strong>Status:</strong> {selectedAppointment.appointmentStatus.toLowerCase()}</Typography>
                            <Typography><strong>Material:</strong> {selectedAppointment.materialToBeDelivered}</Typography>
                            <Typography><strong>Amount:</strong> {selectedAppointment.amountToBeDelivered}</Typography>
                            <Typography><strong>Completed:</strong> {selectedAppointment.completed ? "Yes" : "No"}</Typography>
                            <Typography><strong>Confirmed:</strong> {selectedAppointment.confirmed ? "Yes" : "No"}</Typography>

                            <Typography><strong>Appointment Time:</strong> {formatDateTime(selectedAppointment.appointmentTime.toString())}</Typography>
                            <Typography><strong>Actual Arrival:</strong> {formatDateTime(selectedAppointment.actualArrivalTime?.toString())}</Typography>
                            <Typography><strong>Departure:</strong> {formatDateTime(selectedAppointment.departureTime?.toString())}</Typography>

                            <Divider sx={{ my: 2 }} />

                            <Typography variant="h6">Truck Info</Typography>
                            <Typography><strong>License Plate:</strong> {selectedAppointment.truck.licensePlate}</Typography>
                            <Typography><strong>Gross Weight:</strong> {selectedAppointment.truck.grossWeight} ton</Typography>
                            <Typography><strong>Net Weight:</strong> {selectedAppointment.truck.netWeight} ton</Typography>

                            <Divider sx={{ my: 2 }} />

                            <Typography variant="h6">Delivery Ticket</Typography>
                            {selectedAppointment.payloadDeliveryTicket ? (
                                <>
                                    <Typography><strong>Warehouse ID:</strong> {selectedAppointment.payloadDeliveryTicket.warehouseId}</Typography>
                                    <Typography><strong>Material:</strong> {selectedAppointment.payloadDeliveryTicket.material}</Typography>
                                    <Typography><strong>Time of Delivery:</strong> {formatDateTime(selectedAppointment.payloadDeliveryTicket.timeOfDelivery.toString())}</Typography>
                                    <Typography><strong>Amount:</strong> {selectedAppointment.payloadDeliveryTicket.amount} ton</Typography>
                                </>
                            ) : (
                                <Typography>No delivery ticket available</Typography>
                            )}
                        </Box>
                    )}
                </Drawer>



            {!appointments?.length && !isLoading && <Typography>No appointments found for this date.</Typography>}
        </PageLayout>
    );
};

export default AppointmentsPage;
