import { LOGIN,INSCRIPTION,UPDATE_USER_PROFILE,UPDATE_USER_PASSWORD,MARK_ALL_AS_READ,DELETE_NOTIFICATION,SET_SEARCH,SET_NOTIFICATION_FILTER } from "./actiontype";
const initialState = {
    isAuthenticated: false,
    user: null,
    users: [
        {
            name : 'ibrahim',
            image : 'me.jpeg',
            lastname : 'elhichou',
            username : 'ibrahim_elhichou',
            number : '0707929509',
            email : 'ibrahim@gmail.com',
            password : '123'
        }
    ],
    notifications: [
    {
      id: 1,
      title: "New message received",
      message:
        "You have received a new message from John Doe regarding the project proposal.",
      type: "info",
      read: false,
      date: "Jan 10, 5:50PM"
    },
    {
      id: 2,
      title: "Storage almost full",
      message:
        "Your storage is 90% full. Consider upgrading your plan or deleting unnecessary files.",
      type: "warning",
      read: false,
      date: "Jan 10, 4:20PM"
    },
    {
      id: 3,
      title: "Payment successful",
      message:
        "Your payment of $99.99 has been successfully processed.",
      type: "success",
      read: true,
      date: "Jan 10, 1:50PM"
    }
  ],
  search: "",
  filter: "all" 
} 

export const reducer = (state = initialState,action ) => {
    switch ( action.type) {
        case LOGIN : 
            return {
                ...state,
                isAuthenticated : true,
                user : action.payload
            }
        case INSCRIPTION : 
            return {
                ...state,
                users : [...state.users,action.payload]
            }
        case UPDATE_USER_PROFILE:
            return {
                ...state,
                users: state.users.map(user =>
                user.username === action.payload.username
                    ? { ...user, ...action.payload.data }
                    : user
                )
            };
         case UPDATE_USER_PASSWORD:
      return {
        ...state,
        users: state.users.map(user =>
          user.username === action.payload.username
            ? { ...user, password: action.payload.newPassword }
            : user
        )
      };
      case MARK_ALL_AS_READ:
      return {
        ...state,
        notifications: state.notifications.map(n => ({
          ...n,
          read: true
        }))
      };

    case DELETE_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter(
          n => n.id !== action.payload
        )
      };

    case SET_SEARCH:
      return {
        ...state,
        search: action.payload
      };
    case SET_NOTIFICATION_FILTER:
    return {
        ...state,
        filter: action.payload
    };


        default : 
            return state;
    }
}
