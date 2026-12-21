
function ResponsePanel({
  response,
  error,
  loading,
  history,
}) {
  const copyResponse = async () => {
    try {
      await navigator.clipboard.writeText(
        JSON.stringify(response.data, null, 2)
      );
      alert("Response copied successfully!");
    } catch {
      alert("Unable to copy response.");
    }
  };

  return (
    <div className="response-panel">
      <h2>API Response</h2>

      {loading && <p>Loading response...</p>}

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}

      {response && !loading && (
        <>
          <div className="status">
            Status: {response.status} {response.statusText}
          </div>

          <p>
            Response Time: {response.responseTime} ms
          </p>

          <button onClick={copyResponse}>
            Copy JSON
          </button>

          <pre>
            {response.data === null ||
            response.data === undefined ||
            response.data === ""
              ? "No response body returned."
              : JSON.stringify(response.data, null, 2)}
          </pre>
        </>
      )}

      {!response && !error && !loading && (
        <p>Your API response will appear here.</p>
      )}

      <hr />

      <h2>Request History</h2>

      {history.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        history.map((item) => (
          <div key={item.id} className="history-item">
            <strong>{item.method}</strong>
            <p>{item.url}</p>
            <span>Status: {item.status}</span>
            <span> | {item.responseTime} ms</span>
          </div>
        ))
      )}
    </div>
  );
}

export default ResponsePanel;
