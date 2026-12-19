
function Seat({ numero, selectionne, occupe, onClick }) {

    return (
        <button
            className={
                occupe
                    ? "seat occupied"
                    : selectionne
                    ? "seat selected"
                    : "seat"
            }
            onClick={onClick}
            disabled={occupe}
        >
            {numero}
        </button>
    );
}

export default Seat;
