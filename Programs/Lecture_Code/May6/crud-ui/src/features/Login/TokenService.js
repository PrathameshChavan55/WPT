export function storeToken(token) {
    localStorage.setItem("authToken", token);
}

export function clearToken() {
    localStorage.removeItem("authToken");
}

export function getToken() {
    return localStorage.getItem("authToken");
}