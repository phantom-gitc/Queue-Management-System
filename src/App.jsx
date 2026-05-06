import "./App.css";
import Display from "./components/Display";
import QueueForm from "./components/QueueForm";
import { useState } from "react";

const App = () => {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    setQueue([...queue, { ...customer, id: Date.now(), status: "waiting" }]);
  };

  const updateStatus = (id, newStatus) => {
    setQueue(
      queue.map((customer) =>
        customer.id === id ? { ...customer, status: newStatus } : customer,
      ),
    );
  };

  const removeQueue = (id) => {
    setQueue(queue.filter((customer) => customer.id !== id));
  };

  return (
    <div className="app">
      <header>
        <h1>Queue Management System</h1>
        <p>Manage Your Coustomer Efficiency</p>
      </header>

      <main>
        <QueueForm onAdd={addToQueue} />

        <Display
          queue={queue}
          onUpdateStatus={updateStatus}
          onRemoveQueue={removeQueue}
        />
      </main>
    </div>
  );
};

export default App;
