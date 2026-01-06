// InviteModal.jsx - modal for planning movie night with calendar integration

import React, { useState } from 'react';
import { styles } from '../styles/styles';
import { generateCalendarUrl, generateInviteText } from '../utils/helpers';

const InviteModal = ({ pairing, onClose, onShareConfetti }) => {
  // form state
  const [inviteDate, setInviteDate] = useState("");
  const [inviteTime, setInviteTime] = useState("19:00");
  const [inviteMessage, setInviteMessage] = useState("");
  const [copied, setCopied] = useState(false);

  // hover effect handlers for close button
  const handleCloseMouseEnter = (e) => {
    e.currentTarget.style.borderColor = "#c8ee45";
    e.currentTarget.style.color = "#c8ee45";
  };

  const handleCloseMouseLeave = (e) => {
    e.currentTarget.style.borderColor = "#2a2a35";
    e.currentTarget.style.color = "#808080";
  };

  // copy invite text to clipboard
  const handleCopyInvite = () => {
    const text = generateInviteText(pairing, inviteDate, inviteTime, inviteMessage);
    navigator.clipboard.writeText(text);
    setCopied(true);
    onShareConfetti();
    setTimeout(() => setCopied(false), 2000);
  };

  // handle calendar button click
  const handleCalendarClick = () => {
    onShareConfetti();
  };

  // get calendar url
  const calendarUrl = generateCalendarUrl(pairing, inviteDate, inviteTime, inviteMessage);

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* close button */}
        <button 
          style={styles.modalClose} 
          onClick={onClose}
          onMouseEnter={handleCloseMouseEnter}
          onMouseLeave={handleCloseMouseLeave}
        >
          ✕
        </button>
        
        {/* modal header */}
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>Plan Your Movie Night</h2>
        </div>
        
        {/* pairing display */}
        <div style={styles.modalPairing}>
          <span style={styles.modalMovieTitle}>{pairing.movie.title}</span>
          <span style={styles.modalPairingWith}>+</span>
          <span style={styles.modalRecipeName}>{pairing.recipe.name}</span>
        </div>
        
        {/* form */}
        <div style={styles.modalForm}>
          {/* date input */}
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>Date</label>
            <input 
              type="date" 
              value={inviteDate} 
              onChange={(e) => setInviteDate(e.target.value)} 
              style={styles.formInput} 
            />
          </div>
          
          {/* time input */}
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>Time</label>
            <input 
              type="time" 
              value={inviteTime} 
              onChange={(e) => setInviteTime(e.target.value)} 
              style={styles.formInput} 
            />
          </div>
          
          {/* message input */}
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>Message (optional)</label>
            <textarea 
              value={inviteMessage} 
              onChange={(e) => setInviteMessage(e.target.value)} 
              placeholder="Add a personal note..." 
              rows={3} 
              style={styles.formTextarea} 
            />
          </div>
        </div>
        
        {/* action buttons - only show when date is selected */}
        {inviteDate && (
          <div style={styles.modalActions}>
            <a 
              href={calendarUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={styles.calendarButton}
              onClick={handleCalendarClick}
            >
              Add to Google Calendar
            </a>
            <button 
              onClick={handleCopyInvite} 
              style={styles.copyButton}
            >
              {copied ? "Copied!" : "Copy Invite to Share"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InviteModal;
