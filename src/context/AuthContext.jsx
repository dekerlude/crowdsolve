import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const ACCOUNTS_KEY = 'crowdsolve_accounts';
const SESSION_KEY = 'crowdsolve_user';
const ADMIN_CODE = '98765';

// Demo accounts and sessions live in this browser. Production auth needs a server.
const demoAccounts = [
  {
    id: 'user-001',
    name: 'Kartik Sehgal',
    email: 'resident@crowdsolve.com',
    password: 'resident123',
    block: 'B',
    apartment: 'B-302',
    role: 'Resident'
  },
  {
    id: 'admin-001',
    name: 'CrowdSolve Admin',
    email: 'admin@crowdsolve.com',
    password: 'admin123',
    block: 'Community',
    apartment: 'Office',
    role: 'Admin'
  }
];

function getAccounts() {
  try {
    const savedAccounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY));
    if (Array.isArray(savedAccounts) && savedAccounts.length > 0) return savedAccounts;
  } catch {
    // A fresh demo list is used if saved data cannot be read.
  }

  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(demoAccounts));
  return demoAccounts;
}

function getSavedUser() {
  try {
    const savedUser = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!savedUser?.email) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return savedUser;
  } catch {
    return null;
  }
}

function removePassword(account) {
  const safeUser = { ...account };
  delete safeUser.password;
  return safeUser;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);

  const saveSession = (account) => {
    const safeUser = removePassword(account);
    setUser(safeUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return safeUser;
  };

  const login = ({ email, password }) => {
    const account = getAccounts().find(item =>
      item.email.toLowerCase() === email.trim().toLowerCase()
      && item.password === password
    );

    if (!account) {
      return { success: false, message: 'The email or password is incorrect.' };
    }

    return { success: true, user: saveSession(account) };
  };

  const signup = ({ name, email, password, block, apartment, role = 'Resident', adminCode = '' }) => {
    const accounts = getAccounts();
    const cleanEmail = email.trim().toLowerCase();

    if (role === 'Admin' && adminCode !== ADMIN_CODE) {
      return { success: false, field: 'adminCode', message: 'The admin code is incorrect.' };
    }

    if (accounts.some(item => item.email.toLowerCase() === cleanEmail)) {
      return { success: false, field: 'email', message: 'An account with this email already exists.' };
    }

    const newAccount = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      password,
      block: block.trim().toUpperCase(),
      apartment: apartment.trim().toUpperCase(),
      role
    };

    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, newAccount]));
    return { success: true, user: saveSession(newAccount) };
  };

  const updateProfile = (changes) => {
    const updatedUser = { ...user, ...changes };
    const updatedAccounts = getAccounts().map(account =>
      account.id === user.id ? { ...account, ...changes } : account
    );

    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(updatedAccounts));
    localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
    setUser(updatedUser);
    return updatedUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{
      user,
      role: user?.role || null,
      isAuthenticated: Boolean(user),
      login,
      signup,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
