import { AppBar, Toolbar, Typography, CardMedia, styled, Stack, IconButton, Button } from "@mui/material";
import { useContext } from "react";
import SecurityContext from "../context/SecurityContext";
import { Link } from "react-router-dom";
import DashboardIcon from '@mui/icons-material/Dashboard';
import DefaultLogo from "../assets/Screenshot 2025-08-18 141559.png";

const StyledToolbar = styled(Toolbar)({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
});

export default function Header() {
    const { isAuthenticated, login, logout } = useContext(SecurityContext);

    return (
        <AppBar color="primary" position="sticky">
            <StyledToolbar>
                {/* Left side: Logo + Title */}
                <Stack direction="row" spacing={1} alignItems="center">
                    <CardMedia
                        component="img"
                        image={DefaultLogo}
                        alt="logo"
                        sx={{ maxHeight: 40, maxWidth: 120, objectFit: "contain" }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 500 }}>
                        Krystal Distribution Group
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                    <IconButton
                        component={Link}
                        to="/dashboard"
                        size="medium"
                        color="inherit"
                    >
                        <DashboardIcon fontSize="large" />
                    </IconButton>


                    {isAuthenticated() ? (
                        <Button color="inherit" onClick={logout}>
                            Logout
                        </Button>
                    ) : (
                        <Button color="inherit" onClick={login}>
                            Login
                        </Button>
                    )}
                </Stack>
            </StyledToolbar>
        </AppBar>
    );
}
