import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [menu, setMenu] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetchMenu();
  }, []);

  function fetchMenu() {
    axios.get("http://localhost:5000/api/menu")
      .then((res) => {
        setMenu(res.data);
      });
  }

  function addItem() {

    if (name === "" || price === "") {
      alert("Enter item name and price");
      return;
    }

    axios.post("http://localhost:5000/api/menu", {
      name: name,
      price: price
    }).then(() => {
      setName("");
      setPrice("");
      fetchMenu();
    });
  }

  function deleteItem(id) {
    axios.delete(`http://localhost:5000/api/menu/${id}`)
      .then(() => {
        fetchMenu();
      });
  }

  function updateItem(id) {

    const newPrice = prompt("Enter new price");

    axios.put(`http://localhost:5000/api/menu/${id}`, {
      price: newPrice
    }).then(() => {
      fetchMenu();
    });
  }

  return (

    <div className="container">

      <h1 className="title">Restaurant Menu Management</h1>

      <div className="form">

        <input
          type="text"
          placeholder="Enter Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="addButton" onClick={addItem}>
          Add Item
        </button>

      </div>

      <h2>Menu Items</h2>

      <div className="menuGrid">

        {menu.map((item) => (

          <div className="card" key={item._id}>

            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            <button
              className="updateButton"
              onClick={() => updateItem(item._id)}
            >
              Update
            </button>

            <button
              className="deleteButton"
              onClick={() => deleteItem(item._id)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>

  );
}

export default App;