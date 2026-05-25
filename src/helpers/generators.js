export function initials(nombre) {
    return nombre.split(" ").map((item) => item[0]).join("")
}

export function formatFecha(fechaHora) {
    const fecha = new Date(fechaHora)
    return fecha.toLocaleString("es-CO", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    })
}
