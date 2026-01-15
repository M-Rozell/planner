from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine
from app.models import Base
from app.routers import jobs, crew, equipment, assignments
from app.websocket import ConnectionManager

app = FastAPI()
manager = ConnectionManager()

# -----------------------------
# DATABASE
# -----------------------------
Base.metadata.create_all(bind=engine)

# -----------------------------
# CORS CONFIGURATION
# -----------------------------
origins = [
    "http://localhost:5173",  # Vite dev server
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          # DO NOT use ["*"] unless prototyping
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# ROUTERS
# -----------------------------
app.include_router(jobs.router)
app.include_router(crew.router)
app.include_router(equipment.router)
app.include_router(assignments.router)

# -----------------------------
# WEBSOCKET
# -----------------------------
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()
    except:
        manager.disconnect(websocket)

