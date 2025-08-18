
import Header from "./components/Header";
import MainPage from "./pages/MainPage";

import router from './router';
import {Box, Container, Stack} from "@mui/material";
import RightBar from "./components/RightBar.tsx";
import Middle from "./components/Middle.tsx";
import Left from "./components/Left.tsx";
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
