import { useState } from "react";
import './profile.css'
import PictureImage from '../../assets/Ellipse 1.png'
import FotoImage from '../../assets/camera.png'

const initialVideos = [
    { id: 1, title: "v1", views: 67, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 2, title: "v2", views: 223, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 3, title: "v3", views: 324, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 4, title: "v4", views: 43, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 5, title: "v5", views: 875, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 6, title: "v6", views: 632, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
];

export default function Profile(){

    const [videos, setVideos] = useState(initialVideos);
    const [selectedVideo, setSelectedVideo] = useState(null);

    return(
        <div className="profile-container">
            <div className="date-wrapper">
                <div className="profilepic-wrapper">
                    <img src={PictureImage} />
                </div>
                <div className="scris-wrapper">
                    <div className="name-wrapper">
                        <div>USER NAME</div>
                    </div>
                    <div className="subs-wrapper">
                        <div>Subscribers: </div>
                        <div className="button-wrapper">
                            <button onClick={()=>{
                            }}>
                                EDIT PROFILE
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="sublinie-wrapper">
                 <div className="butoane-wrapper">

                    <div className="create-wrapper">
                        <button onClick={()=>{
                        }}>
                            Create post                            
                        </button>
                    </div>
                    
                    <div className="vlog-wrapper">
                        <div>My vlogs</div>
                    </div>
                        
                    <div className="filters-wrapper">
                        <button onClick={()=>{
                        }}>
                            Filters
                        </button>
                    </div>

                </div>

                <div className="grid-container">
                    {videos.map((video) => (
                        <div className="card-wrapper"
                            key={video.id} 
                            onClick={() => setSelectedVideo(video)}
                        >
                         <div className="thumbnail-wrapper">
                            {video.thumbnail ? (
                                <img src={video.thumbnail} alt={video.title} className="thumbnail-img" />
                            ) : null}
                                
                            <svg className="play-wrapper" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.5">
                                <polygon points="7 4 20 12 7 20 7 4" />
                            </svg>
                        </div>

                        <div className="info-wrapper">
                            <span className="title-wrapper">{video.title}</span>
                            <button 
                                className="dots-wrapper" 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    alert(`Opțiuni pentru: ${video.title}`);
                                }}
                            >
                                ⋮
                            </button>
                        </div>

                        <div className="views-wrapper">
                            <span>▶</span> {video.views}                            
                        </div>
                    </div>
                ))}
            </div>
            

            </div>


        </div>
    )
}