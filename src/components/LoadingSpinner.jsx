const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div
                className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin"
                style={{ borderColor: "#EBEBEB", borderTopColor: "#10367D" }}
            ></div>
            <p className="text-sm font-semibold" style={{ color: "#10367D" }}>
                Cargando reservas...
            </p>
        </div>
    )
}

export default LoadingSpinner
