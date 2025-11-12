import { useState } from "react";
import "./App.css";
import { sendMessage } from "@/msg";

function App() {
  const [count, setCount] = useState(50);
  const [offset, setOffset] = useState(0);

  const [name, setName] = useState("");
  const [profileUrlSubstring, setProfileUrlSubstring] = useState("");

  return (
    <div className="card">
      <h1>
        Crawl and Log
      </h1>
      <div>
        Count{" "}
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />
      </div>
      <div>
        Offset{" "}
        <input
          type="number"
          value={offset}
          onChange={(e) => setOffset(Number(e.target.value))}
        />
      </div>
      <div>
        <button
          onClick={() => {
            sendMessage("crawlAndLog", { count: 3, offset: 0 });
          }}
        >
          Crawl
        </button>
      </div>
      <hr />

      <div>
        <div>
          name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div>
            url
            <input
              type="text"
              value={profileUrlSubstring}
              onChange={(e) => setProfileUrlSubstring(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={() => {
            sendMessage("continueCrawlAndLog", {
              name,
              profileUrlSubstring,
              count,
            });
          }}
        >
          Continue Crawl
        </button>
      </div>
    </div>
  );
}

export default App;
