import { useEffect, useState } from 'react'

const UserData = () => {
    const [users, setUsers] = useState([]);

    const fetchUserData = async ()=>{
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
            setUsers(data);
        }catch(error){
            console.log(error);
        }
    }

    useEffect(() => {
        fetchUserData();
    },[])

    return (
        <div>
        <h3>List of Users Using Function</h3>
        <table border="1" cellPadding="10" cellSpacing={0}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Phone</th>
                </tr>
            </thead>
            <tbody>
                 {
                    users.map((user)=>{
                        return(
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
        </div>
    )
}

export default UserData;
