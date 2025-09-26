import React from "react";
import { MapPin, Briefcase, GraduationCap, Heart, User } from "lucide-react";
import "./ProfileCard.css";

const ProfileCard = ({ profile, onViewDetails, onInterest }) => {
  const {
    id,
    name,
    age,
    profession,
    education,
    location,
    photo,
    religion,
    height,
    maritalStatus,
  } = profile;

  return (
    <div className="profile-card">
      <div className="profile-image">
        {photo ? (
          <img src={photo} alt={`${name}'s profile`} />
        ) : (
          <div className="profile-placeholder">
            <User size={40} />
          </div>
        )}
        <div className="profile-status">
          <span className="status-badge">Online</span>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-header">
          <h3 className="profile-name">{name}</h3>
          <span className="profile-age">{age} years</span>
        </div>

        <div className="profile-details">
          <div className="detail-item">
            <Briefcase size={14} />
            <span>{profession}</span>
          </div>
          <div className="detail-item">
            <GraduationCap size={14} />
            <span>{education}</span>
          </div>
          <div className="detail-item">
            <MapPin size={14} />
            <span>{location}</span>
          </div>
        </div>

        <div className="profile-meta">
          <div className="meta-item">
            <span className="meta-label">Religion:</span>
            <span className="meta-value">{religion}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Height:</span>
            <span className="meta-value">{height}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Status:</span>
            <span className="meta-value">{maritalStatus}</span>
          </div>
        </div>
      </div>

      <div className="profile-actions">
        <button className="btn btn-secondary" onClick={() => onViewDetails(id)}>
          View Profile
        </button>
        <button className="btn btn-primary" onClick={() => onInterest(id)}>
          <Heart size={16} />
          Show Interest
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
