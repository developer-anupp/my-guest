from fastapi import FastAPI

from routes.extraction_routes import router

app = FastAPI(title="Extract Info Service")

app.include_router(router)
