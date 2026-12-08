
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import weddingData from '../data/weddingData';
import './LocationSection.css';
import { useLanguage } from '../context/LanguageContext';

function LocationSection() {
  const { t } = useLanguage();
  const mapUrl =
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent(`${weddingData.venue}, ${weddingData.address}`);

  return (
    <motion.section
      className="location-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="location-heading">
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          whileInView={{ opacity: 1, letterSpacing: '4px' }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {t.joinUs}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {t.weddingLocation}
        </motion.h2>
        <motion.span
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >✦</motion.span>
      </div>

      <motion.div
        className="location-details"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25 }}
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MapPin size={30} />
        </motion.div>

        <h3>{weddingData.venue}</h3>
        <p>{weddingData.address}</p>

        <motion.a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="directions-button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <Navigation size={17} />
          {t.getDirections}
        </motion.a>
      </motion.div>

      <motion.div
        className="location-map"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3 }}
      >
        <iframe
          title="Wedding Venue Location"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            `${weddingData.venue}, ${weddingData.address}`
          )}&output=embed`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.div>
    </motion.section>
  );
}

export default LocationSection;
