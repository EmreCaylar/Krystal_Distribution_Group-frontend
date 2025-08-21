import React, { useState } from "react";
import {
    Box,
    Grid,
    Tabs,
    Tab,
    TextField, CircularProgress, Typography,
} from "@mui/material";
import dayjs from "dayjs";
import PageLayout from "../layouts/PageLayout";
import type { PurchaseOrder } from "../types/PurchaseOrder";
import { useFetchPurchaseOrders } from "../hooks/useFetchOrders.ts";
import PurchaseOrderCard from "../components/PurchaseOrderCard.tsx";

const PurchaseOrdersPage = () => {
    const [selectedDate, setSelectedDate] = useState<string>(dayjs().format("YYYY-MM-DD"));

    const { data: purchaseOrders = [], isLoading, isError } = useFetchPurchaseOrders(selectedDate);
    const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedDate(event.target.value);
    };
    type TabValue =
        | "all"
        | "filled"
        | "outstanding"
        | "awaitingArrival"
        | "arrived"
        | "loading"
        | "readyForDeparture"
        | "departed"
        | "issue";

    const [tab, setTab] = useState<TabValue>("all");

    const handleChange = (_: React.SyntheticEvent, newValue: "all" | "filled" | "outstanding") => {
        setTab(newValue);
    };

    console.log(purchaseOrders)
    // Safe filtering logic
    const filteredOrders = purchaseOrders.filter((po) => {
        const status = po.shippingOrderDto?.status || "";
        const pickUpDate = po.pickUpDateTime ? dayjs(po.pickUpDateTime).format("YYYY-MM-DD") : null;

        // Filter by tab
        let matchesTab = true;if (tab === "filled")
            matchesTab = status === "READY_FOR_DEPARTURE" || status === "DEPARTED";

        if (tab === "outstanding")
            matchesTab = status !== "READY_FOR_DEPARTURE" && status !== "DEPARTED";

        if (tab === "arrived") matchesTab = status === "ARRIVED";
        if (tab === "loading") matchesTab = ["READY_FOR_LOADING", "BUNKERING_AND_INSPECTION"].includes(status);
        if (tab === "readyForDeparture") matchesTab = status === "READY_FOR_DEPARTURE";
        if (tab === "departed") matchesTab = status === "DEPARTED";
        if (tab === "issue") matchesTab = status === "ISSUE_DURING_LOADING";
        if (tab === "awaitingArrival") {
            // Orders without a shippingOrderDto
            matchesTab = !po.shippingOrderDto;
        }
        // Filter by date
        let matchesDate = true;
        if (selectedDate && pickUpDate) {
            matchesDate = pickUpDate === selectedDate;
        }

        return matchesTab && matchesDate;
    });


    return (
        <PageLayout title="Purchase Orders">
            <Box sx={{ mb: 2 }}>
                <Tabs value={tab} onChange={handleChange}>
                    <Tab label={`All (${purchaseOrders.length})`} value="all" />
                    <Tab
                        label={`Filled (${purchaseOrders.filter(po =>
                            ["READY_FOR_DEPARTURE", "DEPARTED"].includes(po.shippingOrderDto?.status || "")
                        ).length})`}
                        value="filled"
                    />

                    <Tab
                        label={`Outstanding (${purchaseOrders.filter(po =>
                            !["READY_FOR_DEPARTURE", "DEPARTED"].includes(po.shippingOrderDto?.status || "")
                        ).length})`}
                        value="outstanding"
                    />
                    <Tab
                        label={`Awaiting Arrival (${purchaseOrders.filter(po => !po.shippingOrderDto).length})`}
                        value="awaitingArrival"
                    />
                    <Tab
                        label={`Arrived (${purchaseOrders.filter(po => po.shippingOrderDto?.status === "ARRIVED").length})`}
                        value="arrived"
                    />
                    <Tab
                        label={`Loading (${purchaseOrders.filter(po =>
                            ["READY_FOR_LOADING", "BUNKERING_AND_INSPECTION"].includes(po.shippingOrderDto?.status || "")
                        ).length})`}
                        value="loading"
                    />
                    <Tab
                        label={`Ready for Departure (${purchaseOrders.filter(po => po.shippingOrderDto?.status === "READY_FOR_DEPARTURE").length})`}
                        value="readyForDeparture"
                    />
                    <Tab
                        label={`Departed (${purchaseOrders.filter(po => po.shippingOrderDto?.status === "DEPARTED").length})`}
                        value="departed"
                    />
                    <Tab
                        label={`Issues (${purchaseOrders.filter(po => po.shippingOrderDto?.status === "ISSUE_DURING_LOADING").length})`}
                        value="issue"
                    />
                </Tabs>

            </Box>
            <TextField
                type="date"
                label="Filter by Date"
                value={selectedDate}
                onChange={handleDateChange}
                InputLabelProps={{ shrink: true }}
                sx={{ bgcolor: "#fcfcfc", width: 200, mr: 2 }}
            />
            {isLoading && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                    <CircularProgress />
                </Box>
            )}

            {isError && (
                <Typography color="error" sx={{ mt: 4 }}>
                    Failed to load purchase orders.
                </Typography>
            )}
            <Grid container spacing={2} sx={{ mt: 2 }}>
                {filteredOrders.map((po: PurchaseOrder) => (
                    <Grid columns={12} rowSpacing={6} key={po.id}>
                        <PurchaseOrderCard po={po} />
                    </Grid>
                ))}
            </Grid>
        </PageLayout>
    );
};

export default PurchaseOrdersPage;
