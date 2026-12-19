export const CHOISIR_FILM = "CHOISIR_FILM";

export const choisirFilm = (film) => {
  return {
    type: CHOISIR_FILM,
    payload: film
  };
};
export const CHOISIR_DATE = "CHOISIR_DATE";
export const CHOISIR_SEANCE = "CHOISIR_SEANCE";

export const choisirDate = (date) => ({
    type: CHOISIR_DATE,
    payload: date
});

export const choisirSeance = (seance) => ({
    type: CHOISIR_SEANCE,
    payload: seance
});
export const CHOISIR_PLACES = "CHOISIR_PLACES";

export const choisirPlaces = (places) => ({
    type: CHOISIR_PLACES,
    payload: places
});