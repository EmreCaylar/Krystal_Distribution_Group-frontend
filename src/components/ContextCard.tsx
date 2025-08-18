import { Card, CardContent, Typography } from "@mui/material";
import { Link } from "react-router-dom";

interface ContextCardProps {
    title: string;
    emoji: string;
    path: string;
}

const ContextCard = ({ title, emoji, path }: ContextCardProps) => {
    return (
        <Card
            component={Link}
            to={path}
            sx={{
                textAlign: "center",
                width: "100%",
                textDecoration: "none",
                color: "inherit",
            }}
        >
            <CardContent>
                <Typography variant="h2">{emoji}</Typography>
                <Typography variant="h6">{title}</Typography>
            </CardContent>
        </Card>
    );
};

export default ContextCard;
