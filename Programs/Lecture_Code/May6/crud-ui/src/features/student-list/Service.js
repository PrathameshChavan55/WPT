import axios from 'axios';
import { getApiConfig } from '../../utils/APIUtil';
export const fetchAllStudents = async () => {
    return axios.get('http://localhost:9000/students', 
       getApiConfig()
    );
}

//its coming from lacture_code/May1/crud-api    api is running on 9000 port and react app is running on 3000 port, so we need to use proxy in package.json file to avoid CORS error.

export const deleteStudentById = async (id) => {
    return axios.delete(`http://localhost:9000/students/${id}`, 
        getApiConfig()
    );
}
