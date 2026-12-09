
import { useRef, useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import weddingData from '../data/weddingData';
import './InvitationPage.css';
import Countdown from './Countdown';
import LocationSection from './LocationSection';
import RSVP from './RSVP';

const PETALS = [
  { left: '5%',  size: 20, dur: 10, delay: 0,   drift: 55 },
  { left: '15%', size: 14, dur: 13, delay: 2,   drift: -45 },
  { left: '27%', size: 18, dur: 11, delay: 4,   drift: 50 },
  { left: '40%', size: 12, dur: 15, delay: 1,   drift: -60 },
  { left: '55%', size: 16, dur: 12, delay: 3,   drift: 40 },
  { left: '67%', size: 22, dur: 9,  delay: 5,   drift: -35 },
  { left: '78%', size: 13, dur: 14, delay: 1.5, drift: 55 },
  { left: '90%', size: 17, dur: 11, delay: 3.5, drift: -50 },
  { left: '22%', size: 11, dur: 16, delay: 6,   drift: 45 },
  { left: '60%', size: 19, dur: 10, delay: 7,   drift: -40 },
];

const SPARKLES = [
  { left: '14%', top: '32%', delay: 0.2 },
  { left: '26%', top: '68%', delay: 0.8 },
  { left: '38%', top: '18%', delay: 1.3 },
  { left: '62%', top: '25%', delay: 0.5 },
  { left: '76%', top: '64%', delay: 1.1 },
  { left: '86%', top: '40%', delay: 1.6 },
  { left: '50%', top: '80%', delay: 0.9 },
];

function Petal({ left, size, dur, delay, drift }) {
  return (
    <motion.span
      className="falling-petal"
      aria-hidden="true"
      style={{ left, fontSize: size }}
      animate={{
        y: ['-5vh', '108vh'],
        x: [0, drift * 0.5, drift, drift * 0.6, 0],
        rotate: [0, 120, 270, 420, 540],
        opacity: [0, 0.8, 0.6, 0.3, 0],
      }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
    >
      ✿
    </motion.span>
  );
}

function InvitationPage() {
  const audioRef = useRef(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().then(() => setIsMusicPlaying(true)).catch(() => {});
  }, []);

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    } else {
      try { await audioRef.current.play(); setIsMusicPlaying(true); }
      catch (e) { console.error(e); }
    }
  };

  return (
    <div className="invitation-page">
      <audio ref={audioRef} src="/music/wedding-music.mp3" loop />

      {/* Falling petals */}
      {!reduceMotion && PETALS.map((p, i) => <Petal key={i} {...p} />)}

      {/* Music button */}
      <motion.button
        type="button"
        className="music-button"
        onClick={toggleMusic}
        aria-label={isMusicPlaying ? t.musicOff : t.musicOn}
        aria-pressed={isMusicPlaying}
        whileHover={{ scale: 1.08, boxShadow: '0 8px 24px #80613d30' }}
        whileTap={{ scale: 0.93 }}
      >
        <motion.span
          animate={isMusicPlaying ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {isMusicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </motion.span>
        {isMusicPlaying ? t.musicOn : t.musicOff}
      </motion.button>

      {/* ── HERO SECTION ── */}
      <motion.section
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Ambient orbs */}
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />

        {/* Top ornament */}
        <motion.div
          className="hero-ornament"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <span className="orn-line" />
          <motion.span
            className="orn-diamond"
            animate={{ rotate: [0, 180, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            ◆
          </motion.span>
          <span className="orn-line" />
        </motion.div>

        {/* Blessing label */}
        <motion.p
          className="hero-label"
          initial={{ opacity: 0, y: -16, letterSpacing: '0.05em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.3em' }}
          transition={{ duration: 1.3, delay: 0.5 }}
        >
          {t.withBlessings}
        </motion.p>

        {/* Couple names */}
        <div className="hero-names">
          <motion.h1
            initial={{ opacity: 0, x: -80, filter: 'blur(8px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.7 }}
          >
            {weddingData.bride}
          </motion.h1>
          <motion.span
            className="hero-and"
            initial={{ opacity: 0, scale: 0, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 1.1, type: 'spring', stiffness: 180 }}
          >
            &
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, x: 80, filter: 'blur(8px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.7 }}
          >
            {weddingData.groom}
          </motion.h1>
        </div>

        {/* Portrait */}
        <div className="hero-portrait" aria-label="Kandyan bride and groom">
          <motion.div
            className="portrait-glow"
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Bride */}
          <motion.img
            className="portrait-bride"
            src="/images/kandyan-bride-cutout.png"
            alt="Kandyan bride"
            initial={reduceMotion ? false : { x: -220, opacity: 0 }}
            animate={reduceMotion ? {} : {
              x: [-220, -160, -95, -42, -10, 0],
              opacity: [0, 0.35, 0.65, 0.88, 1, 1],
            }}
            transition={reduceMotion ? {} : {
              duration: 5.0, delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
              times: [0, 0.18, 0.42, 0.68, 0.88, 1],
            }}
          />

          {/* Groom */}
          <motion.img
            className="portrait-groom"
            src="/images/kandyan-groom-cutout.png"
            alt="Kandyan groom"
            initial={reduceMotion ? false : { x: 220, opacity: 0 }}
            animate={reduceMotion ? {} : {
              x: [220, 160, 95, 42, 10, 0],
              opacity: [0, 0.35, 0.65, 0.88, 1, 1],
            }}
            transition={reduceMotion ? {} : {
              duration: 2.8, delay: 0.5,
              ease: [0.16, 1, 0.3, 1],
              times: [0, 0.18, 0.42, 0.68, 0.88, 1],
            }}
          />

          {/* Sparkles after couple meets */}
          {!reduceMotion && SPARKLES.map((s) => (
            <motion.span
              key={`${s.left}-${s.top}`}
              className="portrait-sparkle"
              aria-hidden="true"
              style={{ left: s.left, top: s.top }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.4, 1.3, 0.5], y: [4, -18, 4], rotate: [0, 72, 0] }}
              transition={{ duration: 2.8, delay: s.delay + 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              ✦
            </motion.span>
          ))}

          {/* Heart */}
          <motion.div
            className="portrait-heart"
            initial={{ opacity: 0, scale: 0, x: '-50%', y: '-50%' }}
            animate={{ opacity: 1, scale: [0, 1.5, 0.85, 1.1, 1], x: '-50%', y: '-50%' }}
            transition={{ duration: 0.8, delay: reduceMotion ? 0 : 3.5, type: 'spring', stiffness: 240, damping: 10 }}
          >
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut', delay: 4.5 }}
            >
              ♥
            </motion.span>
          </motion.div>

          {/* Side flowers */}
          <motion.span className="portrait-flower portrait-flower-left"
            animate={{ rotate: [0, 22, -16, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >✿</motion.span>
          <motion.span className="portrait-flower portrait-flower-right"
            animate={{ rotate: [0, -22, 16, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >✿</motion.span>
        </div>

        {/* Invitation text */}
        <motion.p
          className="hero-invite-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.8 }}
        >
          {t.together}<br />{t.invite} {t.weddingCeremony}
        </motion.p>

        {/* Date pill */}
        <motion.div
          className="hero-date-pill"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 4.2, type: 'spring', stiffness: 140 }}
        >
          <span className="hero-date-label">{t.saveDate}</span>
          <strong className="hero-date-value">{weddingData.displayDate}</strong>
          <span className="hero-ceremony-time">{t.poruwaCeremony}</span>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          className="hero-ornament"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 4.6 }}
        >
          <span className="orn-line" />
          <motion.span
            className="orn-leaf"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            ❧
          </motion.span>
          <span className="orn-line" />
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, delay: 5.5, repeat: Infinity }}
        >
          <span>↓</span>
        </motion.div>
      </motion.section>

      {/* ── DETAILS SECTION ── */}
      <motion.section
        className="details-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1 }}
      >
        <div className="details-inner">
          <motion.div
            className="section-badge"
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 160 }}
          >
            ✦
          </motion.div>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, letterSpacing: '0.05em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.28em' }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            {t.celebration}
          </motion.p>
          <motion.h2
            className="details-venue"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {weddingData.venue}
          </motion.h2>
          <motion.p
            className="details-address"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            {weddingData.address}
          </motion.p>
          <motion.p
            className="details-footer-text"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {t.invitationFooter}
          </motion.p>
        </div>
      </motion.section>

      {/* ── COUNTDOWN ── */}
      <Countdown />

      {/* ── LOCATION ── */}
      <LocationSection />

      {/* ── RSVP ── */}
      <RSVP />

      {/* ── FOOTER ── */}
      <motion.footer
        className="page-footer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <div className="footer-ornament">
          <span className="orn-line" />
          <motion.span
            animate={{ scale: [1, 1.4, 1], rotate: [0, 25, -25, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            ✦
          </motion.span>
          <span className="orn-line" />
        </div>
        <motion.span
          className="footer-with-love"
          initial={{ opacity: 0, letterSpacing: '0.05em' }}
          whileInView={{ opacity: 1, letterSpacing: '0.3em' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          WITH LOVE
        </motion.span>
        <strong className="footer-names">
          {weddingData.bride} <i>&</i> {weddingData.groom}
        </strong>
        <motion.span
          className="footer-hearts"
          animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          ♥ ♥ ♥
        </motion.span>
        <div className="footer-shop">
          <span className="footer-shop-name">Aradhana Invitations</span>
          <a className="footer-shop-phone" href="tel:+94707937390">
            +94 70 793 7390
          </a>
        </div>
      </motion.footer>
    </div>
  );
}

export default InvitationPage;
