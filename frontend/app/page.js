"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [payloads, setPayloads] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const [selectedPayload, setSelectedPayload] = useState(null);

  useEffect(() => {

    async function loadPayloads() {

      let url = "http://127.0.0.1:8000/payloads";

      if (category !== "all") {
        url += `?category=${category}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      setPayloads(data);
    }

    loadPayloads();

  }, [category]);

  async function copyPayload(text) {

  try {

    await navigator.clipboard.writeText(text);

    alert("Copied!");

  } catch  {

    const textarea = document.createElement("textarea");

    textarea.value = text;

    document.body.appendChild(textarea);

    textarea.select();

    document.execCommand("copy");

    document.body.removeChild(textarea);

    alert("Copied!");
  }
}

  const filtered = payloads.filter((p) =>
    p.payload.toLowerCase().includes(search.toLowerCase()) ||
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">

      <div className="border-b border-green-700 p-4">
        <h1 className="text-3xl text-green-300">
          PAYLOAD LAB
        </h1>

        <p className="text-green-500 mt-1">
          Cybersecurity Payload Toolkit
        </p>
      </div>

      <div className="p-4 flex gap-3 flex-wrap">

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-black border border-green-700 p-2"
        >
          <option value="all">All</option>
          <option value="xss">XSS</option>
          <option value="sqli">SQLi</option>
          <option value="lfi">LFI</option>
          <option value="jwt">JWT</option>
          <option value="ssti">SSTI</option>
          <option value="rce">RCE</option>
        </select>

        <input
          placeholder="Search payloads..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-black border border-green-700 p-2 flex-1"
        />

      </div>

      <div className="p-4 grid gap-4">

        {filtered.map((p) => (

          <div
  key={p.id}
  onClick={() => setSelectedPayload(p)}
  className="border border-green-700 p-4 rounded cursor-pointer hover:bg-green-950"
>

            <div className="flex justify-between items-center">

              <div>
                <h2 className="text-xl text-green-300">
                  {p.name}
                </h2>

                <p className="text-green-500 text-sm">
                  {p.category.toUpperCase()}
                </p>
                <div className="flex gap-2 mt-2 flex-wrap">

  <span className="border border-green-700 px-2 py-1 text-xs">
    {p.difficulty}
  </span>

 {p.tags?.map((tag, index) => (
    <span
      key={index}
      className="border border-green-900 px-2 py-1 text-xs text-green-500"
    >
      #{tag}
    </span>
  ))}

</div>
              </div>

             <button
  onClick={() => copyPayload(p.payload)}
  className="border border-green-500 px-3 py-1 hover:bg-green-900 transition"
>
  Copy Payload
</button>

            </div>

            <p className="mt-3 text-green-200">
              {p.description}
            </p>

            <div className="mt-4 bg-black border border-green-800 p-3 overflow-x-auto">
              <code>
                {p.payload}
              </code>
            </div>

          </div>
        ))}

      </div>
        {/* SANDBOX */}
{selectedPayload && (
  <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-8 z-50">

    <div className="bg-black border border-green-700 w-full max-w-4xl p-6 rounded">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-2xl text-green-300">
          Payload Sandbox
        </h2>

        <button
          onClick={() => setSelectedPayload(null)}
          className="border border-red-500 px-3 py-1"
        >
          Close
        </button>

      </div>

      <p className="text-green-500 mb-4">
        Testing:
      </p>

      <div className="border border-green-800 p-4 bg-black mb-6">
        <code>{selectedPayload.payload}</code>
      </div>

      <iframe
        title="sandbox"
        className="w-full h-96 border border-green-700 bg-white"
        sandbox="allow-scripts"
        srcDoc={`
<html>
<head>
  <style>
    body {
      background: #0f172a;
      color: #00ff88;
      font-family: monospace;
      padding: 30px;
    }

    .card {
      border: 1px solid #00ff88;
      padding: 20px;
      border-radius: 10px;
      background: #020617;
    }

    input {
      background: black;
      border: 1px solid #00ff88;
      color: #00ff88;
      padding: 10px;
      width: 100%;
      margin-top: 10px;
    }

    button {
      margin-top: 10px;
      background: black;
      border: 1px solid #00ff88;
      color: #00ff88;
      padding: 10px;
      cursor: pointer;
    }

    #output {
      margin-top: 20px;
      border: 1px dashed #00ff88;
      padding: 15px;
      min-height: 80px;
    }
  </style>
</head>

<body>

  <div class="card">

    <h1>Vulnerable Comment System</h1>

    <p>
      This page renders user input directly into HTML.
    </p>

    <input
      id="comment"
      placeholder="Write comment..."
    />

    <button onclick="postComment()">
      Post Comment
    </button>

    <div id="output"></div>

  </div>

  <script>

    document.getElementById("comment").value =
\`${selectedPayload.payload}\`;

function postComment() {

  const text =
    document.getElementById("comment").value;

  document.getElementById("output").innerHTML =
    text;
}

  </script>

</body>
</html>
`}
      />

    </div>

  </div>
)}
    </div>
  );
}