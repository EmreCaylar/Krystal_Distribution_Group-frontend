// src/components/NavbarButtons.tsx
import { Button, Stack } from "@mui/material";
import { useContext } from "react";
import SecurityContext from "../context/SecurityContext";

export default function NavbarButtons() {
    const { isAuthenticated, login, logout, loggedInUser } = useContext(SecurityContext);

    return (
        <Stack direction="row" spacing={1}>
            {isAuthenticated() ? (
                <>
                    <span>Hello, {loggedInUser?.username}</span>
                    <Button variant="outlined" color="secondary" onClick={logout}>
                        Logout
                    </Button>
                </>
            ) : (
                <Button variant="contained" color="primary" onClick={login}>
                    Login
                </Button>
            )}
        </Stack>
    );
}
