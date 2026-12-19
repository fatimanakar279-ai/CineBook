import {
    CHOISIR_FILM,
    CHOISIR_DATE,
    CHOISIR_SEANCE,
    CHOISIR_PLACES
} from "./actions";

const initialState = {
    filmSelectionne: null,
    date: "",
    seance: "",
    placesSelectionnees: [],
    reservations: []
};

function reservationReducer(state = initialState, action) {

    switch (action.type) {

        case CHOISIR_FILM:
            return {
                ...state,
                filmSelectionne: action.payload
            };

        case CHOISIR_DATE:
            return {
                ...state,
                date: action.payload
            };

        case CHOISIR_SEANCE:
            return {
                ...state,
                seance: action.payload
            };
            case CHOISIR_PLACES:
    return {
        ...state,
        placesSelectionnees: action.payload
    };

        default:
            return state;
    }
}

export default reservationReducer;