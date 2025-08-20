import React from "react";
import { Paper, Box, Typography, Chip } from "@mui/material";
import { Link } from "react-router-dom";
import type { PurchaseOrder } from "../types/purchaseOrder";

interface DashboardOrdersCardProps {
    purchaseOrders: PurchaseOrder[];
    selectedDate: any; // can be Date | string | Dayjs
}

const DashboardOrdersCard: React.FC<DashboardOrdersCardProps> = ({ purchaseOrders, selectedDate }) => {
    // Normalize selectedDate into yyyy-MM-dd string
    const dateObj =
        selectedDate instanceof Date
            ? selectedDate
            : new Date(selectedDate); // handles string or dayjs-like
    const dateString = dateObj.toISOString().split("T")[0];

    const todaysOrders = purchaseOrders.filter(
        (po) => po.pickUpDateTime && po.pickUpDateTime.startsWith(dateString)
    );

    const totalOrders = todaysOrders.length;

    const totalMaterials = todaysOrders.reduce((sum, po) => {
        return (
            sum +
            po.materials.reduce((mSum, m) => mSum + m.amountInTons, 0)
        );
    }, 0);

    const uniqueBuyers = Array.from(new Set(todaysOrders.map((po) => po.buyerId)));

    return (
        <Paper
            sx={{
                p: 3,
                display: "flex",
                justifyContent: "space-between",
                "&:hover": { boxShadow: 6 },
            }}
        >
            <Link
                to="/orders"
                style={{
                    textDecoration: "none",
                    flex: 1,
                    display: "flex",
                    justifyContent: "space-between",
                }}
            >
                <Box sx={{ width: 200, mr: 2 }} />

                <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
                    <Typography variant="h6">Total Orders</Typography>
                    <Typography variant="h4">{totalOrders}</Typography>
                </Box>

                <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
                    <Typography variant="h6">Total Materials (tons)</Typography>
                    <Typography variant="h4">{totalMaterials}</Typography>
                </Box>

                <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
                    <Typography variant="h6">Buyers</Typography>
                    <Chip label={`Unique Buyers: ${uniqueBuyers.length}`} color="secondary" />
                </Box>
            </Link>
        </Paper>
    );
};

export default DashboardOrdersCard;
