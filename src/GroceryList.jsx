import { Component } from "react";
import check from "./icon.png";

export class GroceryList extends Component {
    state = {
        userInput: "",
        GroceryList: []
    };

    onChangeEvent(e) {
        this.setState({userInput: e})
    };

    addItem(input) {
        if (input === '') {
            alert ("Please enter an item")
        } else {
            let listArray=this.state.GroceryList;
            listArray.push(input);
            this.setState({GroceryList: listArray, userInput:''})
        }        
    }

    deleteItem() {
        let listArray = this.state.GroceryList;
        listArray = [];
        this.setState({GroceryList: listArray})
    }

    crossedWord(event) {
        const li = event.target;
        li.classList.toggle('crossed');
    }

    onFormSubmit(e) {
        e.preventDefault();
    }

    render() {
        return(
            <div>
                <form onSubmit={this.onFormSubmit}>
                <div className="grocery-list">   
                <input className="grocery-input" type="text" placeholder="Creat your list" 
                onChange={(e) => {this.onChangeEvent(e.target.value)}}
                value={this.state.userInput} />
            
            
                <button className="btn btn-add" onClick={() => this.addItem(this.state.userInput)}>Add</button>
            
            <ul className="items-list">
                {this.state.GroceryList.map((item, index) => (
                    <li className="grocery-item" onClick={this.crossedWord} key={index}>
                        <img src={check} alt="" width={15} />
                        <span>{item}</span>
                    </li>
                    ))}
            </ul>
           
                <button className="btn btn-delete" onClick={() => this.deleteItem()}>Delete</button>
            </div> 
            </form>
            </div>
        )
    }
}

