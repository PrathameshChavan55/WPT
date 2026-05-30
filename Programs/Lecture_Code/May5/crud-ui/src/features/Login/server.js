import axios from "axios";

export function loginUser(credentials){
    return axios.post("http://localhost:9000/admins/login", credentials);
}