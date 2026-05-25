import { useState } from "react"
import { Link } from "react-router-dom"
import { end_points } from "../services/api"
import { redirect } from "../helpers/alerts"
import Swal from "sweetalert2"

function ReservationCreate() {
    const [getNombreCliente, setNombreCliente] = useState("")
    const [getFechaHora, setFechaHora] = useState("")
    const [getCantidadPersonas, setCantidadPersonas] = useState("")
    const [getEstado, setEstado] = useState("Confirmada")

    function crearReserva(e) {
        e.preventDefault()

        if (!getNombreCliente.trim()) {
            Swal.fire({
                title: "Campo requerido",
                text: "El nombre del cliente no puede estar vacío.",
                icon: "warning",
                confirmButtonColor: "#10367D",
            })
            return
        }

        if (!getCantidadPersonas || parseInt(getCantidadPersonas) < 1) {
            Swal.fire({
                title: "Campo requerido",
                text: "La cantidad de personas debe ser mayor a 0.",
                icon: "warning",
                confirmButtonColor: "#10367D",
            })
            return
        }

        const reserva = {
            nombreCliente: getNombreCliente,
            fechaHora: getFechaHora,
            cantidadPersonas: parseInt(getCantidadPersonas),
            estado: getEstado,
        }

        fetch(end_points.reserva, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(reserva),
        })
            .then((response) => response.json())
            .then(() => {
                redirect("¡Reserva creada correctamente!", "/panel/reservas/", "success")
            })
            .catch((error) => {
                console.log(error)
                Swal.fire({
                    title: "Error",
                    text: "No se pudo crear la reserva. Intenta de nuevo.",
                    icon: "error",
                    confirmButtonColor: "#10367D",
                })
            })
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #EBEBEB" }}>
                {/* Header */}
                <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: "#EBEBEB" }}>
                    <div>
                        <h1 className="text-lg font-extrabold" style={{ color: "#10367D" }}>
                            Nueva reserva
                        </h1>
                        <p className="text-xs text-gray-500 mt-0.5">
                            Completa los datos del cliente
                        </p>
                    </div>
                    <Link
                        to="/panel/reservas/"
                        className="px-3 py-1.5 rounded-lg text-sm font-semibold border-2 transition-all no-underline hover:opacity-80"
                        style={{ borderColor: "#EBEBEB", color: "#10367D" }}
                    >
                        Cancelar
                    </Link>
                </div>

                {/* Formulario */}
                <form onSubmit={crearReserva} className="p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Nombre del cliente */}
                        <div className="sm:col-span-2 flex flex-col gap-1.5">
                            <label className="text-sm font-semibold" style={{ color: "#10367D" }}
                                htmlFor="nombreCliente">
                                Nombre del cliente *
                            </label>
                            <input
                                id="nombreCliente"
                                type="text"
                                placeholder="Ej: Carlos Pérez"
                                value={getNombreCliente}
                                onChange={(e) => setNombreCliente(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-all"
                                style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif" }}
                                onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                            />
                        </div>

                        {/* Fecha y hora */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold" style={{ color: "#10367D" }}
                                htmlFor="fechaHora">
                                Fecha y hora
                            </label>
                            <input
                                id="fechaHora"
                                type="datetime-local"
                                value={getFechaHora}
                                onChange={(e) => setFechaHora(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-all"
                                style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif" }}
                                onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                            />
                        </div>

                        {/* Cantidad de personas */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold" style={{ color: "#10367D" }}
                                htmlFor="cantidadPersonas">
                                Cantidad de personas *
                            </label>
                            <input
                                id="cantidadPersonas"
                                type="number"
                                min="1"
                                placeholder="Ej: 4"
                                value={getCantidadPersonas}
                                onChange={(e) => setCantidadPersonas(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-all"
                                style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif" }}
                                onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                            />
                        </div>

                        {/* Estado */}
                        <div className="sm:col-span-2 flex flex-col gap-1.5">
                            <label className="text-sm font-semibold" style={{ color: "#10367D" }}
                                htmlFor="estado">
                                Estado
                            </label>
                            <select
                                id="estado"
                                value={getEstado}
                                onChange={(e) => setEstado(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-all"
                                style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif", color: "#10367D" }}
                                onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                            >
                                <option value="Confirmada">Confirmada</option>
                                <option value="En Espera">En Espera</option>
                                <option value="Finalizada">Finalizada</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-end gap-3">
                        <Link
                            to="/panel/reservas/"
                            className="px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all no-underline hover:opacity-80"
                            style={{ borderColor: "#EBEBEB", color: "#10367D" }}
                        >
                            Cancelar
                        </Link>
                        <button
                            id="btn-guardar-reserva"
                            type="submit"
                            className="px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
                            style={{ backgroundColor: "#10367D" }}
                        >
                            Guardar reserva
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ReservationCreate
