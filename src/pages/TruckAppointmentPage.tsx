import { Box } from "@mui/material";
import PageLayout from "../layouts/PageLayout";
import TruckAppointmentFormCard from "../components/TruckAppointmentFormCard";

const TruckAppointmentPage = () => {
    return (
        <PageLayout title="New Truck Appointment">
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="80vh"
                bgcolor="#f8f9fa"
            >
                <TruckAppointmentFormCard />
            </Box>
        </PageLayout>
    );
};

export default TruckAppointmentPage;
