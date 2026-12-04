import { useState } from "react";
import './profile.css'
import PictureImage from '../../assets/Ellipse 1.png'
import FotoImage from '../../assets/camera.png'

export default function Profile(){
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
                </div>


        </div>
    )
}