import { Stack, Typography, Box } from "@mui/material";

interface PageLayoutProps {
    title: string;
    children: React.ReactNode;
    backgroundColor?: string; // optional prop to customize background
}

const PageLayout = ({ title, children, backgroundColor = "#444343" }: PageLayoutProps) => {
    return (
        <Box sx={{ backgroundColor, minHeight: "100vh", p: 4 }}>
            <Stack sx={{ mt: 6, width: { xs: "100%", lg: "80%" }, mx: "auto" }}>
                <Typography sx={{ mb: 6 }} variant="h5">
                    {title}
                </Typography>
                <Stack>
                    {children}
                </Stack>
            </Stack>
        </Box>
    );
};

export default PageLayout;
