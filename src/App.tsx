import React from 'react';
import Header from "./components/Header";
import MainPage from "./pages/MainPage";
import AppointmentsPage from "./pages/AppointmentsPage.tsx";

import {BrowserRouter, RouterProvider, Routes, Route} from "react-router-dom";
import TruckAppointmentPage from "./pages/TruckAppointmentPage.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
const queryClient = new QueryClient();
function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Header />
                    <Routes>
                        <Route path="/" element={<MainPage/>}/>
                        <Route path="/appointment/new" element={<TruckAppointmentPage />}/>
                        <Route path="/appointments" element={<AppointmentsPage />}/>
                    </Routes>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
        // <Box sx={{backgroundColor:"red"}}>
        //
        //     <Header />
        //
        //
        //     <Stack direction="row" spacing={2} justifyContent="space-between">
        //     <RightBar />
        //     <Middle />
        //     <Left />
        //     </Stack>
        //
        // </Box>
    );
}

export default App;
