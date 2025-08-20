import React from 'react';
import { Paper, Box, Typography, TextField, Chip } from '@mui/material';
import { Link } from 'react-router-dom';

interface AppointmentsCardProps {
    selectedDate: string;
    setSelectedDate: (date: string) => void;
    appointments: any[];
    trucksOnSite: number;
}

const AppointmentsCard: React.FC<AppointmentsCardProps> = ({
                                                               selectedDate,
                                                               setSelectedDate,
                                                               appointments = [],
                                                               trucksOnSite,
                                                           }) => {
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedDate(e.target.value);
    };

    const completedCount = Array.isArray(appointments)
        ? appointments.filter(a => a.completed).length
        : 0;

    const inProgressCount = Array.isArray(appointments)
        ? appointments.filter(a => !a.completed && a.onSite).length
        : 0;

    const waitingCount = Array.isArray(appointments)
        ? appointments.filter(a => !a.completed && !a.onSite).length
        : 0;

    return (
        <Paper sx={{ p: 3, display: 'flex', justifyContent: 'space-between', '&:hover': { boxShadow: 6 }, mb: 2 }}>
            <TextField
                type="date"
                value={selectedDate}
                onChange={handleDateChange}
                InputLabelProps={{ shrink: true }}
                sx={{ bgcolor: "#fcfcfc", width: 200, mr: 2 }}
            />

            <Link to="/appointments" style={{ textDecoration: 'none', flex: 1, display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                    <Typography variant="h6">Total Appointments</Typography>
                    <Typography variant="h4">{appointments.length}</Typography>
                </Box>

                <Box sx={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                    <Typography variant="h6">Status</Typography>
                    <Chip label={`Completed: ${completedCount}`} color="success" sx={{ mb: 0.5 }} />
                    <Chip label={`In Progress: ${inProgressCount}`} color="warning" sx={{ mb: 0.5 }} />
                    <Chip label={`Waiting: ${waitingCount}`} color="default" />
                </Box>

                <Box sx={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                    <Typography variant="h6">Trucks on Site</Typography>
                    <Typography variant="h4">{trucksOnSite}</Typography>
                </Box>
            </Link>
        </Paper>
    );
};

export default AppointmentsCard;
