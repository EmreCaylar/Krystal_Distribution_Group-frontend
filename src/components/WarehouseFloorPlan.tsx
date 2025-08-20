import React, { useState } from "react";
import type { Warehouse } from "../types/Warehouse.ts";
import type { Seller } from "../types/Seller.ts";
import SellerDropdown from "./SellerDropdown.tsx";
import { Stack, Drawer, Box, Typography, Button } from "@mui/material";

interface Props {
    warehouses: Warehouse[];
    selectedSeller?: string;
}

const WarehouseFloorplan: React.FC<Props> = ({ warehouses }) => {
    const [selectedSeller, setSelectedSeller] = useState("All");
    const [selectedWarehouse, setSelectedWarehouse] = useState<Warehouse | null>(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const uniqueSellers: Seller[] = Array.from(
        new Map(warehouses.map(w => [w.seller.sellerName, w.seller])).values()
    );

    const handleWarehouseClick = (w: Warehouse) => {
        setSelectedWarehouse(w);
        setSidebarOpen(true);
    };

    return (
        <Stack direction="column">
            <SellerDropdown
                sellers={uniqueSellers}
                selectedSeller={selectedSeller}
                setSelectedSeller={setSelectedSeller}
            />

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "16px",
                    padding: "20px",
                }}
            >
                {warehouses.map((w) => {
                    const fullness = w.currentCapacity / w.capacityInKT;
                    let bgColor = "lightgreen";

                    if (fullness > 1) bgColor = "red";
                    else if (fullness > 0.75) bgColor = "orange";

                    const isHighlighted =
                        selectedSeller === "All" || w.seller.sellerName === selectedSeller;

                    const background = isHighlighted
                        ? bgColor
                        : `repeating-linear-gradient(
                             45deg,
                             rgba(0,0,0,0.1),
                             rgba(0,0,0,0.1) 5px,
                             ${bgColor} 5px,
                             ${bgColor} 10px
                           )`;

                    return (
                        <div
                            key={w.warehouseId}
                            onClick={() => handleWarehouseClick(w)}
                            style={{
                                width: 150,
                                height: "auto",
                                background: background,
                                border: isHighlighted ? "3px solid blue" : "2px solid black",
                                borderRadius: "8px",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: "center",
                                boxShadow: "2px 2px 6px rgba(0,0,0,0.2)",
                                padding: "8px",
                                cursor: "pointer",
                                transition: "transform 0.1s",
                            }}
                            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                        >
                            <p style={{ fontWeight: "bold", margin: "2px 0" }}>{w.warehouseId}</p>
                            <p style={{ margin: "2px 0" }}>{w.seller.sellerName}</p>
                            <p style={{ margin: "2px 0" }}>{w.rawMaterial.name.toLowerCase()}</p>
                            <p style={{ margin: "2px 0" }}>
                                {w.currentCapacity}/{w.capacityInKT} KT
                            </p>
                        </div>
                    );
                })}
            </div>

            <Drawer
                anchor="right"
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                ModalProps={{
                    keepMounted: true, // prevents unmounting while open
                }}
            >
                <Box sx={{ width: 300, padding: 2 }}>
                    {selectedWarehouse ? (
                        <>
                            <Typography variant="h6" gutterBottom>
                                Warehouse {selectedWarehouse.warehouseId}
                            </Typography>
                            <Typography>Seller: {selectedWarehouse.seller.sellerName}</Typography>
                            <Typography>Material: {selectedWarehouse.rawMaterial.name}</Typography>
                            <Typography>
                                Capacity: {selectedWarehouse.currentCapacity}/{selectedWarehouse.capacityInKT} KT
                            </Typography>

                            {/* Activities List */}
                            <Typography variant="subtitle1" sx={{ marginTop: 2 }}>
                                Activities:
                            </Typography>
                            {selectedWarehouse.activity && selectedWarehouse.activity.length > 0 ? (
                                <ul style={{ paddingLeft: "16px" }}>
                                    {selectedWarehouse.activity.map((act, index) => (
                                        <li key={index}>
                                            {act.action} - {act.amount} KT - {new Date(act.dateTime).toLocaleString()}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <Typography>No activities recorded</Typography>
                            )}

                            <Button
                                variant="contained"
                                sx={{ marginTop: 2 }}
                                onClick={() => setSidebarOpen(false)}
                            >
                                Close
                            </Button>
                        </>
                    ) : (
                        <Typography>No warehouse selected</Typography>
                    )}
                </Box>
            </Drawer>

        </Stack>
    );
};

export default WarehouseFloorplan;
