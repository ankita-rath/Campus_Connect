import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import axiosInstance from '../api/axiosInstance'; // Use the new instance

const AuthContext = createContext();
export const useAuth = () => { return useContext(AuthContext); };

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLoggedIn = async () => {
            try {
                // Use the new instance for the 'me' endpoint
                const response = await axiosInstance.get('/api/auth/me');
                setUser(response.data);
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkLoggedIn();
    }, []);

    const login = async (email, password) => {
        const response = await authService.login({ email, password });
        setUser(response);
    };
    const register = async (name, email, password, rollNumber) => {
        const response = await authService.register({ name, email, password, rollNumber });
        setUser(response);
    };
    const logout = async () => {
        await authService.logout();
        setUser(null);
    };

    const value = { user, loading, login, register, logout };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};