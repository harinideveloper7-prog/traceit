import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Load saved list of registered users from browser storage
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('traceit_users');
    return saved ? JSON.parse(saved) : [];
  });

  // Load the currently logged-in user (or null if logged out)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('traceit_user');
    return saved ? JSON.parse(saved) : null;
  });

  // 1. Create a new mock account
  function register({ name, email, password }) {
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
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

  // 2. Log in an existing mock account
  function login({ email, password }) {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return { success: false, message: 'Invalid email or password.' };
    }

    setUser(found);
    localStorage.setItem('traceit_user', JSON.stringify(found));
    return { success: true };
  }

  // 3. Log out
  function logout() {
    setUser(null);
    localStorage.removeItem('traceit_user');
  }

  // 4. Edit profile info (used later on the Profile page)
  function updateProfile(updatedFields) {
    if (!user) return;
    const updatedUser = { ...user, ...updatedFields };
    const updatedUsers = users.map((u) => (u.id === user.id ? updatedUser : u));

    setUser(updatedUser);
    setUsers(updatedUsers);
    localStorage.setItem('traceit_user', JSON.stringify(updatedUser));
    localStorage.setItem('traceit_users', JSON.stringify(updatedUsers));
  }
  // 5. Reset password for an existing mock account
  function resetPassword({ email, newPassword }) {
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!exists) {
      return { success: false, message: 'No account found with that email address.' };
    }
  
    const updatedUsers = users.map((u) =>
      u.email.toLowerCase() === email.toLowerCase() ? { ...u, password: newPassword } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('traceit_users', JSON.stringify(updatedUsers));
    return { success: true };
  }
  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}


// Shortcut hook so any page can do: const { user, login } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}