
import { useState, useEffect } from "react";
import filmsData from "../data/films";
import FilmCard from "../components/FilmCard";

function Accueil() {

    const [films, setFilms] = useState(() => {
        const donnees = localStorage.getItem("films");

        if (donnees) {
            return JSON.parse(donnees);
        }

        return filmsData;
    });

    useEffect(() => {
        const mettreAJourFilms = () => {
            const donnees = localStorage.getItem("films");

            if (donnees) {
                setFilms(JSON.parse(donnees));
            }
        };

        window.addEventListener("storage", mettreAJourFilms);

        return () => {
            window.removeEventListener("storage", mettreAJourFilms);
        };
    }, []);

    return (
        <div className="accueil">

            <section className="hero">
                <h1>Bienvenue chez CineBook</h1>

                <p>
                    Réservez vos places de cinéma
                    facilement et rapidement.
                </p>
            </section>

            <section className="films-section">

                <h2>Nos films disponibles</h2>

                <div className="films-container">

                    {films.map((f) => (
                        <FilmCard key={f.id} film={f} />
                    ))}

                </div>

            </section>

        </div>
    );
}

export default Accueil;
