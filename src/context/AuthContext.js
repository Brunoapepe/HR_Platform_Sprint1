import { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = (username, password) => {
        const mockUsers = [
            { id: 1, username: 'admin', password: '123', role: 'admin', name: 'Bruno Alberto' },
            { id: 2, username: 'rrhh', password: '123', role: 'rrhh', name: 'María López' },
        ];

        const foundUser = mockUsers.find(u => u.username === username && u.password === password);
        if (foundUser) {
            setUser(foundUser);
            return foundUser;
        }
        return null;
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};