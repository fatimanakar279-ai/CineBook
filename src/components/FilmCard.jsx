import { useDispatch } from "react-redux";
import { choisirFilm } from "../redux/actions";
import { useNavigate } from "react-router-dom";

function FilmCard({ film }) {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const reserver = () => {
        dispatch(choisirFilm(film));
        navigate("/reservation");
    };

    return (
        <div className="film-card">

            <img src={film.image} alt={film.titre} />

            <div className="film-info">

                <h3>{film.titre}</h3>
                <p>{film.categorie}</p>
                <h4>{film.prix} DH</h4>

                <button
                    onClick={reserver}
                    className="btn-reserver"
                >
                    Réserver
                </button>

            </div>
        </div>
    );
}

export default FilmCard;