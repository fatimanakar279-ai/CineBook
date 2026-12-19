
import { useState, useEffect } from "react";

function MesReservations() {

    const [reservations, setReservations] = useState([]);

    useEffect(() => {
        const donnees = JSON.parse(
            localStorage.getItem("reservations") || "[]"
        );

        setReservations(donnees);
    }, []);

    const annulerReservation = (id) => {

        const nouvellesReservations = reservations.filter(
            (r) => r.id !== id
        );

        setReservations(nouvellesReservations);

        localStorage.setItem(
            "reservations",
            JSON.stringify(nouvellesReservations)
        );
    };

    return (
        <div className="mes-reservations">

            <h1>Mes réservations</h1>

            {reservations.length === 0 ? (
                <p>Aucune réservation pour le moment.</p>
            ) : (

                reservations.map((r) => (

                    <div className="reservation-card" key={r.id}>

                        <h2>{r.film}</h2>

                        <p>Date : {r.date}</p>

                        <p>Séance : {r.seance}</p>

                        <p>Places : {r.places.join(", ")}</p>

                        <h3>Prix : {r.prixTotal} DH</h3>

                        <button
                            onClick={() => annulerReservation(r.id)}
                        >
                            Annuler la réservation
                        </button>

                    </div>
                ))

            )}

        </div>
    );
}

export default MesReservations;
