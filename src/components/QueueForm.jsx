// Import React state hook.
import { useState } from "react";
// Import the icon used inside the submit button.
import { FaUserPlus } from 'react-icons/fa'

const QueueForm = ({ onAdd }) => {
  // State for the customer name input field.
  const [name, setName] = useState('');

  // State for the selected service option.
  const [service, setService] = useState('')

  // Handle form submission.
  const handleSubmit = (event) => {
    event.preventDefault();

    // Validation: require both name and service.
    if (!name.trim() || !service.trim()) return;

    // Pass the new customer data to the parent component.
    onAdd({ name, service });

    // Reset the form fields after submit.
    setName('');
    setService('');
  }

  return (
    <div>
      <form className="queue-form" onSubmit={handleSubmit}>
        <h2>Add To Queue</h2>

        <div className="form-group">
          <input
            type="text"
            placeholder="Customer Name"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>

        <div className="form-group">
          <select value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">Select Service</option>
            <option value="consultation">Consultation</option>
            <option value="payment">Payment</option>
            <option value="support">Support</option>
          </select>
        </div>

        <button type="submit"><FaUserPlus />Add Customer</button>
      </form>
    </div>
  )
}

// Export the queue form component.
export default QueueForm