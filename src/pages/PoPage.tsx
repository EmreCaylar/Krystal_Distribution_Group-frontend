import React, { useState } from "react";

import {
    Box,
    Typography,
    Grid,
    Chip,
    CircularProgress,
    Stack,
    Tabs,
    Tab,
    Divider,
} from "@mui/material";
import PageLayout from "../layouts/PageLayout";
import type { PurchaseOrder } from "../types/PurchaseOrder";
import type {Seller} from "../types/Seller.ts";
// import { useFetchPurchaseOrders } from "../hooks/useFetchPurchaseOrders"; // create this hook

const PurchaseOrdersPage = () => {
    // const { data: purchaseOrders = [], isLoading, isError } = useFetchPurchaseOrders();

    const seller: Seller = {
        sellerId: "b239f3d4-1c24-4a78-8dd3-3bb21f78e203",
        sellerName: "Global Cement Ltd."
    };

// Example purchase order
    const purchaseOrders: PurchaseOrder[] = [{
        poId: "PO-2025-001",
        buyer: "MineralFlow Industries",
        date: new Date("2025-08-21"),
        seller: seller,
        materialLines: [
            {
                material: "Cement",
                amountInTons: 100,
                pricePerTonn: 80
            },
            {
                material: "Sand",
                amountInTons: 200,
                pricePerTonn: 25
            }
        ]
    }];

    const [tab, setTab] = useState<"all" | "filled" | "outstanding">("all");

    const handleChange = (_: React.SyntheticEvent, newValue: "all" | "filled" | "outstanding") => {
        setTab(newValue);
    };

    // Filtering logic
    const filteredOrders = purchaseOrders.filter((po) => {
        if (tab === "all") return true;
        if (tab === "filled") return po.materialLines.every((line) => line.amountInTons === 0); // example
        if (tab === "outstanding") return po.materialLines.some((line) => line.amountInTons > 0);
        return true;
    });

    return (
        <PageLayout title="Purchase Orders">
            <Box sx={{ mb: 2 }}>
                <Tabs value={tab} onChange={handleChange}>
                    <Tab label={`All (${purchaseOrders.length})`} value="all" />
                    <Tab
                        label={`Filled (${purchaseOrders.filter((po) =>
                            po.materialLines.every((line) => line.amountInTons === 0)
                        ).length})`}
                        value="filled"
                    />
                    <Tab
                        label={`Outstanding (${purchaseOrders.filter((po) =>
                            po.materialLines.some((line) => line.amountInTons > 0)
                        ).length})`}
                        value="outstanding"
                    />
                </Tabs>
            </Box>

            {/*{isLoading && (*/}
            {/*    <Box sx={{ display: "flex", justifyContent: "center", padding: 4 }}>*/}
            {/*        <CircularProgress />*/}
            {/*    </Box>*/}
            {/*)}*/}

            {/*{isError && (*/}
            {/*    <Typography color="error">Failed to load purchase orders.</Typography>*/}
            {/*)}*/}

            {/*{!isLoading && filteredOrders.length === 0 && (*/}
            {/*    <Typography>No purchase orders found.</Typography>*/}
            {/*)}*/}

            <Grid container spacing={2} sx={{ mt: 2 }}>
                {filteredOrders.map((po: PurchaseOrder) => (
                    <Grid item xs={12} md={6} key={po.poId}>
                        <Box
                            sx={{
                                border: "1px solid #ccc",
                                borderRadius: 2,
                                p: 2,
                                bgcolor: "#fafafa",
                            }}
                        >
                            <Typography variant="h6">{po.poId}</Typography>
                            <Typography variant="body2" color="text.secondary">
                                Seller: {po.seller.sellerName}
                            </Typography>
                            <Typography variant="body2">
                                Buyer: {po.buyer}
                            </Typography>
                            <Divider sx={{ my: 1 }} />
                            {po.materialLines.map((line, idx) => (
                                <Typography key={idx} variant="body2">
                                    {line.material} – {line.amountInTons}t @ {line.pricePerTonn} €/t
                                </Typography>
                            ))}
                            <Chip
                                label={
                                    po.materialLines.every((line) => line.amountInTons === 0)
                                        ? "Filled"
                                        : "Outstanding"
                                }
                                color={
                                    po.materialLines.every((line) => line.amountInTons === 0)
                                        ? "success"
                                        : "warning"
                                }
                                sx={{ mt: 1 }}
                            />
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </PageLayout>
    );
};

export default PurchaseOrdersPage;
