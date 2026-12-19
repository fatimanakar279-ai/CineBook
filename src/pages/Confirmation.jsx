
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Confirmation() {

    const film = useSelector(state => state.filmSelectionne);
    const date = useSelector(state => state.date);
    const seance = useSelector(state => state.seance);
    const places = useSelector(state => state.placesSelectionnees);

    const navigate = useNavigate();

    const prixTotal = film
        ? film.prix * places.length
        : 0;

    const confirmerReservation = () => {

        if (!film || !date || !seance || places.length === 0) {
            alert("Veuillez compléter votre réservation !");
            return;
        }

        const nouvelleReservation = {
            id: Date.now(),
            film: film.titre,
            date: date,
            seance: seance,
            places: places,
            prixTotal: prixTotal
        };

        const reservationsExistantes =
            JSON.parse(localStorage.getItem("reservations")) || [];

        reservationsExistantes.push(nouvelleReservation);

        localStorage.setItem(
            "reservations",
            JSON.stringify(reservationsExistantes)
        );
        console.log("Réservation enregistrée :", 
    JSON.parse(localStorage.getItem("reservations"))
);
        alert("Votre réservation est confirmée !");

        navigate("/mes-reservations");
    };

    return (
        <div className="confirmation">

            <h1>Confirmation de réservation</h1>

            <h2>Résumé de votre réservation</h2>

            <p>
                Film : {film ? film.titre : "Aucun film"}
            </p>

            <p>Date : {date || "Non choisie"}</p>

            <p>Séance : {seance || "Non choisie"}</p>

            <p>
                Places : {places.length > 0
                    ? places.join(", ")
                    : "Aucune place"}
            </p>

            <h3>Prix total : {prixTotal} DH</h3>

            <button onClick={confirmerReservation}>
                Confirmer ma réservation
            </button>

        </div>
    );
}

export default Confirmation;
