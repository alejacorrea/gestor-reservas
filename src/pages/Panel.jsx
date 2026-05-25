import { Outlet, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { getLocalStorage } from "../helpers/local-storage"
import Navbar from "../components/Navbar"

const Panel = () => {
    const navigate = useNavigate()

    useEffect(() => {
        const anfitrion = getLocalStorage("anfitrion")
        if (!anfitrion) {
            navigate("/login")
        }
    }, [navigate])

    return (
        <div className="min-h-screen" style={{ backgroundColor: "#EBEBEB" }}>
            <Navbar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Outlet />
            </main>
        </div>
    )
}

export default Panel
