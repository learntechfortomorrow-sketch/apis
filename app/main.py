from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import auth, extraction

# Create tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="SmartDocument AI",
    description="Extract structured data from invoices using AI",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "name": "SmartDocument AI",
        "version": "1.0.0",
        "status": "operational",
        "endpoints": {
            "docs": "/docs",
            "health": "/health",
            "register": "/auth/register",
            "extract": "/extract/invoice"
        }
    }

@app.get("/health")
def health():
    return {"status": "healthy", "service": "document-extraction"}

app.include_router(auth.router)
app.include_router(extraction.router)