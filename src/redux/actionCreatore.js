import { LOGIN,
    INSCRIPTION,
    UPDATE_USER_PROFILE,
    UPDATE_USER_PASSWORD,
    MARK_ALL_AS_READ,
    DELETE_NOTIFICATION,
    SET_SEARCH,
    SET_NOTIFICATION_FILTER
} from "./actiontype";

export const login =  (user)  => ({
    type : LOGIN,
    payload : user
})

export const inscription = (name,lastname,username,tel,email,password) => ({
    type : INSCRIPTION,
    payload : {
        name : name,
        lastname : lastname,
        username : username,
        tel : tel,
        email : email,
        password : password
    }
}) 
export const updateUserProfile = (username, data) => {
  return {
    type: UPDATE_USER_PROFILE,
    payload: {
      username,
      data
    }
  };
};


export const updateUserPassword = (username, newPassword) => {
  return {
    type: UPDATE_USER_PASSWORD,
    payload: {
      username,
      newPassword
    }
  };
};


export const markAllAsRead = () => ({
  type: MARK_ALL_AS_READ
});

export const deleteNotification = id => ({
  type: DELETE_NOTIFICATION,
  payload: id
});

export const setNotificationSearch = value => ({
  type: SET_SEARCH,
  payload: value
});
export const setNotificationFilter = (filter) => ({
  type: SET_NOTIFICATION_FILTER,
  payload: filter
});







