"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [payloads, setPayloads] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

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
            className="border border-green-700 p-4 rounded"
          >
            <h2 className="text-xl text-green-300">
              {p.name}
            </h2>

            <p className="text-green-500 text-sm">
              {p.category.toUpperCase()}
            </p>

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
    </div>
  );
}
