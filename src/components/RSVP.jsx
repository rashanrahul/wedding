
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, CheckCircle } from 'lucide-react';
import weddingData from '../data/weddingData';
import './RSVP.css';
import { useLanguage } from '../context/LanguageContext';

function RSVP() {
  const { t, language } = useLanguage();

  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState('yes');

  const sendRSVP = (e) => {
    e.preventDefault();

    if (!guestName.trim()) {
      alert(
        language === 'si'
          ? 'කරුණාකර ඔබගේ නම ඇතුළත් කරන්න.'
          : 'Please enter your name.'
      );
      return;
    }

    const attendanceText =
      attendance === 'yes'
        ? language === 'si'
          ? 'සහභාගී වෙනවා'
          : 'Will attend'
        : language === 'si'
          ? 'සහභාගී වීමට නොහැකියි'
          : 'Cannot attend';

    const message =
      language === 'si'
        ? `විවාහ RSVP 💍

නම: ${guestName}
පැමිණීම: ${attendanceText}

විවාහය: ${weddingData.bride} & ${weddingData.groom}
දිනය: ${weddingData.displayDate}
ස්ථානය: ${weddingData.venue}`
        : `Wedding RSVP 💍

Name: ${guestName}
Attendance: ${attendanceText}

Wedding: ${weddingData.bride} & ${weddingData.groom}
Date: ${weddingData.displayDate}
Venue: ${weddingData.venue}`;

    const whatsappUrl = `https://wa.me/${weddingData.whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.section
      className="rsvp-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="rsvp-card"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CheckCircle size={30} />
        </motion.div>

        <motion.p
          className="rsvp-subtitle"
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          whileInView={{ opacity: 1, letterSpacing: '3px' }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {t.rsvpSubtitle}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {t.kindlyRsvp}
        </motion.h2>

        <motion.p
          className="rsvp-description"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {t.rsvpDescription}
        </motion.p>

        <motion.form
          onSubmit={sendRSVP}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >

          <label htmlFor="guest-name">
            {t.yourName}
          </label>

          <input
            id="guest-name"
            type="text"
            placeholder={t.enterName}
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            required
          />

          <label htmlFor="attendance">
            {t.willAttend}
          </label>

          <select
            id="attendance"
            value={attendance}
            onChange={(e) => setAttendance(e.target.value)}
          >
            <option value="yes">{t.yesAttend}</option>
            <option value="no">{t.cannotAttend}</option>
          </select>

          <button type="submit">
            <MessageCircle size={18} />
            {t.sendRsvp}
          </button>

        </motion.form>

        <p className="rsvp-footer">
          {t.rsvpFooter}
        </p>

      </motion.div>
    </motion.section>
  );
}

export default RSVP;
