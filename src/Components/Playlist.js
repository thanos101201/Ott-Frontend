import React, { useState } from 'react'
import EndGame from "../assets/avengers_endgame.webp"
import AgeOfUltron from "../assets/avengers_age_of_ultron.webp"
import InfinityWar from "../assets/avengers-infinity-war.jpg"
import Avengers from "../assets/avengers.jpg"

function Playlist() {
    const[videoPlaylist, setVideoPlaylist] = useState([
        { name: "Age of Ultron", path: AgeOfUltron },
        { name: "Avengers Endgame", path: EndGame },
        { name: "Avengers Infinity War", path: InfinityWar },
        { name: "Avengers", path: Avengers }
    ]);

  const renderPlayList = () => {
    return videoPlaylist.map(vp => {
        return(
            <div className='row d-flex p-1'>
                <div className='col-12 col-md-6'>
                    <img src={vp.path} alt={vp.name} className="img-fluid" />
                </div>
                <div className='col-12 col-md-6'>
                    <h5>{vp.name}</h5>
                </div>
            </div>
        );
    });
  }
  return (
    <div className='row d-flex'>
        <div className='col-12'>
            {renderPlayList()}
        </div>
    </div>
  )
}

export default Playlist