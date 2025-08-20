import { Card, Typography, Chip, Box, Divider } from "@mui/material";
import type { DeliveryAppointment } from "../types/Appointment";

interface AppointmentCardProps {
    appointment: DeliveryAppointment;
}

const AppointmentCard = ({ appointment }: AppointmentCardProps) => {
    const isLate =
        appointment.actualArrivalTime &&
        new Date(appointment.actualArrivalTime) > new Date(appointment.appointmentTime);

    return (
        <Card
            variant="outlined"
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 2,
                borderRadius: 3,
                bgcolor: "#7c7878"
            }}
        >
            {/* Left side: truck + material */}
            <Box sx={{ flex: 1 }}>
                <Typography variant="h6" fontWeight="bold">
                    {appointment.truck.licensePlate}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {appointment.materialToBeDelivered} – {appointment.amountToBeDelivered}
                </Typography>
            </Box>

            <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />

            {/* Middle: times */}
            <Box sx={{ flex: 1 }}>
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
                    On site:{" "}
                    {appointment.onSite
                        ? "Yes"
                        : "No"}
                </Typography>
                {isLate && (
                    <Chip label="Late" color="error" size="small" sx={{ mt: 0.5 }} />
                )}
            </Box>

            {/* Right side: status */}
            <Chip
                label={
                    appointment.completed
                        ? "Completed"
                        : appointment.actualArrivalTime
                            ? "In Progress"
                            : "Awaiting arrival"
                }
                color={
                    appointment.completed
                        ? "success"          // green
                        : appointment.actualArrivalTime
                            ? "info"            // light green-ish
                            : "warning"         // orange
                }
                sx={{ ml: 2 }}
            />

        </Card>
    );
};

export default AppointmentCard;
