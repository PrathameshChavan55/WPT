export function getApiConfig() {
    const token = localStorage.getItem("authToken");
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
}