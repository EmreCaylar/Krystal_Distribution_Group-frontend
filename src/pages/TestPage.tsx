// src/pages/FullRedPage.tsx
import { Box, Typography } from "@mui/material";

export default function TestPage() {
    return (
        <Box
            sx={{
                width: "100vw",
                height: "100vh",
                bgcolor: "red",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Typography variant="h3" sx={{ color: "#fff" }}>
                Full Red Page
            </Typography>
        </Box>
    );
}
