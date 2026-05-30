export function storeRole(role) {
    localStorage.setItem("role", role);
}

export function clearRole() {
    localStorage.removeItem("role");
}

export function getRole() {
    return localStorage.getItem("role");
}