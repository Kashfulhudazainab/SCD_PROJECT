import React, { createContext, useContext, useReducer, useCallback } from 'react';

const AppContext = createContext(null);

const initialState = {
  userData: null,
  repos: [],
  selectedRepoIds: [],   // ← user-toggled selection
  portfolio: null,
  selectedTheme: 'dark',
  loading: {
    user: false,
    repos: false,
    portfolio: false,
  },
  error: null,
};

const ACTION = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_USER: 'SET_USER',
  SET_REPOS: 'SET_REPOS',
  SET_SELECTED_REPO_IDS: 'SET_SELECTED_REPO_IDS',
  SET_PORTFOLIO: 'SET_PORTFOLIO',
  SET_THEME: 'SET_THEME',
  RESET: 'RESET',
};

const reducer = (state, action) => {
  switch (action.type) {
    case ACTION.SET_LOADING:
      return { ...state, loading: { ...state.loading, [action.key]: action.value } };
    case ACTION.SET_ERROR:
      return { ...state, error: action.payload };
    case ACTION.SET_USER:
      return { ...state, userData: action.payload, error: null };
    case ACTION.SET_REPOS:
      return {
        ...state,
        repos: action.payload,
        // Auto-select all non-fork repos by default (up to all of them)
        selectedRepoIds: action.payload
          .filter((r) => !r.isFork)
          .map((r) => String(r.repoId || r._id)),
        error: null,
      };
    case ACTION.SET_SELECTED_REPO_IDS:
      return { ...state, selectedRepoIds: action.payload };
    case ACTION.SET_PORTFOLIO:
      return { ...state, portfolio: action.payload, error: null };
    case ACTION.SET_THEME:
      return { ...state, selectedTheme: action.payload };
    case ACTION.RESET:
      return initialState;
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setLoading = useCallback((key, value) => {
    dispatch({ type: ACTION.SET_LOADING, key, value });
  }, []);

  const setError = useCallback((message) => {
    dispatch({ type: ACTION.SET_ERROR, payload: message });
  }, []);

  const setUser = useCallback((user) => {
    dispatch({ type: ACTION.SET_USER, payload: user });
  }, []);

  const setRepos = useCallback((repos) => {
    dispatch({ type: ACTION.SET_REPOS, payload: repos });
  }, []);

  const setSelectedRepoIds = useCallback((ids) => {
    dispatch({ type: ACTION.SET_SELECTED_REPO_IDS, payload: ids });
  }, []);

  const setPortfolio = useCallback((portfolio) => {
    dispatch({ type: ACTION.SET_PORTFOLIO, payload: portfolio });
  }, []);

  const setTheme = useCallback((theme) => {
    dispatch({ type: ACTION.SET_THEME, payload: theme });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: ACTION.RESET });
  }, []);

  const value = {
    ...state,
    setLoading,
    setError,
    setUser,
    setRepos,
    setSelectedRepoIds,
    setPortfolio,
    setTheme,
    reset,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
