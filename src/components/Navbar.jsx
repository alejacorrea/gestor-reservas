import { getLocalStorage, removeLocalStorage } from "../helpers/local-storage"
import { initials } from "../helpers/generators"
import { useNavigate, Link } from "react-router-dom"
import Swal from "sweetalert2"

const Navbar = () => {
    const auth = getLocalStorage("anfitrion")
    const navigate = useNavigate()

    function cerrarSesion() {
        Swal.fire({
            title: "¿Cerrar sesión?",
            text: `El turno de ${auth?.nombreCompleto} será finalizado.`,
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#10367D",
            cancelButtonColor: "#d33",
            confirmButtonText: "Sí, cerrar",
            cancelButtonText: "Cancelar",
        }).then((result) => {
            if (result.isConfirmed) {
                removeLocalStorage("anfitrion")
                navigate("/login")
            }
        })
    }

    const turnoColor = {
        "Mañana": "#A5CE00",
        "Tarde": "#f59e0b",
        "Noche": "#6366f1",
    }

    return (
        <header className="bg-white shadow-sm border-b-2" style={{ borderColor: "#EBEBEB" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo y nav */}
                    <div className="flex items-center gap-6">
                        <Link to="/panel/reservas/" className="flex items-center gap-2 no-underline">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: "#10367D" }}>
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M3 10h18M3 6h18M9 14h6M9 18h6" />
                                </svg>
                            </div>
                            <span className="font-extrabold text-base hidden sm:block"
                                style={{ color: "#10367D" }}>
                                TABLE-TRACK
                            </span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-1">
                            <Link
                                to="/panel/reservas/"
                                className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-all no-underline hover:opacity-80"
                                style={{ color: "#10367D", backgroundColor: "#EBEBEB" }}
                            >
                                Reservas
                            </Link>
                        </nav>
                    </div>

                    {/* Info del anfitrión */}
                    <div className="flex items-center gap-3">
                        {/* Turno badge */}
                        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold text-white"
                            style={{ backgroundColor: turnoColor[auth?.turno] || "#10367D" }}>
                            {auth?.turno}
                        </span>

                        {/* Avatar + nombre */}
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                                style={{ backgroundColor: "#10367D" }}>
                                {auth ? initials(auth.nombreCompleto) : "?"}
                            </div>
                            <span className="hidden sm:block text-sm font-semibold" style={{ color: "#10367D" }}>
                                {auth?.nombreCompleto}
                            </span>
                        </div>

                        {/* Botón cerrar sesión */}
                        <button
                            id="btn-cerrar-sesion"
                            onClick={cerrarSesion}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border-2 transition-all hover:opacity-80"
                            style={{ borderColor: "#10367D", color: "#10367D" }}
                        >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            <span className="hidden sm:inline">Cerrar sesión</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Navbar
