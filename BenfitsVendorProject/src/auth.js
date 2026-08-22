const KEY = "benefit_session";
const TOKEN_KEY = "benefit_token";

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function login(session, token) {
  localStorage.setItem(KEY, JSON.stringify(session));
  localStorage.setItem(TOKEN_KEY, token);
}

export function logout() {
  localStorage.removeItem(KEY);
  localStorage.removeItem(TOKEN_KEY);
}

export function isLoggedIn() {
  return Boolean(getSession() && getToken());
}
