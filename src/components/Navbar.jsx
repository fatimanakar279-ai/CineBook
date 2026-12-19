
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2>CineBook 🎬</h2>

            <div>
                <Link to="/">Accueil</Link>
                <Link to="/reservation">Réservation</Link>
                <Link to="/confirmation">Confirmation</Link>
                <Link to="/mes-reservations">Mes réservations</Link>
                <Link to="/admin">Admin</Link>
            </div>
        </nav>
    );
}

export default Navbar;
