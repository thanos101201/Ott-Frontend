import React, { useState } from 'react'
import EndGame from "../assets/avengers_endgame.webp"
import AgeOfUltron from "../assets/avengers_age_of_ultron.webp"
import InfinityWar from "../assets/avengers-infinity-war.jpg"
import Avengers from "../assets/avengers.jpg"


function VideoGrid() {
  const[videos, setVideos] = useState([
    { name: "Age of Ultron", path: AgeOfUltron },
    { name: "Avengers Endgame", path: EndGame },
    { name: "Avengers Infinity War", path: InfinityWar },
    { name: "Avengers", path: Avengers }
  ]);

  const renderVideoGrid = () => {
    return videos.map(v => {
        return(
            <div className='col-12 col-md-3'>
                <div className="card text-white bg-primary mb-3" style={{ maxWidth: "20rem" }}>
                    <div className="card-header">
                        <img src={v.path} alt={v.name} className="img-fluid" />
                    </div>
                    <div className="card-body">
                        {v.name}
                    </div>
                </div>
            </div>
        );
    });
  }
  return (
    <div className='container'>
        <div className='row d-flex'>
            <div className='col-12'>
                <div className='row d-flex mt-1'>
                    {renderVideoGrid()}
                </div>
            </div>
        </div>
    </div>
  )
}

export default VideoGrid