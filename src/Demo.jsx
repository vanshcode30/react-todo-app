import { useState } from "react";
import "./Demo.css";

export default function Demo() {

  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  function addItem() {
    if (newItem.trim() === "") return;

    const newTask = {
      text: newItem,
      completed: false
    };

    setItems([...items, newTask]);
    setNewItem("");
  }

  function deleteItem(indexToDelete) {
    const filteredItems = items.filter((item, index) => {
      return index !== indexToDelete;
    });

    setItems(filteredItems);
  }

  function toggleComplete(indexToToggle) {
    const updatedItems = items.map((item, index) => {
      if (index === indexToToggle) {
        return {
          ...item,
          completed: !item.completed
        };
      }
      return item;
    });

    setItems(updatedItems);
  }

  function clearAll() {
    setItems([]);
  }

  return (
    <div className="container">

      <div className="todo-card">

        <h2>My Todo App</h2>

        <div className="input-section">
          <input
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Enter task"
          />
          <button className="add-btn" onClick={addItem}>
            Add
          </button>
        </div>

        {items.length > 0 && (
          <button className="clear-btn" onClick={clearAll}>
            Clear All
          </button>
        )}

        <div className="todo-list">
          {items.map((item, index) => (
            <div key={index} className="todo-item">

              <span
                className={item.completed ? "completed" : ""}
              >
                {item.text}
              </span>

              <div className="btn-group">
                <button
                  className="complete-btn"
                  onClick={() => toggleComplete(index)}
                >
                  {item.completed ? "Undo" : "Complete"}
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteItem(index)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
