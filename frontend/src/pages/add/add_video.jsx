import { useState } from "react";
import './add_video.css'
import UploadImage from '../../assets/upload.png'

export default function Video({ onUploadSuccess }) {
    const [videoFile, setVideoFile] = useState(null);
    const [videoName, setVideoName] = useState("");
    const [description, setDescription] = useState("");
    const [tags, setTags] = useState("");

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setVideoFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Trebuie să fii logat ca să postezi un vlog!");
            return;
        }
        if (!videoFile) {
            alert("Alege un fișier video mai întâi!");
            return;
        }
        if (!videoName.trim()) {
            alert("Introdu un nume pentru videoclip!");
            return;
        }

        const formData = new FormData();
        formData.append("videoFile", videoFile);
        formData.append("videoName", videoName);
        formData.append("description", description);
        formData.append("tags", tags);

        try {
            const response = await fetch("http://localhost:5000/api/videos", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const data = await response.json();
            if (!response.ok) {
                alert(data.message || "Eroare la încărcarea vlogului.");
                return;
            }

            alert("Vlog postat cu succes!");
            setVideoFile(null);
            setVideoName("");
            setDescription("");
            setTags("");

            if (onUploadSuccess) onUploadSuccess();
        } catch (err) {
            console.error(err);
            alert("Nu s-a putut conecta la server.");
        }
    };

    return (
        <div className='upload-container'>
            <div className='left-wrapper'>
                <input
                    id="video-upload-input"
                    type="file"
                    accept="video/*"
                    onChange={handleFileChange}
                    hidden
                />
                <label htmlFor="video-upload-input" className="upload-dropzone">
                    {videoFile ? (
                        <span className="selected-file-name">{videoFile.name}</span>
                    ) : (
                        <img
                            src={UploadImage}
                            alt="Upload video"
                            className="upload-pill-img"
                        />
                    )}
                </label>
            </div>

            <div className='right-wrapper'>
                <button 
                    type="button" 
                    className="close-btn"
                    onClick={() => { if (onUploadSuccess) onUploadSuccess(); }}
                >
                    ✕
                </button>

                <form className="upload-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Video name:"
                        value={videoName}
                        onChange={(e) => setVideoName(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Description:"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Tags:"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                    />

                    <button type="submit" className="post-vlog-btn">
                        Post vlog
                    </button>
                </form>
            </div>
        </div>
    )
}