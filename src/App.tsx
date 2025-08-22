import Header from "./components/Header";
import AppointmentsPage from "./pages/AppointmentsPage.tsx";
import React from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import TruckAppointmentPage from "./pages/TruckAppointmentPage.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import DashboardPage from "./pages/DashboardPage.tsx";
import Floorplan from "./pages/Floorplan.tsx";
import PoPage from "./pages/PoPage.tsx";
import ProtectedRoute from "./context/ProtectedRoute.tsx";
import ForbiddenPage from "./pages/ForbiddenPage.tsx";
import RedirectPage from "./pages/RedirectPage.tsx";
const queryClient = new QueryClient();

function RoleBasedRedirectPage() {
    return null;
}

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Header />
                    <Routes>
                        <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <RedirectPage />
                            </ProtectedRoute>
                        }/>
                        <Route path="/dashboard" element={
                            <ProtectedRoute roles={["manager"]}>
                                <DashboardPage />
                            </ProtectedRoute>
                        }/>
                        <Route path="/appointment/new" element={
                            <ProtectedRoute roles={["customer"]}>
                                <TruckAppointmentPage />
                            </ProtectedRoute>
                        }/>

                        <Route path="/appointments" element={
                            <ProtectedRoute roles={["manager"]}>
                                <AppointmentsPage />
                            </ProtectedRoute>
                        }/>
                        <Route path="/floorplan" element={
                            <ProtectedRoute roles={["manager"]}>
                                <Floorplan />
                            </ProtectedRoute>
                        }/>
                        <Route path="/orders" element={
                            <ProtectedRoute roles={["manager"]}>
                                <PoPage />
                            </ProtectedRoute>
                        }/>
                        <Route path="/forbidden" element={<ForbiddenPage />} />
                    </Routes>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    );
}

export default App;
