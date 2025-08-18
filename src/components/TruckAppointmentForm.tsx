import type {AppointmentCreation} from "../types/AppointmentCreation.ts";
import {Box, TextField} from "@mui/material";

interface TruckAppointmentFormProps {
    form: AppointmentCreation;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSubmit: () => void;
    isLoading: boolean;
    isError: boolean;
}

const TruckAppointmentForm = ({ form, onChange, onSubmit, isLoading, isError }: TruckAppointmentFormProps) => {
    const materials = ['cement', 'sand', 'gravel', 'steel'];

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 400 }}>
            <>
            {Object.entries(form).map(([key, value]) => {
                if (key === 'material') {
                    return (
                        <TextField
                            key={key}
                            label="Material"
                            select
                            name={key}
                            value={value}
                            onChange={onChange}
                        >
                            <TextField select>
                                {materials.map(option => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </TextField>
                    );
                }
                const type = ['amount', 'truckWeightNet', 'truckWeightGross'].includes(key) ? 'number' : key === 'appointmentDateTime' ? 'datetime-local' : 'text';

                return (
                    <TextField
                        key={key}
                        label={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        name={key}
                        value={value as string | number}
                        type={type}
                        onChange={onChange}
                        InputLabelProps={type === 'datetime-local' ? { shrink: true } : undefined}
                    />
                );
            })}
            </>
            <Button onClick={onSubmit} variant="contained" color="primary" disabled={isLoading}>
                {isLoading ? 'Creating...' : 'Create Appointment'}
            </Button>
            {isError && <Box color="red">Failed to create appointment.</Box>}
        </Box>
    );
};
