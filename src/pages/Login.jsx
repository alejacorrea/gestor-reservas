import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { saveLocalStorage, getLocalStorage } from "../helpers/local-storage"
import Swal from "sweetalert2"

const Login = () => {
    const [getNombreCompleto, setNombreCompleto] = useState("")
    const [getTurno, setTurno] = useState("Mañana")
    const navigate = useNavigate()

    useEffect(() => {
        const anfitrion = getLocalStorage("anfitrion")
        if (anfitrion) {
            navigate("/panel/reservas/")
        }
    }, [navigate])

    function iniciarSesion() {
        if (!getNombreCompleto.trim()) {
            Swal.fire({
                title: "Campo requerido",
                text: "Por favor ingresa tu nombre completo.",
                icon: "warning",
                confirmButtonColor: "#10367D",
            })
            return
        }

        saveLocalStorage("anfitrion", { nombreCompleto: getNombreCompleto, turno: getTurno })

        Swal.fire({
            title: `¡Bienvenido, ${getNombreCompleto}!`,
            text: `Turno ${getTurno} registrado.`,
            icon: "success",
            timer: 1800,
            timerProgressBar: true,
            showConfirmButton: false,
        }).then(() => {
            navigate("/panel/reservas/")
        })
    }

    return (
        <div className="min-h-screen bg-light flex items-center justify-center p-4">
            {/* Fondo decorativo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10"
                    style={{ backgroundColor: "#10367D" }}></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10"
                    style={{ backgroundColor: "#A5CE00" }}></div>
            </div>

            <div className="relative w-full max-w-md">
                {/* Card principal */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Header de la card */}
                    <div className="px-8 pt-8 pb-6 text-center"
                        style={{ background: "linear-gradient(135deg, #10367D 0%, #1a4fa0 100%)" }}>
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M3 10h18M3 6h18M9 14h6M9 18h6" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-extrabold text-white tracking-tight">TABLE-TRACK</h1>
                        <p className="text-white/70 text-sm mt-1">Gestor de Reservas</p>
                    </div>

                    {/* Formulario */}
                    <div className="px-8 py-8">
                        <h2 className="text-lg font-bold mb-1" style={{ color: "#10367D" }}>
                            Registro de turno
                        </h2>
                        <p className="text-sm text-gray-500 mb-6">
                            Ingresa tus datos para acceder al panel de reservas.
                        </p>

                        <div className="space-y-5">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-semibold" style={{ color: "#10367D" }}
                                    htmlFor="nombreCompleto">
                                    Nombre completo
                                </label>
                                <input
                                    id="nombreCompleto"
                                    type="text"
                                    placeholder="Ej: Alejandra Correa"
                                    value={getNombreCompleto}
                                    onChange={(e) => setNombreCompleto(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && iniciarSesion()}
                                    className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all"
                                    style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif" }}
                                    onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                    onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-semibold" style={{ color: "#10367D" }}
                                    htmlFor="turno">
                                    Turno
                                </label>
                                <select
                                    id="turno"
                                    value={getTurno}
                                    onChange={(e) => setTurno(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all"
                                    style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif", color: "#10367D" }}
                                    onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                    onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                                >
                                    <option value="Mañana">☀️ Mañana</option>
                                    <option value="Tarde">🌤️ Tarde</option>
                                    <option value="Noche">🌙 Noche</option>
                                </select>
                            </div>

                            <button
                                id="btn-ingresar"
                                onClick={iniciarSesion}
                                className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white transition-all duration-200 hover:opacity-90 active:scale-95"
                                style={{ backgroundColor: "#10367D" }}
                            >
                                Ingresar al panel →
                            </button>
                        </div>
                    </div>

                    {/* Footer de la card */}
                    <div className="px-8 pb-6 text-center">
                        <p className="text-xs text-gray-400">
                            © {new Date().getFullYear()} TABLE-TRACK · Sistema de gestión de reservas
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
