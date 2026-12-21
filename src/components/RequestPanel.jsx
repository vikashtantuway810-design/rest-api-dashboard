
function RequestPanel({
  method,
  setMethod,
  url,
  setUrl,
  body,
  setBody,
  headers,
  setHeaders,
  token,
  setToken,
  onSend,
  loading,
}) {
  return (
    <div className="request-panel">
      <h2>API Request</h2>

      <div className="request-controls">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="PATCH">PATCH</option>
          <option value="DELETE">DELETE</option>
        </select>

        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter API URL"
        />

        <button onClick={onSend} disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
      </div>

      {["POST", "PUT", "PATCH"].includes(method) && (
        <>
          <h3>Request Body (JSON)</h3>

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={6}
          />
        </>
      )}

      <h3>Authorization</h3>

      <input
        type="password"
        value={token}
        onChange={(e) => setToken(e.target.value)}
        placeholder="Enter Bearer Token (optional)"
      />

      <h3>Custom Headers (JSON)</h3>

      <textarea
        value={headers}
        onChange={(e) => setHeaders(e.target.value)}
        rows={4}
        placeholder={'{\n  "Accept": "application/json"\n}'}
      />
    </div>
  );
}

export default RequestPanel;
