
import { Routes, Route } from "react-router-dom";
import AdminFilms from "./pages/AdminFilms";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageIntrouvable from "./pages/PageIntrouvable";
import Accueil from "./pages/Accueil";
import Reservation from "./pages/Reservation";
import Confirmation from "./pages/Confirmation";
import MesReservations from "./pages/MesReservations";


function App() {
    return (
        <div>
            <Navbar />

            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/reservation" element={<Reservation />} />
                <Route path="/confirmation" element={<Confirmation />} />
                <Route path="/mes-reservations" element={<MesReservations />} />
                <Route path="/admin" element={<AdminFilms />} />

                <Route path="*" element={<PageIntrouvable />} />
            </Routes>

            <Footer />
        </div>
    );
}

export default App;
