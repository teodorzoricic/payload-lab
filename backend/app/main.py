from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import base64
import hashlib
import urllib.parse
import jwt

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# BASE64
# -----------------------------

@app.get("/base64/encode")
def base64_encode(text: str):
    encoded = base64.b64encode(text.encode()).decode()
    return {"result": encoded}


@app.get("/base64/decode")
def base64_decode(text: str):
    decoded = base64.b64decode(text).decode()
    return {"result": decoded}


# -----------------------------
# URL ENCODE
# -----------------------------

@app.get("/url/encode")
def url_encode(text: str):
    return {"result": urllib.parse.quote(text)}


@app.get("/url/decode")
def url_decode(text: str):
    return {"result": urllib.parse.unquote(text)}


# -----------------------------
# HASHES
# -----------------------------

@app.get("/hash/md5")
def md5_hash(text: str):
    return {
        "result": hashlib.md5(text.encode()).hexdigest()
    }


@app.get("/hash/sha1")
def sha1_hash(text: str):
    return {
        "result": hashlib.sha1(text.encode()).hexdigest()
    }


@app.get("/hash/sha256")
def sha256_hash(text: str):
    return {
        "result": hashlib.sha256(text.encode()).hexdigest()
    }


# -----------------------------
# JWT DECODE
# -----------------------------

@app.get("/jwt/decode")
def jwt_decode(token: str):
    decoded = jwt.decode(
        token,
        options={"verify_signature": False}
    )

    return decoded

# -----------------------------
# PAYLOADS
# -----------------------------

import json
import os

DATA_FILE = os.path.join(
    os.path.dirname(__file__),
    "data",
    "payloads.json"
)


@app.get("/payloads")
def get_payloads(category: str = None):

    with open(DATA_FILE, "r") as f:
        payloads = json.load(f)

    if category:
        payloads = [
            p for p in payloads
            if p["category"] == category
        ]

    return payloads