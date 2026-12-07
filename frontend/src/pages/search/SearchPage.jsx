import { useState, useEffect } from "react";
import "./SearchPage.css";
import VideoWatchModal from "../video/video.jsx";

export default function SearchPage() {
  const [videos, setVideos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const currentUserId = currentUser?.id || currentUser?._id;

  const fetchVideos = async (search = "", tag = "") => {
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (tag) params.append("tag", tag);

      const res = await fetch(`http://localhost:5000/api/videos?${params.toString()}`);
      const data = await res.json();
      if (Array.isArray(data)) setVideos(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchVideos(searchTerm, selectedTag);
  };

  const handleToggleLike = async (e, videoId) => {
    e.stopPropagation();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Trebuie să fii logat ca să dai like!");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/videos/${videoId}/like`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      const updated = await res.json();
      if (res.ok) {
        setVideos((prev) => prev.map((v) => (v._id === videoId ? updated : v)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenVideo = async (video) => {
    setSelectedVideo(video);
    try {
      const res = await fetch(`http://localhost:5000/api/videos/${video._id}/view`, {
        method: "PATCH",
      });
      const updated = await res.json();
      if (res.ok) {
        setVideos((prev) => prev.map((v) => (v._id === video._id ? updated : v)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const mostLikedVideos = [...videos]
    .sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0))
    .slice(0, 5);

  const allTags = [...new Set(videos.flatMap((v) => v.tags || []))];

  const renderCard = (video) => {
    const likesList = video.likes || [];
    const isLiked = currentUserId && likesList.includes(currentUserId);

    return (
      <div
        className="vlog-card"
        key={video._id}
        onClick={() => handleOpenVideo(video)}
      >
        <div className="vlog-thumb">
          <video src={video.videoUrl} muted />
          <svg
            className="vlog-play-svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1e1e1e"
            strokeWidth="1.5"
          >
            <polygon points="7 4 20 12 7 20 7 4" />
          </svg>
        </div>

        <div className="vlog-title-row">
          <span className="vlog-title">{video.title}</span>
          <button
            type="button"
            className="vlog-like-btn"
            onClick={(e) => handleToggleLike(e, video._id)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={isLiked ? "#F5C518" : "none"}
              stroke="#F5C518"
              strokeWidth="2.2"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>{likesList.length}</span>
          </button>
        </div>

        <div className="vlog-views">{video.views} views</div>

        <div className="vlog-tags-row">
          <span className="tags-label">Tags:</span>
          {(video.tags || []).length > 0 ? (
            video.tags.map((tag, idx) => (
              <span key={idx} className="tag-pill">
                {tag}
              </span>
            ))
          ) : (
            <span className="tag-pill">IT</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="search-page-container">
      <form className="top-search-bar" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            fetchVideos(e.target.value, selectedTag);
          }}
        />
        <button type="submit" aria-label="Search">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#333"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </form>

      <div className="vlogs-layout">
        <div className="main-vlogs-panel">
          <h2 className="panel-heading">VLOGURI IT</h2>

          <div className="filters-bar">
            <button
              type="button"
              className="filters-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#111">
                <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
              </svg>
              <span>Filters</span>
            </button>
          </div>

          {showFilters && (
            <div className="tags-filter-dropdown">
              <button
                type="button"
                className={!selectedTag ? "active-tag" : ""}
                onClick={() => {
                  setSelectedTag("");
                  fetchVideos(searchTerm, "");
                }}
              >
                Toate
              </button>
              {allTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={selectedTag === tag ? "active-tag" : ""}
                  onClick={() => {
                    setSelectedTag(tag);
                    fetchVideos(searchTerm, tag);
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          <div className="main-vlogs-grid">
            {videos.map((video) => renderCard(video))}
          </div>
        </div>

        <div className="most-liked-panel">
          <h3 className="most-liked-heading">MOST LIKED</h3>
          <div className="most-liked-list">
            {mostLikedVideos.map((video) => renderCard(video))}
          </div>
        </div>
      </div>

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
  );
}