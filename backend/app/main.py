from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import base64
import urllib.parse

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
