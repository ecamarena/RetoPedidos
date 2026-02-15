import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './modules/auth/AuthContext';
import PrivateRoute from './shared/routes/PrivateRoute';
import Navbar from './shared/components/Navbar';
import Login from './modules/auth/Login';
import Pedidos from './modules/pedidos/Pedidos';

const App: React.FC = () => {
    return (
        <AuthProvider>
            <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <Navbar />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/pedidos"
                        element={
                            <PrivateRoute>
                                <Pedidos />
                            </PrivateRoute>
                        }
                    />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
};

export default App;
