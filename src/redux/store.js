import { legacy_createStore as createStore } from "redux";
import reservationReducer from "./reducer";

const store = createStore(reservationReducer);

export default store;