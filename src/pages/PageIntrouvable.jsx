
import { Link } from "react-router-dom";

function PageIntrouvable() {
    return (
        <div className="page-introuvable">
            <h1>404</h1>
            <h2>Page introuvable !</h2>
            <p>Désolé, la page que vous cherchez n'existe pas.</p>

            <Link to="/" className="btn-retour">
                Retour à l'accueil
            </Link>
        </div>
    );
}

export default PageIntrouvable;
