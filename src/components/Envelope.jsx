
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import weddingData from '../data/weddingData';
import './Envelope.css';
import InvitationPage from './InvitationPage';
import { useLanguage } from '../context/LanguageContext';

function Envelope() {
  const [isOpen, setIsOpen] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);
  const { t } = useLanguage();

  if (showInvitation) {
    return <InvitationPage />;
  }

  return (
    <div className="envelope-container">
      <div className="envelope-heading">
        <p>YOU ARE INVITED TO</p>
        <h1>The Wedding Celebration</h1>
        <span>✦</span>
      </div>

      <div className={`envelope ${isOpen ? 'opened' : ''}`}>
        <motion.div
          className="invitation-card"
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: isOpen ? -50 : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 1.1, delay: isOpen ? 0.9 : 0 }}
        >
          <div className="card-border">
            <span className="card-flower">❀</span>
            <p className="card-small">Together with their families</p>

            <h2>{weddingData.bride}</h2>
            <span className="card-and">&</span>
            <h2>{weddingData.groom}</h2>

            <div className="card-divider">✦</div>

            <p className="card-date">
              {weddingData.displayDate}
            </p>

            <p className="card-venue">
              {weddingData.venue}
            </p>

            <span className="card-flower">❀</span>
          </div>
        </motion.div>

        <div className="envelope-back"></div>

        <motion.div
          className="envelope-flap"
          animate={{
            rotateX: isOpen ? 180 : 0
          }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        />

        <div className="envelope-front">
          <div className="envelope-decoration">
            <span>❀</span>
          </div>
        </div>

        <motion.div
          className="wax-seal"
          style={{ x: '-50%', y: '-50%' }}
          animate={{
            opacity: isOpen ? 0 : 1,
            scale: isOpen ? 0.5 : 1,
          }}
        >
          S & G
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="open"
            className="envelope-button"
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-expanded="false"
          >
            {t.openInvitation}
          </motion.button>
        ) : (
          <motion.button
            key="view-invitation"
            className="envelope-button"
            type="button"
            onClick={() => setShowInvitation(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            aria-expanded="true"
          >
            {t.viewInvitation}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Envelope;
