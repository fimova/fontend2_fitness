import { Route, Routes } from "react-router";
import Encabezado from "./components/compartidos/Encabezado.jsx";
import PieDePagina from "./components/compartidos/PieDePagina.jsx";
import DetalleEntrenamientoPage from "./pages/DetalleEntrenamientoPage.jsx";
import Entrenamientos from "./pages/Entrenamientos.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";
import MiPlan from "./pages/MiPlan.jsx";

// estructura común y las rutas de la app
export default function App() {
    return (
        <>
            <Encabezado />

            <Routes>
                <Route path="/" element={<Entrenamientos />} />
                <Route
                    path="/entrenamientos/:id"
                    element={<DetalleEntrenamientoPage />}
                />
                <Route path="/mi-plan" element={<MiPlan />} />
                <Route path="*" element={<NoEncontrada />} />
            </Routes>

            <PieDePagina />
        </>
    );
}