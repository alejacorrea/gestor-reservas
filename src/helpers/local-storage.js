export function saveLocalStorage(llave, valor) {
    localStorage.setItem(llave, JSON.stringify(valor))
}

export function getLocalStorage(llave) {
    let datos = JSON.parse(localStorage.getItem(llave))
    return datos
}

export function removeLocalStorage(llave) {
    localStorage.removeItem(llave)
}
