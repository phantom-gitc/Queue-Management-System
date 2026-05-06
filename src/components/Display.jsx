// Display component renders the queue list and actions.
const Display = ({ queue = [], onUpdateStatus, onRemoveQueue }) => {
  // Get the status color based on customer state.
  const getStatusColor = (status) => {
    switch (status) {
      case "waiting":
        return "var(--warning)";
      case "serving":
        return "var(--success)";
      case "completed":
        return "var(--info)";
      default:
        return "var(--text)";
    }
  };

  // Convert service keys to readable labels.
  const getServiceLabel = (service) => {
    switch (service) {
      case "consultation":
        return "Consultation";
      case "payment":
        return "Payment";
      case "support":
        return "Support";
      default:
        return "Unknown Service";
    }
  };

  // Calculate summary counts for the queue.
  const total = queue.length;
  const waitingCount = queue.filter((item) => item.status === "waiting").length;
  const servingCount = queue.filter((item) => item.status === "serving").length;
  const completedCount = queue.filter((item) => item.status === "completed").length;

  return (
    <div className="queue-display">
      <h2>Current Queue</h2>

      {total === 0 ? (
        // Show empty state when no queue exists.
        <p className="empty-queue">No customer data</p>
      ) : (
        <>
          {/* Summary row showing counts by status */}
          <div className="queue-summary">
            <div>Total: {total}</div>
            <div>Waiting: {waitingCount}</div>
            <div>Serving: {servingCount}</div>
            <div>Completed: {completedCount}</div>
          </div>

          <div className="queue-list">
            {queue.map((customer) => (
              <div className="queue-item" key={customer.id}>
                <div className="customer-info">
                  <h3>{customer.name}</h3>
                  <p>{getServiceLabel(customer.service)}</p>
                  <span className="status" style={{ color: getStatusColor(customer.status) }}>
                    {customer.status}
                  </span>
                </div>

                <div className="actions">
                  {customer.status === "waiting" && (
                    // Waiting customers can be served or canceled.
                    <>
                      <button className="serve-btn" onClick={() => onUpdateStatus(customer.id, "serving")}>Serve</button>
                      <button className="remove-btn" onClick={() => onRemoveQueue(customer.id)}>Cancel</button>
                    </>
                  )}

                  {customer.status === "serving" && (
                    // Serving customers can be completed or canceled.
                    <>
                      <button className="complete-btn" onClick={() => onUpdateStatus(customer.id, "completed")}>Complete</button>
                      <button className="remove-btn" onClick={() => onRemoveQueue(customer.id)}>Cancel</button>
                    </>
                  )}

                  {customer.status === "completed" && (
                    // Completed customers can be removed from the list.
                    <button className="remove-btn" onClick={() => onRemoveQueue(customer.id)}>Remove</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Export the Display component.
export default Display;