import { Box, Grid } from "@mui/material";
import ContextCard from "../components/ContextCard";

const modules = [
    { name: "Landside", path: "/appointment/new", emoji: "🚚" },
    { name: "Waterside", path: "/waterside", emoji: "🚢" },
    { name: "Warehousing", path: "/warehousing", emoji: "🏭" },
    { name: "Invoicing", path: "/invoicing", emoji: "💳" },
];

export default function MainPage() {
    return (
        <Box sx={{ p: 4, minHeight: "100vh", bgcolor: "#444343", width: "100vw" }}>
            <Grid container spacing={3} justifyContent="center">
                <>
                    {modules.map((module) => (
                        <Grid item xs={12} sm={6} md={3} key={module.name}>
                            <ContextCard
                                title={module.name}
                                emoji={module.emoji}
                                path={module.path}
                            />
                        </Grid>
                    ))}
                </>

            </Grid>
        </Box>
    );
}
