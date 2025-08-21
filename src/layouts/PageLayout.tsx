// PageLayout.tsx
import { Box, Typography } from "@mui/material";
import type {ReactNode} from "react";

type PageLayoutProps = {
    title: string;
    children: ReactNode;
};

const PageLayout = ({ title, children }: PageLayoutProps) => {
    return (
        <Box sx={{ p: 3, bgcolor: "#f7f7f7", minHeight: "100vh" }}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
                {title}
            </Typography>
            {children}
        </Box>
    );
};

export default PageLayout;
