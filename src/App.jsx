import "./App.css";
import image from "./shopping.jpg";
import imageTwo from "./man.jpg";
import { GroceryList } from "./GroceryList"

function App() {
  return (
    <div  className="app">
      <div  className="container">
        <h1>My store</h1>
        <img src={ image } alt="Shopping" width={200}/>
        <h2>Grocery List</h2>
        <GroceryList />
        <img src={imageTwo} alt="ShoppingBag" width={200} />
      </div>      
    </div>
  );
}

export default App;
