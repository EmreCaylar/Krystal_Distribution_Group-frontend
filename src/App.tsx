import React from 'react';
import Header from "./components/Header";
import MainPage from "./pages/MainPage";
import AppointmentsPage from "./pages/AppointmentsPage.tsx";

import {BrowserRouter, Routes, Route} from "react-router-dom";
import TruckAppointmentPage from "./pages/TruckAppointmentPage.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import DashboardPage from "./pages/DashboardPage.tsx";
import Floorplan from "./pages/Floorplan.tsx";
import PoPage from "./pages/PoPage.tsx";
const queryClient = new QueryClient();
function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Header />
                    <Routes>
                        <Route path="/" element={<DashboardPage/>}/>
                        <Route path="/appointment/new" element={<TruckAppointmentPage />}/>{/*✅*/}
                        <Route path="/appointments" element={<AppointmentsPage />}/>{/*✅*/}
                        <Route path="/dashboard" element={<DashboardPage />} />{/*✅*/}
                        <Route path="/floorplan" element={<Floorplan />} />{/*✅*/}
                        <Route path="/orders" element={<PoPage />} />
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
