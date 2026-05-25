import Login from "../pages/Login"
import Panel from "../pages/Panel"
import Reservations from "../pages/Reservations"
import ReservationCreate from "../pages/ReservationCreate"
import ReservationEdit from "../pages/ReservationEdit"
import { Navigate } from "react-router-dom"

export let routerApp = [
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/panel/",
        element: <Panel />,
        children: [
            {
                path: "reservas/",
                element: <Reservations />,
            },
            {
                path: "crear-reserva/",
                element: <ReservationCreate />,
            },
            {
                path: "editar-reserva/:id",
                element: <ReservationEdit />,
            },
        ],
    },
    {
        path: "/",
        element: <Navigate to="/login" />,
    },
    {
        path: "*",
        element: <Navigate to="/login" />,
    },
]
