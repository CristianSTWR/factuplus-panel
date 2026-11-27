
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import logo from "./assets/logo.png";
import API from "./config/api";

function RutaProtegida() {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const verificarSesion = async () => {
            try {
                const response = await fetch(`${API}/auth/me`, {
                    credentials: "include"
                });

                if (!response.ok) {
                    setUsuario(null);
                    return;
                }

                const data = await response.json();
                setUsuario(data.usuario);

                sessionStorage.setItem(
                    "usuario",
                    JSON.stringify(data.usuario)
                );

            } catch (error) {
                console.error("ERROR VERIFICANDO SESIÓN:", error);
                setUsuario(null);
            } finally {
                setCargando(false);
            }
        };

        verificarSesion();
    }, []);

    if (cargando) {
        return (
            <div className="pantalla-cargando">
                <img src={logo} alt="FactuPlus" className="loader-logo" />
            </div>
        );
    }

    return usuario
        ? <Outlet />
        : <Navigate to="/login" replace />;
}

function RutaPublica() {
    const [autenticado, setAutenticado] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const verificarSesion = async () => {
            try {
                const response = await fetch(`${API}/auth/me`, {
                    credentials: "include"
                });

                setAutenticado(response.ok);
            } catch {
                setAutenticado(false);
            } finally {
                setCargando(false);
            }
        };

        verificarSesion();
    }, []);

    if (cargando) {
        return (
            <div className="pantalla-cargando">
                <img src={logo} alt="FactuPlus" className="loader-logo" />
            </div>
        );
    }

    if (autenticado) {
        window.location.replace(
            import.meta.env.DEV
                ? "http://localhost:5174"
                : "https://dashboard.factuplus.com.do"
        );

        return null;
    }

    return <Login />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<RutaPublica />} />
                <Route path="/login" element={<RutaPublica />} />

                <Route element={<RutaProtegida />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
