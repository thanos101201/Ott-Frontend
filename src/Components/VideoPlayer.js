import React from 'react'

function VideoPlayer() {
  return (
    <div style={{ width: "100%", maxWidth: "800px", margin: "auto" }}>
      <video
        width="100%"
        controls
        src="http://localhost:8000/video"
        type="video/mp4"
      />
    </div>
  )
}

export default VideoPlayer