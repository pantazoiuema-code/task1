import { useState } from "react";
import "./Video.css";

function timeAgo(dateString) {
  if (!dateString) return "Recently";
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function VideoWatchModal({ video, onClose, onVideoUpdated }) {
  const [commentText, setCommentText] = useState("");

  if (!video) return null;

  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const currentUserId = currentUser?.id || currentUser?._id;
  const likesList = video.likes || [];
  const isLiked = currentUserId && likesList.includes(currentUserId);
  const commentsList = video.comments || [];

  const handleToggleLike = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Trebuie să fii logat ca să dai like!");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/videos/${video._id}/like`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      const updated = await res.json();
      if (res.ok && onVideoUpdated) {
        onVideoUpdated(updated);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Trebuie să fii logat ca să lași un comentariu!");
      return;
    }
    if (!commentText.trim()) return;

    try {
      const res = await fetch(`http://localhost:5000/api/videos/${video._id}/comment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: commentText }),
      });
      const updated = await res.json();
      if (res.ok) {
        setCommentText("");
        if (onVideoUpdated) onVideoUpdated(updated);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="watch-modal-overlay" onClick={onClose}>
      <div className="watch-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="watch-close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="watch-player-wrapper">
          <video src={video.videoUrl} controls autoPlay />
        </div>

        <div className="watch-header-row">
          <h2 className="watch-title">{video.title}</h2>
          <button type="button" className="watch-like-btn" onClick={handleToggleLike}>
            <span className="watch-heart">{isLiked ? "♥" : "♡"}</span>
            <span>{likesList.length}</span>
          </button>
        </div>

        <div className="watch-meta-row">
          <span>{video.views} views</span>
          <span>{timeAgo(video.createdAt)}</span>
          <span className="watch-tags-label">Tags:</span>
          {(video.tags || []).map((tag, i) => (
            <span key={i} className="watch-tag-pill">
              {tag}
            </span>
          ))}
        </div>

        {video.description && (
          <p className="watch-description">{video.description}</p>
        )}

        <div className="watch-comments-section">
          <div className="watch-comments-count">
            {commentsList.length} {commentsList.length === 1 ? "Comment" : "Comments"}
          </div>

          <form className="watch-comment-form" onSubmit={handleAddComment}>
            <input
              type="text"
              placeholder="Leave a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
          </form>

          <div className="watch-comments-list">
            {commentsList.map((c, idx) => (
              <div key={idx} className="watch-comment-item">
                <strong>{c.authorName}:</strong> <span>{c.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}