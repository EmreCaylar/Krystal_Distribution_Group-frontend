import React from 'react';
import {Routes, Route, createBrowserRouter} from 'react-router-dom';
import TruckAppointmentPage from './pages/TruckAppointmentPage';
import MainPage from "./pages/MainPage.tsx";
import TestPage from "./pages/TestPage.tsx";


const Router: React.FC = () => {
    return (
        <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/appointments/new" element={<TruckAppointmentPage />} />
            <Route path="/test" element={<TestPage />} />
        </Routes>
    );
};

export default Router;
