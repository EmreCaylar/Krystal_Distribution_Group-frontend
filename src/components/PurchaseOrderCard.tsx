import { Box, Typography, Divider, Chip } from "@mui/material";
import type { PurchaseOrder } from "../types/PurchaseOrder";

const PurchaseOrderCard = ({ po }: { po: PurchaseOrder }) => {
    // Determine chip label and color based on shipping order status
    let chipLabel = "Awaiting Arrival";
    let chipColor: "primary" | "warning" | "success" = "warning";

    if (!po.shippingOrderDto) {
        chipLabel = "Awaiting Arrival";
        chipColor = "warning";
    } else if (["READY_FOR_DEPARTURE", "DEPARTED"].includes(po.shippingOrderDto.status)) {
        chipLabel = "Filled";
        chipColor = "success";
    } else {
        chipLabel = "Outstanding";
        chipColor = "warning";
    }

    return (
        <Box sx={{ border: "1px solid #ccc", borderRadius: 2, p: 2, bgcolor: "#fff" }}>
            <Typography variant="h6">Vessel: {po.id}</Typography>
            <Typography variant="body2" color="text.secondary">
                Seller: {po.sellerId}
            </Typography>
            <Typography variant="body2">Buyer: {po.buyerId}</Typography>
            <Divider sx={{ my: 1 }} />

            {(po.materials || []).map((line, idx) => (
                <Typography key={idx} variant="body2">
                    {line.material} – {line.amountInTons}t
                </Typography>
            ))}

            {/* Status chip */}
            <Chip label={chipLabel} color={chipColor} sx={{ mt: 1 }} />
        </Box>
    );
};

export default PurchaseOrderCard;
