import Swal from "sweetalert2"

export function redirect(mensaje, url, icono) {
    let timerInterval
    Swal.fire({
        title: mensaje,
        html: "Redirigiendo en <b></b> ms...",
        icon: icono,
        timer: 2000,
        timerProgressBar: true,
        didOpen: () => {
            Swal.showLoading()
            const timer = Swal.getPopup().querySelector("b")
            timerInterval = setInterval(() => {
                timer.textContent = `${Swal.getTimerLeft()}`
            }, 100)
        },
        willClose: () => {
            clearInterval(timerInterval)
            window.location.href = url
        },
    })
}

export function confirmarEliminacion(titulo, texto, icono, textoConfirmar, endpoint, id, fetchData) {
    Swal.fire({
        title: titulo,
        text: texto,
        icon: icono,
        showCancelButton: true,
        confirmButtonColor: "#10367D",
        cancelButtonColor: "#d33",
        confirmButtonText: textoConfirmar,
        cancelButtonText: "Cancelar",
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(endpoint + "/" + id, {
                method: "DELETE",
            })
                .then((response) => response.json())
                .then(() => {
                    fetchData()
                    Swal.fire({
                        title: "¡Reserva cancelada!",
                        text: "La reserva fue eliminada correctamente.",
                        icon: "success",
                        confirmButtonColor: "#10367D",
                    })
                })
        }
    })
}
