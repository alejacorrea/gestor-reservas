import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { end_points } from "../services/api"
import { confirmarEliminacion } from "../helpers/alerts"
import ReservationCard from "../components/ReservationCard"
import LoadingSpinner from "../components/LoadingSpinner"
import Swal from "sweetalert2"

const FILTROS = ["Todas", "Confirmada", "En Espera", "Finalizada"]

function Reservations() {
    const [getReservas, setReservas] = useState([])
    const [getError, setError] = useState(null)
    const [getLoading, setLoading] = useState(true)
    const [getFiltro, setFiltro] = useState("Todas")

    function fetchData() {
        setLoading(true)
        setError(null)
        fetch(end_points.reserva)
            .then((response) => response.json())
            .then((data) => {
                setReservas(data)
                setLoading(false)
            })
            .catch((error) => {
                setError("No se pudo conectar con el servidor. Intenta de nuevo.")
                setLoading(false)
                console.log(error)
            })
    }

    useEffect(() => {
        fetchData()
    }, [])

    function eliminarReserva(id) {
        confirmarEliminacion(
            "¿Estás seguro de cancelar esta reserva?",
            "Esta acción no se podrá revertir.",
            "warning",
            "Sí, cancelar reserva",
            end_points.reserva,
            id,
            fetchData
        )
    }

    function finalizarReserva(id) {
        fetch(end_points.reserva + "/" + id, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ estado: "Finalizada" }),
        })
            .then((response) => response.json())
            .then(() => {
                fetchData()
                Swal.fire({
                    title: "¡Mesa liberada!",
                    text: "La reserva fue marcada como Finalizada.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                    confirmButtonColor: "#10367D",
                })
            })
            .catch((error) => console.log(error))
    }

    const reservasFiltradas = getFiltro === "Todas"
        ? getReservas
        : getReservas.filter((r) => r.estado === getFiltro)

    const contadores = {
        Todas: getReservas.length,
        Confirmada: getReservas.filter((r) => r.estado === "Confirmada").length,
        "En Espera": getReservas.filter((r) => r.estado === "En Espera").length,
        Finalizada: getReservas.filter((r) => r.estado === "Finalizada").length,
    }

    return (
        <div className="space-y-5">
            {/* Encabezado */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                    <h1 className="text-xl font-extrabold" style={{ color: "#10367D" }}>
                        Reservas
                    </h1>
                    <p className="text-sm text-gray-500">
                        Gestiona todas las reservas del turno
                    </p>
                </div>
                <Link
                    to="/panel/crear-reserva/"
                    id="btn-nueva-reserva"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 no-underline"
                    style={{ backgroundColor: "#10367D" }}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Nueva reserva
                </Link>
            </div>

            {/* Filtros */}
            <div className="flex items-center gap-2 flex-wrap">
                {FILTROS.map((filtro) => (
                    <button
                        key={filtro}
                        onClick={() => setFiltro(filtro)}
                        className="px-4 py-1.5 rounded-full text-xs font-bold border-2 transition-all"
                        style={{
                            backgroundColor: getFiltro === filtro ? "#10367D" : "white",
                            color: getFiltro === filtro ? "white" : "#10367D",
                            borderColor: "#10367D",
                        }}
                    >
                        {filtro}
                        <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-xs"
                            style={{
                                backgroundColor: getFiltro === filtro ? "rgba(255,255,255,0.25)" : "#EBEBEB",
                                color: getFiltro === filtro ? "white" : "#10367D",
                            }}>
                            {contadores[filtro]}
                        </span>
                    </button>
                ))}
            </div>

            {/* Contenido */}
            {getLoading && <LoadingSpinner />}

            {getError && !getLoading && (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center bg-red-100">
                        <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <p className="text-sm font-semibold text-red-500">{getError}</p>
                    <button
                        onClick={fetchData}
                        className="px-4 py-2 rounded-lg text-sm font-bold text-white"
                        style={{ backgroundColor: "#10367D" }}
                    >
                        Reintentar
                    </button>
                </div>
            )}

            {!getLoading && !getError && reservasFiltradas.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "#EBEBEB" }}>
                        <svg className="w-6 h-6" style={{ color: "#10367D" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                    </div>
                    <p className="text-sm font-semibold" style={{ color: "#10367D" }}>
                        No hay reservas {getFiltro !== "Todas" ? `con estado "${getFiltro}"` : "registradas"}
                    </p>
                </div>
            )}

            {!getLoading && !getError && reservasFiltradas.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {reservasFiltradas.map((item) => (
                        <ReservationCard
                            key={item.id}
                            reserva={item}
                            onEliminar={eliminarReserva}
                            onFinalizar={finalizarReserva}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Reservations
