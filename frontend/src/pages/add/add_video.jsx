import { useState } from "react";
import './add_video.css'
import UploadImage from '../../assets/upload.png'

export default function Video() {
    const [videoFile, setVideoFile] = useState(null);
    const [videoName, setVideoName] = useState("");
    const [description, setDescription] = useState("");
    const [tags, setTags] = useState("");

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setVideoFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ videoFile, videoName, description, tags });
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
                
                <button type="button" className="close-btn">✕</button>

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