const KEYNAME = 'mltoken';

export const getToken = () => localStorage.getItem(KEYNAME)

export const saveToken = (token: string) => localStorage.setItem(KEYNAME, token)

export const clearToken = () => localStorage.removeItem(KEYNAME)

// export const saveUserData = (userObject) => localStorage.setItem('user', JSON.stringify(userObject))
// export const getUserData = () => localStorage.getItem('user')
// export const clearUserData = () => localStorage.removeItem('user')