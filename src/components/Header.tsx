import {AppBar, Toolbar, Typography, CardMedia, styled, Stack, IconButton, Button} from "@mui/material";
import React, { useContext } from "react";
import SecurityContext from "../context/SecurityContext";
import { Link } from "react-router-dom";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';import DefaultLogo from "../assets/Screenshot 2025-08-18 141559.png"
import NavbarButtons from "./NavbarButtons.tsx";
const StyledToolbar = styled(Toolbar)({
    display:"flex",
    justifyContent:"space-between"
})
export default function Header() {
    const { isAuthenticated, login, logout } = useContext(SecurityContext);

    return (
        // Header.tsx
        <AppBar  color="primary" position="sticky">
            <StyledToolbar>
                <Stack direction="row">

                    <Typography variant="h6">Krystal Distribution Group</Typography>
                    <CardMedia
                        component="img"
                        image={DefaultLogo}
                        alt="logo"
                        sx={{
                            maxHeight: 40,
                            maxWidth: 120,
                            objectFit: "contain"
                        }}
                    />
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                    <IconButton
                        component={Link}
                        to="/appointment/new"
                        size="medium">
                        <CalendarMonthIcon fontSize="large" />
                    </IconButton>
                </Stack>



                <NavbarButtons />

            </StyledToolbar>
        </AppBar>

    );
}
