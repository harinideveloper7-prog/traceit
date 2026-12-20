import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

function loadFromStorage(key, defaultValue) {
  const saved = localStorage.getItem(key);
  if (saved) {
    return JSON.parse(saved);
  }
  return defaultValue;
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadFromStorage('traceit_users', []));
  const [user, setUser] = useState(loadFromStorage('traceit_user', null));

  function registerUser(formData) {
    const emailExists = users.find(
      (item) => item.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (emailExists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      id: 'user-' + Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: '',
      city: '',
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setUser(newUser);

    localStorage.setItem('traceit_users', JSON.stringify(updatedUsers));
    localStorage.setItem('traceit_user', JSON.stringify(newUser));

    return { success: true };
  }

  function login(formData) {
    const matchedUser = users.find(
      (item) =>
        item.email.toLowerCase() === formData.email.toLowerCase() &&
        item.password === formData.password
    );

    if (!matchedUser) {
      return { success: false, message: 'Invalid email or password.' };
    }

    setUser(matchedUser);
    localStorage.setItem('traceit_user', JSON.stringify(matchedUser));
    return { success: true };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('traceit_user');
  }

  function updateProfile(updatedFields) {
    if (!user) {
      return;
    }

    const updatedUser = {
      ...user,
      ...updatedFields,
    };

    const updatedUsers = users.map((item) => {
      if (item.id === user.id) {
        return updatedUser;
      }
      return item;
    });

    setUser(updatedUser);
    setUsers(updatedUsers);
    localStorage.setItem('traceit_user', JSON.stringify(updatedUser));
    localStorage.setItem('traceit_users', JSON.stringify(updatedUsers));
  }

  function resetPassword(email, newPassword) {
    const foundUser = users.find(
      (item) => item.email.toLowerCase() === email.toLowerCase()
    );

    if (!foundUser) {
      return { success: false, message: 'No account found with that email address.' };
    }

    const updatedUsers = users.map((item) => {
      if (item.email.toLowerCase() === email.toLowerCase()) {
        return { ...item, password: newPassword };
      }
      return item;
    });

    setUsers(updatedUsers);
    localStorage.setItem('traceit_users', JSON.stringify(updatedUsers));
    return { success: true };
  }

  return (
    <AuthContext.Provider
      value={{ user, registerUser, login, logout, updateProfile, resetPassword }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
