// Import the main application stylesheet.
import "./App.css";
// Import the display component for showing queued customers.
import Display from "./components/Display";
// Import the queue form component for adding new customers.
import QueueForm from "./components/QueueForm";
// Import React state hook.
import { useState } from "react";

const App = () => {
  // Store the queue list as component state.
  const [queue, setQueue] = useState([]);

  // Add a new customer object to the queue.
  const addToQueue = (customer) => {
    setQueue([...queue, { ...customer, id: Date.now(), status: "waiting" }]);
  };

  // Update the status of a customer in the queue.
  const updateStatus = (id, newStatus) => {
    setQueue(
      queue.map((customer) =>
        customer.id === id ? { ...customer, status: newStatus } : customer,
      ),
    );
  };

  // Remove a customer from the queue by id.
  const removeQueue = (id) => {
    setQueue(queue.filter((customer) => customer.id !== id));
  };

  // Render the application UI.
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

// Export the App component as the default export.
export default App;
