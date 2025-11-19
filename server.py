from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import StreamingResponse
import os

app = FastAPI()

VIDEO_PATH = "/Users/pratiksinghthakur/Downloads/Kantara.2022[Bolly4u.org] WEB-DL Hindi ORG 720p 1GB.mkv"  # your video file

@app.get("/video")
async def stream_video(request: Request):
    file_size = os.path.getsize(VIDEO_PATH)

    range_header = request.headers.get("range")
    if range_header is None:
        # If no range header, serve entire file
        return StreamingResponse(open(VIDEO_PATH, "rb"), media_type="video/mp4")

    # Parse Range header
    range_bytes = range_header.strip().lower().split("=")[1]
    start, end = range_bytes.split("-")

    start = int(start)
    end = int(end) if end else file_size - 1

    chunk_size = (end - start) + 1

    def file_iterator(start_pos, end_pos):
        with open(VIDEO_PATH, "rb") as f:
            f.seek(start_pos)
            remaining = (end_pos - start_pos) + 1
            while remaining > 0:
                chunk = f.read(min(1024*1024, remaining))
                if not chunk:
                    break
                remaining -= len(chunk)
                yield chunk

    headers = {
        "Content-Range": f"bytes {start}-{end}/{file_size}",
        "Accept-Ranges": "bytes",
        "Content-Length": str(chunk_size),
    }

    return StreamingResponse(file_iterator(start, end),
                             status_code=206,
                             headers=headers,
                             media_type="video/mp4")
