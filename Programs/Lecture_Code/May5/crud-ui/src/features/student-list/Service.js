export const fetchAllStudents = async () => {
    try {
        const response = await fetch('http://localhost:9000/students');
        const data = await response.json();
        // If you are using this inside a component with state:
        // setStudents(data); 
        return data;
    } catch (error) {
        console.log(error);
    }
}

//its coming from lacture_code/May1/crud-api    api is running on 9000 port and react app is running on 3000 port, so we need to use proxy in package.json file to avoid CORS error.

export const deleteStudentById = async (id) => {
    return await fetch(`http://localhost:9000/students/${id}`, {
        method: 'DELETE'
    });
};
