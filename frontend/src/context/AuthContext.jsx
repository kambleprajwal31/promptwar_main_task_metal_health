import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
  accessToken: localStorage.getItem('accessToken'),
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      localStorage.setItem('accessToken', action.payload.token);
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
        accessToken: action.payload.token,
      };
    case 'LOGOUT':
      localStorage.removeItem('accessToken');
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        accessToken: null,
      };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // TODO: Verify token with backend on mount
  useEffect(() => {
    if (state.accessToken) {
      // For MVP, assume token is valid
      dispatch({
        type: 'SET_USER',
        payload: { username: 'Student', exam_type: 'NEET' },
      });
    }
  }, [state.accessToken]);

  const login = (token, user) => {
    dispatch({ type: 'LOGIN', payload: { token, user } });
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
