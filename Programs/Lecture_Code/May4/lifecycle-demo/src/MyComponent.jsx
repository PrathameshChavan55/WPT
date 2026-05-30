import { Component } from "react";

export class MyComponent extends Component {

  constructor() {
    super();
    this.state ={
        users : []
    }
  }

    render(){
        return (
            <div>
                <h1>List of User Using Class</h1>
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
                            this.state.users.map((user)=>{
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
        );
    }

    async componentDidMount(){
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();

            this.setState({users:data});

        }catch(error){
            console.log(error)
        }
        
    }
  
}