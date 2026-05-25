import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useParams } from "react-router-dom"
import { end_points } from "../services/api"
import { redirect } from "../helpers/alerts"
import Swal from "sweetalert2"

function ReservationEdit() {
    let [getNombreCliente, setNombreCliente] = useState("")
    let [getFechaHora, setFechaHora] = useState("")
    let [getCantidadPersonas, setCantidadPersonas] = useState(1)
    let [getEstado, setEstado] = useState("Confirmada")

    let id = useParams()

    function getReserva() {
        fetch(end_points.reserva + "/" + id.id)
            .then((response) => response.json())
            .then((data) => {
                setNombreCliente(data.nombreCliente)
                setFechaHora(data.fechaHora ? data.fechaHora.substring(0, 16) : "")
                setCantidadPersonas(data.cantidadPersonas)
                setEstado(data.estado)
            })
            .catch((error) => {
                console.log(error)
                Swal.fire({
                    title: "Error",
                    text: "No se pudo cargar la reserva.",
                    icon: "error",
                    confirmButtonColor: "#10367D",
                })
            })
    }

    useEffect(() => {
        getReserva()
    }, [])

    function actualizarReserva() {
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

        let reserva = {
            nombreCliente: getNombreCliente,
            fechaHora: getFechaHora,
            cantidadPersonas: parseInt(getCantidadPersonas),
            estado: getEstado,
        }

        fetch(end_points.reserva + "/" + id.id, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(reserva),
        })
            .then((response) => response.json())
            .then(() => {
                redirect("¡Reserva actualizada correctamente!", "/panel/reservas/", "success")
            })
            .catch((error) => {
                console.log(error)
                Swal.fire({
                    title: "Error",
                    text: "No se pudo actualizar la reserva.",
                    icon: "error",
                    confirmButtonColor: "#10367D",
                })
            })
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #EBEBEB" }}>
                {/* Header */}
                <div className="px-6 py-4 border-b flex items-center justify-between flex-wrap gap-3"
                    style={{ borderColor: "#EBEBEB" }}>
                    <div>
                        <h1 className="text-lg font-extrabold" style={{ color: "#10367D" }}>
                            Editar reserva
                        </h1>
                        <p className="text-xs text-gray-500 mt-0.5">
                            Modifica los datos de la reserva
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold"
                            style={{ backgroundColor: "#EBEBEB", color: "#10367D" }}>
                            ID: {id.id}
                        </span>
                        <Link
                            to="/panel/reservas/"
                            className="px-3 py-1.5 rounded-lg text-sm font-semibold border-2 transition-all no-underline hover:opacity-80"
                            style={{ borderColor: "#EBEBEB", color: "#10367D" }}
                        >
                            Cancelar
                        </Link>
                        <button
                            id="btn-guardar-cambios"
                            onClick={actualizarReserva}
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90"
                            style={{ backgroundColor: "#10367D" }}
                        >
                            Guardar cambios
                        </button>
                    </div>
                </div>

                {/* Formulario */}
                <form className="p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Nombre del cliente */}
                        <div className="sm:col-span-2 flex flex-col gap-1.5">
                            <label className="text-sm font-semibold" style={{ color: "#10367D" }}>
                                Nombre del cliente *
                            </label>
                            <input
                                value={getNombreCliente}
                                onChange={(e) => setNombreCliente(e.target.value)}
                                type="text"
                                className="w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-all"
                                style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif" }}
                                onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                            />
                        </div>

                        {/* Fecha y hora */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold" style={{ color: "#10367D" }}>
                                Fecha y hora
                            </label>
                            <input
                                value={getFechaHora}
                                onChange={(e) => setFechaHora(e.target.value)}
                                type="datetime-local"
                                className="w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-all"
                                style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif" }}
                                onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                            />
                        </div>

                        {/* Cantidad de personas */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold" style={{ color: "#10367D" }}>
                                Cantidad de personas *
                            </label>
                            <input
                                value={getCantidadPersonas}
                                onChange={(e) => setCantidadPersonas(e.target.value)}
                                type="number"
                                min="1"
                                className="w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-all"
                                style={{ borderColor: "#EBEBEB", fontFamily: "Nunito, sans-serif" }}
                                onFocus={(e) => e.target.style.borderColor = "#10367D"}
                                onBlur={(e) => e.target.style.borderColor = "#EBEBEB"}
                            />
                        </div>

                        {/* Estado */}
                        <div className="sm:col-span-2 flex flex-col gap-1.5">
                            <label className="text-sm font-semibold" style={{ color: "#10367D" }}>
                                Estado
                            </label>
                            <select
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
                </form>
            </div>
        </div>
    )
}

export default ReservationEdit
