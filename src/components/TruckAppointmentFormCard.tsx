import React, { useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    MenuItem,
    TextField,
    CircularProgress,
    Alert,
} from "@mui/material";
import { useCreateAppointment } from "../hooks/useCreateAppointment";
import type { AppointmentCreation } from "../types/AppointmentCreation";
import { Material } from "../types/AppointmentCreation";

const TruckAppointmentFormCard = () => {
    const [form, setForm] = useState<AppointmentCreation>({
        sellerId: "",
        appointmentDateTime: "",
        licensePlate: "",
        material: Material.CEMENT,
        amount: 0,
        truckWeightNet: 0,
        truckWeightGross: 0,
    });

    const materialOptions = Object.values(Material);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: name.includes("amount") || name.includes("Weight")
                ? Number(value)
                : value,
        }));
    };

    const { mutate: createAppointment, isLoading, isError, isSuccess } =
        useCreateAppointment();

    const handleSubmit = () => {
        createAppointment(form);
    };

    return (
        <Card sx={{ maxWidth: 500, width: "100%", p: 2, boxShadow: 3 }}>
            <CardContent>
                <Typography variant="h5" gutterBottom>
                    Schedule a Truck Appointment
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                    Fill out the details below to create a new appointment.
                </Typography>

                <Box component="form" display="flex" flexDirection="column" gap={2}>
                    <TextField
                        label="Seller ID"
                        name="sellerId"
                        value={form.sellerId}
                        onChange={handleChange}
                        fullWidth
                    />
                    <TextField
                        label="Appointment Date & Time"
                        name="appointmentDateTime"
                        type="datetime-local"
                        value={form.appointmentDateTime}
                        onChange={handleChange}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                    />
                    <TextField
                        label="License Plate"
                        name="licensePlate"
                        value={form.licensePlate}
                        onChange={handleChange}
                        fullWidth
                    />
                    <TextField
                        label="Material"
                        select
                        name="material"
                        value={form.material}
                        onChange={handleChange}
                        fullWidth
                    >
                        {materialOptions.map((option) => (
                            <MenuItem key={option} value={option}>
                                {option.toLowerCase()}
                            </MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        label="Amount (ton)"
                        name="amount"
                        type="number"
                        value={form.amount}
                        onChange={handleChange}
                        fullWidth
                    />
                    <TextField
                        label="Truck Weight Net (ton)"
                        name="truckWeightNet"
                        type="number"
                        value={form.truckWeightNet}
                        onChange={handleChange}
                        fullWidth
                    />
                    <TextField
                        label="Truck Weight Gross (ton)"
                        name="truckWeightGross"
                        type="number"
                        value={form.truckWeightGross}
                        onChange={handleChange}
                        fullWidth
                    />

                    {isError && (
                        <Alert severity="error">Failed to create appointment.</Alert>
                    )}
                    {isSuccess && (
                        <Alert severity="success">Appointment created successfully!</Alert>
                    )}

                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        color="primary"
                        disabled={isLoading}
                        fullWidth
                        sx={{ mt: 2 }}
                    >
                        {isLoading ? <CircularProgress size={24} /> : "Create Appointment"}
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default TruckAppointmentFormCard;
