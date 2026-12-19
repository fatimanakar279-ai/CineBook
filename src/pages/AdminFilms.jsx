
import { useState } from "react";
import filmsData from "../data/films";

function AdminFilms() {

    const [films, setFilms] = useState(() => {
        const donnees = localStorage.getItem("films");

        if (donnees) {
            return JSON.parse(donnees);
        }

        localStorage.setItem("films", JSON.stringify(filmsData));
        return filmsData;
    });

    const [titre, setTitre] = useState("");
    const [categorie, setCategorie] = useState("");
    const [prix, setPrix] = useState("");
    const [image, setImage] = useState("");

    const [idModification, setIdModification] = useState(null);

    // Ajouter ou modifier un film
    const enregistrerFilm = (e) => {
        e.preventDefault();

        if (idModification === null) {

            const nouveauFilm = {
                id: Date.now(),
                titre: titre,
                categorie: categorie,
                prix: Number(prix),
                image: image
            };

            const nouveauxFilms = [...films, nouveauFilm];

            setFilms(nouveauxFilms);
            localStorage.setItem("films", JSON.stringify(nouveauxFilms));

        } else {

            const nouveauxFilms = films.map((film) =>
                film.id === idModification
                    ? {
                        ...film,
                        titre: titre,
                        categorie: categorie,
                        prix: Number(prix),
                        image: image
                    }
                    : film
            );

            setFilms(nouveauxFilms);
            localStorage.setItem("films", JSON.stringify(nouveauxFilms));
        }

        viderFormulaire();
    };

    // Remplir le formulaire pour modifier
    const modifierFilm = (film) => {
        setTitre(film.titre);
        setCategorie(film.categorie);
        setPrix(film.prix);
        setImage(film.image);
        setIdModification(film.id);
    };

    // Supprimer un film
    const supprimerFilm = (id) => {

        if (window.confirm("Voulez-vous supprimer ce film ?")) {

            const nouveauxFilms = films.filter(
                (film) => film.id !== id
            );

            setFilms(nouveauxFilms);
            localStorage.setItem("films", JSON.stringify(nouveauxFilms));
        }
    };

    // Vider le formulaire
    const viderFormulaire = () => {
        setTitre("");
        setCategorie("");
        setPrix("");
        setImage("");
        setIdModification(null);
    };

    return (
        <div className="admin-films">

            <h1>Espace Admin</h1>

            <h2>Gestion des films</h2>

            <form onSubmit={enregistrerFilm}>

                <input
                    type="text"
                    placeholder="Titre du film"
                    value={titre}
                    onChange={(e) => setTitre(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Catégorie"
                    value={categorie}
                    onChange={(e) => setCategorie(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Prix en DH"
                    value={prix}
                    onChange={(e) => setPrix(e.target.value)}
                    required
                    min="1"
                />

                <input
                    type="text"
                    placeholder="Chemin de l'image"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    required
                />

                <button type="submit">
                    {idModification === null
                        ? "Ajouter le film"
                        : "Modifier le film"}
                </button>

                {idModification !== null && (
                    <button type="button" onClick={viderFormulaire}>
                        Annuler
                    </button>
                )}

            </form>

            <h2>Liste des films ({films.length})</h2>

            <div className="admin-films-list">

                {films.map((film) => (

                    <div className="admin-film-card" key={film.id}>

                        <img src={film.image} alt={film.titre} />

                        <h3>{film.titre}</h3>

                        <p>Catégorie : {film.categorie}</p>

                        <p>Prix : {film.prix} DH</p>

                        <button onClick={() => modifierFilm(film)}>
                            Modifier
                        </button>

                        <button onClick={() => supprimerFilm(film.id)}>
                            Supprimer
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default AdminFilms;
