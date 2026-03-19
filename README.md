# Payload Lab

Local-only playground for poking at common web payloads. Searchable payload catalogue, a few encoding/hashing utility endpoints, and a sandboxed iframe that renders XSS payloads in a deliberately vulnerable demo page so you can see them fire safely.

![FastAPI](https://img.shields.io/badge/API-FastAPI-009688)
![Next.js](https://img.shields.io/badge/Frontend-Next.js-000000)

## Features

- Payload catalogue covering XSS, SQLi, LFI, JWT, SSTI, RCE
- Category filter + search on the frontend
- Copy-to-clipboard button on every payload card
- Vulnerable comment-system iframe sandbox for safe XSS testing
- Backend utility endpoints: base64, URL encoding, MD5/SHA1/SHA256, JWT decode

## Categories

| Category | Examples |
| --- | --- |
| XSS | `<script>`, image `onerror`, SVG `onload`, iframe `javascript:` |
| SQLi | OR-bypass, UNION, comment truncation, time-based |
| LFI | Linux and Windows traversal |
| JWT | None-algorithm header, inspection samples |
| SSTI | Jinja2 expression probes |
| RCE | Command-injection examples |

## Architecture

```text
payload-lab/
├── backend/
│   └── app/
│       ├── data/payloads.json
│       └── main.py
└── frontend/
    └── app/                # Next.js app router
```

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/payloads` | All payloads (use `?category=xss` to filter) |
| `GET` | `/base64/encode?text=…` | Base64 encode |
| `GET` | `/base64/decode?text=…` | Base64 decode |
| `GET` | `/url/encode?text=…` | URL encode |
| `GET` | `/url/decode?text=…` | URL decode |
| `GET` | `/hash/md5?text=…` | MD5 |
| `GET` | `/hash/sha1?text=…` | SHA1 |
| `GET` | `/hash/sha256?text=…` | SHA256 |
| `GET` | `/jwt/decode?token=…` | Decode JWT without signature check |

## Run locally

Backend:

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend at `http://127.0.0.1:8000`, frontend at `http://localhost:3000`.

## Use it responsibly

Lab use only. Don't fire these payloads at anything you don't own or have permission to test.
