import React, { useState } from 'react'
import EndGame from "../assets/avengers_endgame.webp"
import AgeOfUltron from "../assets/avengers_age_of_ultron.webp"
import InfinityWar from "../assets/avengers-infinity-war.jpg"
import Avengers from "../assets/avengers.jpg"
function UserProfile() {

    const [name, setName] = useState("Pratiksingh Thakur");
    const [location, setLocation] = useState("India");
    const [subscriptionType, setSubscriptionType] = useState("");
    const [videoThumbnail, setVideoThumbnail] = useState([
        { name: "Age of Ultron", path: AgeOfUltron },
        { name: "Avengers Endgame", path: EndGame },
        { name: "Avengers Infinity War", path: InfinityWar },
        { name: "Avengers", path: Avengers }
    ]);

    const renderThumbnails = () => {
        return videoThumbnail.map(vp => (
            <div className='col-12 col-md-3' key={vp.name}>
                <div className="card text-white bg-primary mb-3" style={{ maxWidth: "20rem" }}>
                    <div className="card-header">{vp.name}</div>
                    <div className="card-body">
                        <img src={vp.path} alt={vp.name} className="img-fluid" />
                    </div>
                </div>
            </div>
        ));
    };

    return (
        <div className='container'>
            <div className='row d-flex'>
                <div className='col-12 col-md-6 ms-0'>
                    <h1>{name}</h1>
                </div>
            </div>

            <div className='row d-flex'>
                <div className='col-12 col-md-3'>
                    <h4>Location</h4>
                </div>
                <div className='col-12 col-md-3'>
                    <h4>{location}</h4>
                </div>
            </div>
            <div className='row d-flex'>
                <div className='col-12 col-md-3'>
                    <h4>Location</h4>
                </div>
                <div className='col-12 col-md-3'>
                    <h4>{location}</h4>
                </div>
            </div>

            <div className='row d-flex'>
                {renderThumbnails()}
            </div>
        </div>
    );
}

export default UserProfile;
