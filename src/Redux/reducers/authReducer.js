import { UPDATE_USER_PROFILE } from "../actions/types";

const initialState = {
  user: {
    name: 'aya rbib',
    email: 'aya@forminnova.com',
    role: 'student'
  },
  isAuthenticated: true
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case UPDATE_USER_PROFILE:
      return {
        ...state,
        user: {
          ...state.user,
          ...action.payload
        }
      };

    default:
      return state;
  }
}