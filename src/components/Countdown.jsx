
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import weddingData from '../data/weddingData';
import './Countdown.css';
import { useLanguage } from '../context/LanguageContext';

function Countdown() {
  const { t } = useLanguage();
  const calculateTime = () => {
    const weddingDate = new Date(
      `${weddingData.weddingDate}T00:00:00+05:30`
    );

    const difference = weddingDate.getTime() - Date.now();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: t.days, value: time.days },
    { label: t.hours, value: time.hours },
    { label: t.minutes, value: time.minutes },
    { label: t.seconds, value: time.seconds },
  ];

  return (
    <motion.section
      className="countdown-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <motion.p
        className="countdown-subtitle"
        initial={{ opacity: 0, letterSpacing: '0.1em' }}
        whileInView={{ opacity: 1, letterSpacing: '4px' }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {t.countdownSubtitle}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        {t.countdownTitle}
      </motion.h2>

      <div className="countdown-grid">
        {items.map((item, i) => (
          <motion.div
            className={`countdown-item${i === 3 ? ' countdown-item-seconds' : ''}`}
            key={item.label}
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.15, type: 'spring', stiffness: 120 }}
            whileHover={{ scale: 1.08, y: -4, boxShadow: '0 16px 40px rgba(120,90,50,0.18)' }}
          >
            {i === 3 && (
              <motion.span
                className="seconds-ring"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              />
            )}
            <motion.span
              className="countdown-number"
              key={item.value}
              initial={{ opacity: 0, y: -12, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, type: 'spring', stiffness: 200 }}
            >
              {String(item.value).padStart(2, '0')}
            </motion.span>
            <span className="countdown-label">{item.label}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Countdown;
