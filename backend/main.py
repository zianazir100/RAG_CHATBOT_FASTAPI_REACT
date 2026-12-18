import os

import uuid
from fastapi import FastAPI, File, UploadFile
from fastapi import HTTPException
from fastapi.middleware.cors import CORSMiddleware

from agent import build_agent
from ingest import build_vector_store, load_and_split
from schema import ChatRequest

sessions = {} 

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)  # create the folder if it doesn't exist

app = FastAPI()

origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/hello")
def hello():
    return {"msg": "hi"}


@app.post("/upload")
def upload(file: UploadFile = File(...)):
    # basename() strips folders from the name, so a file called
    # "../../something.pdf" can't be written outside uploads/
    filename = os.path.basename(file.filename)
    path = os.path.join(UPLOAD_DIR, filename)

    with open(path, "wb") as f:
        f.write(file.file.read())

    new_chunks = load_and_split(path)


    vector_db = build_vector_store(new_chunks)          # TODO: build a vector store from new_chunks
    agent = build_agent(vector_db)                      # TODO: build an agent from vector_db

    session_id = uuid.uuid4().hex                       # random unique ID, like "3f9a1c..."
    sessions[session_id] = agent

    return {"session_id": session_id, "filename": filename, "chunks": len(new_chunks)}



@app.post("/chat")
def chat(req: ChatRequest):
    agent = sessions.get(req.session_id)
    if agent is None:
        raise HTTPException(status_code=404, detail="Session not found. Upload a document first.")

    response = agent.invoke(
        {"messages": [{"role": "user", "content": req.message}]},
        {"configurable": {"thread_id": req.session_id}},
    )
    return {"answer": response["messages"][-1].content}


@app.get("/sessions/{session_id}/messages")
def get_messages(session_id: str):
    agent = sessions.get(session_id)
    if agent is None:
        raise HTTPException(status_code=404, detail="Session not found")

    # Ask the agent for its saved state for this thread
    state = agent.get_state({"configurable": {"thread_id": session_id}})
    history = state.values.get("messages", [])

    result = []
    for m in history:
        if m.type == "human":
            result.append({"role": "user", "content": m.content})
        elif m.type == "ai" and not m.tool_calls:   # skip "I'll call the tool now" steps
            result.append({"role": "ai", "content": m.content})
        # tool messages (retrieved chunks) are skipped
    return result