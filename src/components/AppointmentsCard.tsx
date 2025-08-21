import { Box, Typography, Divider, Chip } from "@mui/material";
import type { DeliveryAppointment } from "../types/Appointment";

interface AppointmentCardProps {
    appointment: DeliveryAppointment;
}

const AppointmentCard = ({ appointment }: AppointmentCardProps) => {
    const isLate =
        appointment.actualArrivalTime &&
        new Date(appointment.actualArrivalTime) > new Date(appointment.appointmentTime);

    // Determine status chip label and color
    const chipLabel = appointment.completed
        ? "Completed"
        : appointment.actualArrivalTime
            ? "In Progress"
            : "Awaiting arrival";

    const chipColor: "primary" | "warning" | "success" | "info" =
        appointment.completed
            ? "success"
            : appointment.actualArrivalTime
                ? "info"
                : "warning";

    return (
        <Box sx={{ border: "1px solid #ccc", borderRadius: 2, p: 2, bgcolor: "#fff", cursor: "pointer" }}>
            {/* Header: truck license */}
            <Typography variant="h6">{appointment.truck.licensePlate}</Typography>

            {/* Subheader: material */}
            <Typography variant="body2" color="text.secondary">
                {appointment.materialToBeDelivered} – {appointment.amountToBeDelivered}
            </Typography>

            <Divider sx={{ my: 1 }} />

            {/* Details */}
            <Typography variant="body2">
                Scheduled:{" "}
                {new Date(appointment.appointmentTime).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                })}
            </Typography>
            <Typography variant="body2">
                Actual:{" "}
                {appointment.actualArrivalTime
                    ? new Date(appointment.actualArrivalTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })
                    : "—"}
            </Typography>
            <Typography variant="body2">
                On site: {appointment.onSite ? "Yes" : "No"}
            </Typography>

            {/* Late Chip */}
            {isLate && (
                <Chip label="Late" color="error" size="small" sx={{ mt: 0.5 }} />
            )}

            {/* Status Chip */}
            <Chip label={chipLabel} color={chipColor} sx={{ mt: 1 }} />
        </Box>
    );
};

export default AppointmentCard;
