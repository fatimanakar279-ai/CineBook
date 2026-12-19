
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";

import {
    choisirDate,
    choisirSeance,
    choisirPlaces
} from "../redux/actions";
import { useNavigate } from "react-router-dom";

import Seat from "../components/Seat";

function Reservation() {
    const navigate = useNavigate();

    const dispatch = useDispatch();

    const film = useSelector(state => state.filmSelectionne);
    const date = useSelector(state => state.date);
    const seance = useSelector(state => state.seance);
    const places = useSelector(state => state.placesSelectionnees);

    const [placesOccupees, setPlacesOccupees] = useState([]);
    const [dateInput, setDateInput] = useState("");
    const [seanceInput, setSeanceInput] = useState("");

useEffect(() => {

    const reservations =
        JSON.parse(localStorage.getItem("reservations")) || [];

    const placesReservees = reservations
        .filter(
            (r) =>
                r.film === film?.titre &&
                r.date === dateInput &&
                r.seance === seanceInput
        )
        .flatMap((r) => r.places);

    setPlacesOccupees(placesReservees);

}, [film, dateInput, seanceInput]);

    // Valider la date et la séance
    const reserver = (e) => {
        e.preventDefault();

        dispatch(choisirDate(dateInput));
        dispatch(choisirSeance(seanceInput));
    };

    const sieges = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    // Choisir ou annuler un siège
    const choisirSiege = (numero) => {

        if (placesOccupees.includes(numero)) {
            alert("Cette place est déjà réservée !");
            return;
        }

        let nouvellesPlaces;

        if (places.includes(numero)) {
            nouvellesPlaces = places.filter(p => p !== numero);
        } else {
            nouvellesPlaces = [...places, numero];
        }

        dispatch(choisirPlaces(nouvellesPlaces));
    };

    return (
        <div className="reservation">

            <h1>Réserver votre séance</h1>

            {film ? (
                <h2>Film : {film.titre}</h2>
            ) : (
                <p>Aucun film sélectionné</p>
            )}

            <form onSubmit={reserver}>

                <label>Choisir une date :</label>

                <input
                    type="date"
                    value={dateInput}
                    onChange={(e) => setDateInput(e.target.value)}
                    required
                />

                <label>Choisir une séance :</label>

                <select
                    value={seanceInput}
                    onChange={(e) => setSeanceInput(e.target.value)}
                    required
                >
                    <option value="">-- Choisir --</option>
                    <option value="10:00">10:00</option>
                    <option value="14:00">14:00</option>
                    <option value="18:00">18:00</option>
                    <option value="21:00">21:00</option>
                </select>

                <button type="submit">Valider</button>

            </form>

            <h2>Choisir vos places</h2>

            <div className="seats-container">

                {sieges.map((numero) => (
                    <Seat
                        key={numero}
                        numero={numero}
                        selectionne={places.includes(numero)}
                        occupe={placesOccupees.includes(numero)}
                        onClick={() => choisirSiege(numero)}
                    />
                ))}

            </div>

            <h3>Résumé de votre réservation</h3>

            <p>Date : {date || "Non choisie"}</p>
            <p>Séance : {seance || "Non choisie"}</p>

            <p>
                Places : {places.length > 0
                    ? places.join(", ")
                    : "Aucune place choisie"}
            </p>
            <button
    onClick={() => navigate("/confirmation")}
    disabled={!film || !date || !seance || places.length === 0}
>
    Passer à la confirmation
</button>

        </div>
    );
}

export default Reservation;
