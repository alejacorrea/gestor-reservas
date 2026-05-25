import { Link } from "react-router-dom"
import { formatFecha } from "../helpers/generators"

const estadoConfig = {
    "Confirmada": { bg: "#dcfce7", color: "#15803d", label: "Confirmada" },
    "En Espera":  { bg: "#fef9c3", color: "#a16207", label: "En Espera" },
    "Finalizada": { bg: "#f1f5f9", color: "#475569", label: "Finalizada" },
}

const ReservationCard = ({ reserva, onEliminar, onFinalizar }) => {
    const config = estadoConfig[reserva.estado] || { bg: "#f1f5f9", color: "#475569", label: reserva.estado }

    return (
        <div className="bg-white rounded-xl shadow-sm border transition-all duration-200 hover:shadow-md"
            style={{ borderColor: "#EBEBEB" }}>
            <div className="p-5">
                {/* Header de la tarjeta */}
                <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                        {/* Avatar con inicial */}
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                            style={{ backgroundColor: "#10367D" }}>
                            {reserva.nombreCliente.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <p className="font-bold text-sm truncate" style={{ color: "#10367D" }}>
                                {reserva.nombreCliente}
                            </p>
                            <p className="text-xs text-gray-400">ID: {reserva.id}</p>
                        </div>
                    </div>
                    {/* Badge de estado */}
                    <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold"
                        style={{ backgroundColor: config.bg, color: config.color }}>
                        {config.label}
                    </span>
                </div>

                {/* Detalles */}
                <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            style={{ color: "#10367D" }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-xs font-medium">{formatFecha(reserva.fechaHora)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            style={{ color: "#10367D" }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-xs font-medium">{reserva.cantidadPersonas} personas</span>
                    </div>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-2 flex-wrap">
                    <Link
                        to={`/panel/editar-reserva/${reserva.id}`}
                        className="flex-1 text-center py-1.5 px-3 rounded-lg text-xs font-semibold border-2 transition-all no-underline hover:opacity-80"
                        style={{ borderColor: "#10367D", color: "#10367D" }}
                    >
                        Editar
                    </Link>

                    {reserva.estado !== "Finalizada" && (
                        <button
                            onClick={() => onFinalizar(reserva.id)}
                            className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-80"
                            style={{ backgroundColor: "#A5CE00" }}
                        >
                            Finalizar
                        </button>
                    )}

                    <button
                        onClick={() => onEliminar(reserva.id)}
                        className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border-2 transition-all hover:opacity-80"
                        style={{ borderColor: "#ef4444", color: "#ef4444" }}
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ReservationCard
