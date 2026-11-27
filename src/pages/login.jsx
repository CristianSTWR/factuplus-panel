
import { useEffect, useState } from "react";
import { soloGamil } from "../hooks/Helper";
import "../styles/login.css";
import useSesion from "../hooks/useSesion";
import logo from "../assets/logohd.png";
import API from "../config/api";
const URL_DASHBOARD = import.meta.env.DEV
    ? "http://localhost:5174"
    : "https://dashboard.factuplus.com.do";
    
function Login() {
    const [loader, setLoader] = useState(false);

    const [form, setForm] = useState({
        correo: "",
        password: ""
    });

    const cambiarInput = (campo, valor) => {
        setForm((prev) => ({
            ...prev,
            [campo]: valor
        }));
    };

    const enviar = async (e) => {
        e.preventDefault();

        if (loader) return;

        setLoader(true);

        try {
            const response = await fetch(`${API}/auth/login`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    correo: form.correo.trim().toLowerCase(),
                    password: form.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                console.error("ERROR LOGIN:", data.detail);
                return;
            }

            if (!data.usuario) {
                throw new Error("El servidor no devolvió los datos del usuario");
            }

            sessionStorage.setItem(
                "usuario",
                JSON.stringify(data.usuario)
            );

            console.log("LOGIN EXITOSO:", data.usuario);

            window.location.replace(URL_DASHBOARD);

        } catch (error) {
            console.error("ERROR LOGIN:", error);
        } finally {
            setLoader(false);
        }
    };

    const { usuario, cargando } = useSesion();

    useEffect(() => {
        if (!cargando && usuario) {
            window.location.replace(URL_DASHBOARD);
        }
    }, [usuario, cargando]);

    if (cargando) return null;

    return (
        <div className="login">
            <div className="card">
                <img src={logo} alt="FactuPlus" className="logo" />

                <div style={{ margin: 0, padding: 0 }}>
                    <p style={{
                        background: "var(--muted2)",
                        margin: 0,
                        padding: ".3rem 3rem",
                        fontSize: ".9rem",
                        color: "var(--card)",
                        display: "inline-flex",
                        borderRadius: "999rem",
                        alignItems: "center",
                        gap: "5px"
                    }}>
                        <strong>Iniciar Sesión</strong>
                    </p>

                    <h2 style={{ padding: 0, marginBottom: "2rem" }}>
                        Ingresa tus credenciales para{" "}
                        <span style={{ color: "var(--card)" }}>
                            iniciar sesión
                        </span>
                    </h2>
                </div>

                <form onSubmit={enviar}>
                    <div className="input">
                        <input
                            id="correo"
                            value={form.correo}
                            onChange={(e) =>
                                cambiarInput("correo", e.target.value)
                            }
                            onBlur={() =>
                                cambiarInput("correo", soloGamil(form.correo))
                            }
                            className="input-field"
                            style={{ paddingLeft: "2.8rem" }}
                            type="text"
                            placeholder=" "
                            autoComplete="username"
                            required
                        />

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ position: "absolute", left: "0.8rem" }}
                            width={22}
                            fill="gray"
                            viewBox="0 0 640 640"
                        >
                            <path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z" />
                        </svg>

                        <label
                            htmlFor="correo"
                            style={{ left: "2.8rem" }}
                            className="input-label"
                        >
                            Correo electrónico
                        </label>
                    </div>

                    <div className="input" style={{ marginBottom: "1rem" }}>
                        <input
                            id="password"
                            value={form.password}
                            onChange={(e) =>
                                cambiarInput("password", e.target.value)
                            }
                            style={{ paddingLeft: "2.8rem" }}
                            className="input-field"
                            type="password"
                            placeholder=" "
                            autoComplete="current-password"
                            required
                        />

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ position: "absolute", left: "0.8rem" }}
                            width={22}
                            fill="gray"
                            viewBox="0 0 640 640"
                        >
                            <path d="M256 160L256 224L384 224L384 160C384 124.7 355.3 96 320 96C284.7 96 256 124.7 256 160zM192 224L192 160C192 89.3 249.3 32 320 32C390.7 32 448 89.3 448 160L448 224C483.3 224 512 252.7 512 288L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 288C128 252.7 156.7 224 192 224z" />
                        </svg>

                        <label
                            htmlFor="password"
                            className="input-label"
                            style={{ left: "2.8rem" }}
                        >
                            Contraseña
                        </label>
                    </div>

                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                        margin: 0,
                        padding: 0
                    }}>
                        <input
                            type="checkbox"
                            name="recordarme"
                            id="input-recordarme"
                        />
                        <label htmlFor="input-recordarme">
                            Recordar este dispositivo
                        </label>
                    </div>

                    <div className="acciones" style={{ marginTop: "2rem" }}>
                        <button
                            type="submit"
                            className="boton-general"
                            disabled={loader}
                        >
                            {loader
                                ? <span className="loader-white"></span>
                                : "Iniciar sesión"}
                        </button>

                        <div className="olvide-contraseña-contenedor">
                            <button type="button">
                                ¿Olvidaste la contraseña?
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;
