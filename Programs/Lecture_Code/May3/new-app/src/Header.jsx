import { Component } from "react";

export class Header extends Component{

    render(){
        console.log(this.props);
        const {title, description, buttonText} = this.props;
        return(
            <>
                {/* <h1>{this.props.title}</h1>
                <p>{this.props.description}</p>
                <button>{this.props.buttonText}</button> */}

                <h1>{title}</h1>
                <p>{description}</p>
                <button>{buttonText}</button>

            </>
        )
    }
}