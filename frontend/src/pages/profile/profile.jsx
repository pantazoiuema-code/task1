import { useState, useEffect } from "react";
import './profile.css'
import PictureImage from '../../assets/Ellipse 1.png'
import FotoImage from '../../assets/camera.png'
import Video from "../add/add_video.jsx";
import VideoWatchModal from "../video/video.jsx";

const initialVideos = [
    { id: 1, title: "v1", views: 67, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 2, title: "v2", views: 223, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 3, title: "v3", views: 324, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 4, title: "v4", views: 43, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 5, title: "v5", views: 875, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
    { id: 6, title: "v6", views: 632, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "" },
];

export default function Profile(){

    const [videos, setVideos] = useState([]);
    const [user, setUser] = useState(null);
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [optionsVideo, setOptionsVideo] = useState(null);

    useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    fetch("http://localhost:5000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error(err));
      fetch("http://localhost:5000/api/videos/my", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setVideos(data);
      })
      .catch((err) => console.error(err));
  }, []);

    return(
        <div className="profile-container">
            <div className="date-wrapper">
                <div className="profilepic-wrapper">
                    <img src={PictureImage} />
                </div>
                <div className="scris-wrapper">
                    <div className="name-wrapper">
                        <div>{user ? user.fullName : "USER NAME"}</div>
                    </div>
                    <div className="subs-wrapper">
                        <div>Subscribers: {user ? user.subscribers : 0}</div>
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
                        <button onClick={() => setIsCreateOpen(true)}>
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
                    {videos.map((video) => {
                        const videoId = video._id || video.id;

                        return (
                            <div 
                                className="card-wrapper"
                                key={videoId} 
                                onClick={async () => {
                                    setSelectedVideo(video);
                                    if (video._id) {
                                        try {
                                            const res = await fetch(`http://localhost:5000/api/videos/${video._id}/view`, {
                                                method: "PATCH"
                                            });
                                            const updated = await res.json();
                                            setVideos((prev) =>
                                                prev.map((v) => (v._id === video._id ? updated : v))
                                            );
                                        } catch (err) {
                                            console.error(err);
                                        }
                                    }
                                }}
                            >
                                <div className="thumbnail-wrapper">
                                    {video.thumbnail ? (
                                        <img src={video.thumbnail} alt={video.title} className="thumbnail-img" />
                                    ) : (
                                        <video src={video.videoUrl} className="thumbnail-img" muted />
                                    )}
                                        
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
                                            setOptionsVideo(video);
                                        }}
                                    >
                                        ⋮
                                    </button>
                                </div>

                                <div className="views-wrapper">
                                    <span>▶</span> {video.views}                            
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            {isCreateOpen && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100vw",
                        height: "100vh",
                        backgroundColor: "rgba(0, 0, 0, 0.6)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1000
                    }}
                    onClick={() => setIsCreateOpen(false)}
                >
                    <div onClick={(e) => e.stopPropagation()}>
                        <Video
                            onUploadSuccess={() => {
                                setIsCreateOpen(false);
                                const token = localStorage.getItem("token");
                                fetch("http://localhost:5000/api/videos/my", {
                                    headers: { Authorization: `Bearer ${token}` },
                                })
                                    .then((res) => res.json())
                                    .then((data) => {
                                        if (Array.isArray(data)) setVideos(data);
                                    });
                            }}
                        />
                    </div>
                </div>
            )}
            {optionsVideo && (
                <div
                    className="dots-modal-overlay"
                    onClick={() => setOptionsVideo(null)}
                >
                    <div
                        className="dots-modal-box"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="dots-modal-close"
                            onClick={() => setOptionsVideo(null)}
                        >
                            ✕
                        </button>

                        <div className="dots-modal-content">
                            <div className="dots-modal-preview">
                                <video src={optionsVideo.videoUrl} muted />
                                <span className="dots-modal-play">▷</span>
                            </div>

                            <div className="dots-modal-details">
                                <div className="dots-detail-row">
                                    <span>Video name:</span>
                                    <strong>{optionsVideo.title}</strong>
                                </div>
                                <div className="dots-detail-row">
                                    <span>Description:</span>
                                    <strong>{optionsVideo.description || "NONE"}</strong>
                                </div>
                                <div className="dots-detail-row">
                                    <span>Tags:</span>
                                    <strong>
                                        {optionsVideo.tags && optionsVideo.tags.length > 0
                                            ? optionsVideo.tags.join(", ")
                                            : "NONE"}
                                    </strong>
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="dots-delete-btn"
                            onClick={async () => {
                                const token = localStorage.getItem("token");
                                try {
                                    const res = await fetch(`http://localhost:5000/api/videos/${optionsVideo._id}`, {
                                        method: "DELETE",
                                        headers: { Authorization: `Bearer ${token}` },
                                    });
                                    if (res.ok) {
                                        setVideos((prev) => prev.filter((v) => v._id !== optionsVideo._id));
                                        setOptionsVideo(null);
                                    }
                                } catch (err) {
                                    console.error(err);
                                }
                            }}
                        >
                            Delete video
                        </button>
                    </div>
                </div>
            )}
            <VideoWatchModal
                video={selectedVideo}
                onClose={() => setSelectedVideo(null)}
                onVideoUpdated={(updatedVideo) => {
                    setSelectedVideo(updatedVideo);
                    setVideos((prev) =>
                        prev.map((v) => (v._id === updatedVideo._id ? updatedVideo : v))
                    );
                }}
            />
        </div>
    )
}