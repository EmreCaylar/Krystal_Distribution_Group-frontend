import {useState} from 'react';
import React from 'react';
import {Box, Button, MenuItem, TextField} from '@mui/material';
import PageLayout from '../layouts/PageLayout';
import {useCreateAppointment} from "../hooks/useCreateAppointment";
import type {AppointmentCreation} from "../types/AppointmentCreation.ts";
import {Material} from "../types/AppointmentCreation.ts";


const TruckAppointmentPage = () => {
    const [form, setForm] = useState<AppointmentCreation>({
        sellerId: '',
        appointmentDateTime: '',
        truck: {licensePlate: ''},
        material: Material.CEMENT, // default option
        amount: 0,
        truckWeightNet: 0,
        truckWeightGross: 0,
    });
    const materialOptions = Object.values(Material);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const { mutate: createAppointment, isLoading, isError } = useCreateAppointment();

    const handleSubmit = () => {
        createAppointment(form);
    };

    return (
        <PageLayout title="New Truck Appointment">
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 400 }}>
                <TextField
                    label="Seller ID"
                    name="sellerId"
                    value={form.sellerId}
                    onChange={handleChange}
                />
                <TextField
                    label="Appointment Date & Time"
                    name="appointmentDateTime"
                    type="datetime-local"
                    value={form.appointmentDateTime}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    label="License Plate"
                    name="licensePlate"
                    value={form.truck.licensePlate}
                    onChange={handleChange}
                />
                <TextField
                    label="Material"
                    select
                    name="material"
                    value={form.material}
                    onChange={handleChange}
                >
                    {materialOptions.map(option => (
                        <MenuItem key={option} value={option}>
                            {option.toLowerCase()}
                        </MenuItem>
                    ))}
                </TextField>
                <TextField
                    label="Amount"
                    name="amount"
                    type="number"
                    value={form.amount}
                    onChange={handleChange}
                />
                <TextField
                    label="Truck Weight Net"
                    name="truckWeightNet"
                    type="number"
                    value={form.truckWeightNet}
                    onChange={handleChange}
                />
                <TextField
                    label="Truck Weight Gross"
                    name="truckWeightGross"
                    type="number"
                    value={form.truckWeightGross}
                    onChange={handleChange}
                />
                <Button onClick={handleSubmit} variant="contained" color="primary" disabled={isLoading}>
                    {isLoading ? 'Creating...' : 'Create Appointment'}
                </Button>
                {isError && <Box color="red">Failed to create appointment.</Box>}
            </Box>
        </PageLayout>
    );
};

export default TruckAppointmentPage;
