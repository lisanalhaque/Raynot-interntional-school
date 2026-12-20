import { useCallback, useEffect, useMemo, useState } from 'react';
import { isLiveApiConfigured } from '../services/apiClient';
import { schoolApi } from '../services/schoolApi';
import { AuthContext } from './authContextValue';

const TOKEN_STORAGE_KEY = 'ris_jwt_session_token';

const readStoredToken = () => {
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
};

const writeStoredToken = (token) => {
  try {
    if (token) {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage unavailability in restricted browsing modes.
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => readStoredToken());
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() => Boolean(readStoredToken()));

  useEffect(() => {
    if (!token || !isLiveApiConfigured()) {
      setUser(null);
      setIsLoading(false);
      return undefined;
    }

    let active = true;
    setIsLoading(true);
    schoolApi
      .getMe(token)
      .then((res) => {
        if (active) {
          setUser(res.data?.user || null);
        }
      })
      .catch(() => {
        if (active) {
          writeStoredToken('');
          setToken('');
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const login = useCallback(async (credentials) => {
    const res = await schoolApi.login(credentials);
    const nextToken = res.data?.token || '';
    const nextUser = res.data?.user || null;
    writeStoredToken(nextToken);
    setToken(nextToken);
    setUser(nextUser);
    return nextUser;
  }, []);

  const register = useCallback(async (payload) => {
    const res = await schoolApi.register(payload);
    const nextToken = res.data?.token || '';
    const nextUser = res.data?.user || null;
    writeStoredToken(nextToken);
    setToken(nextToken);
    setUser(nextUser);
    return nextUser;
  }, []);

  const logout = useCallback(() => {
    writeStoredToken('');
    setToken('');
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, token, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
