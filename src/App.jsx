import { useState } from "react";
import RequestPanel from "./components/RequestPanel";
import ResponsePanel from "./components/ResponsePanel";
import { sendApiRequest } from "./services/Api";
import "./App.css";

function App() {
  const [method, setMethod] = useState("GET");

  const [url, setUrl] = useState(
    "https://jsonplaceholder.typicode.com/posts/1",
  );

  const [body, setBody] = useState(
    JSON.stringify(
      {
        title: "My First API Request",
        body: "Learning API Integration",
        userId: 1,
      },
      null,
      2,
    ),
  );

  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [headers, setHeaders] = useState(
    JSON.stringify(
      {
        Accept: "application/json",
      },
      null,
      2,
    ),
  );

  const [token, setToken] = useState("");

  const [history, setHistory] = useState([]);

  const handleSendRequest = async () => {
    setLoading(true);
    setError("");
    setResponse(null);

    try {
      let requestBody = null;

      if (["POST", "PUT", "PATCH"].includes(method)) {
        requestBody = JSON.parse(body);
      }

      const customHeaders = JSON.parse(headers);

      if (
        customHeaders === null ||
        Array.isArray(customHeaders) ||
        typeof customHeaders !== "object"
      ) {
        throw new Error("Headers must be a JSON object.");
      }

      const result = await sendApiRequest(
        method,
        url,
        requestBody,
        customHeaders,
        token,
      );

      setResponse(result);

      setHistory((previous) => [
        {
          id: Date.now(),
          method,
          url,
          status: result.status,
          responseTime: result.responseTime,
        },
        ...previous,
      ]);
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError("Invalid JSON in request body or headers.");
      } else if (err.response) {
        setError(
          `HTTP ${err.response.status}: ${
            err.response.statusText || "Request failed"
          }`,
        );
      } else if (err.request) {
        setError("No response received. Check URL or network.");
      } else {
        setError(err.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>REST API Dashboard</h1>
        <p>Test your REST APIs easily</p>
      </header>

      <main>
        <RequestPanel
          method={method}
          setMethod={setMethod}
          url={url}
          setUrl={setUrl}
          body={body}
          setBody={setBody}
          headers={headers}
          setHeaders={setHeaders}
          token={token}
          setToken={setToken}
          onSend={handleSendRequest}
          loading={loading}
        />

        <ResponsePanel
          response={response}
          error={error}
          loading={loading}
          history={history}
        />
      </main>
    </div>
  );
}

export default App;
