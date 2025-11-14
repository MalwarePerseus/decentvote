// Client-side session storage
export const sessionStore = {
  setCurrentUser(user: any) {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('currentUser', JSON.stringify(user));
    }
  },

  getCurrentUser() {
    if (typeof window !== 'undefined') {
      const user = sessionStorage.getItem('currentUser');
      return user ? JSON.parse(user) : null;
    }
    return null;
  },

  clearCurrentUser() {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('currentUser');
    }
  },

  isLoggedIn() {
    return this.getCurrentUser() !== null;
  },
};
