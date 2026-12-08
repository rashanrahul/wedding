
import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    openInvitation: 'OPEN INVITATION',
    viewInvitation: 'VIEW WEDDING INVITATION',
    together: 'Together with our families,',
    invite: 'we joyfully invite you to celebrate',
    weddingCeremony: 'our wedding ceremony',
    withBlessings: 'WITH THE BLESSINGS OF OUR FAMILIES',
    saveDate: 'SAVE THE DATE',
    poruwaCeremony: 'Poruwa Ceremony at 9.30 a.m.',
    celebration: 'THE CELEBRATION',
    invitationFooter: 'Your presence will make our day even more special.',
    countdownSubtitle: 'THE COUNTDOWN BEGINS',
    countdownTitle: 'Counting Down to Forever',
    days: 'DAYS',
    hours: 'HOURS',
    minutes: 'MINUTES',
    seconds: 'SECONDS',
    joinUs: 'JOIN US AT',
    weddingLocation: 'Wedding Location',
    getDirections: 'GET DIRECTIONS',
    rsvpSubtitle: 'WE WOULD LOVE TO SEE YOU',
    kindlyRsvp: 'Kindly RSVP',
    rsvpDescription: 'Please let us know whether you will be joining us on our special day.',
    yourName: 'YOUR NAME',
    enterName: 'Enter your name',
    willAttend: 'WILL YOU ATTEND?',
    yesAttend: 'Yes, I will attend',
    cannotAttend: 'Sorry, I cannot attend',
    sendRsvp: 'SEND RSVP VIA WHATSAPP',
    rsvpFooter: 'Thank you for being part of our celebration.',
    musicOn: 'MUSIC ON',
    musicOff: 'MUSIC OFF',
  },

  si: {
    openInvitation: 'ආරාධනා පත්‍රය විවෘත කරන්න',
    viewInvitation: 'විවාහ ආරාධනාව බලන්න',
    together: 'අපගේ පවුල්වල ආශිර්වාදය සමඟින්,',
    invite: 'අපගේ සතුට බෙදා ගැනීමට ඔබට',
    weddingCeremony: 'ආදරයෙන් ආරාධනා කරමු',
    withBlessings: 'අපගේ පවුල්වල ආශිර්වාදය සමඟින්',
    saveDate: 'දිනය වෙන් කරගන්න',
    poruwaCeremony: 'පෝරුවේ චාරිත්‍රය පෙ.ව. 9.30ට',
    celebration: 'උත්සවය',
    invitationFooter: 'ඔබගේ පැමිණීම අපගේ දිනය තවත් විශේෂ කරනු ඇත.',
    countdownSubtitle: 'මංගල දිනයට ඉතිරි කාලය',
    countdownTitle: 'සදාකාලික ආදරයට ගණන් කිරීම',
    days: 'දින',
    hours: 'පැය',
    minutes: 'මිනිත්තු',
    seconds: 'තත්පර',
    joinUs: 'අප සමඟ එක්වන්න',
    weddingLocation: 'මංගල උත්සව ස්ථානය',
    getDirections: 'මාර්ගය බලන්න',
    rsvpSubtitle: 'ඔබගේ පැමිණීම අපි අපේක්ෂා කරමු',
    kindlyRsvp: 'ඔබගේ පැමිණීම තහවුරු කරන්න',
    rsvpDescription: 'අපගේ විශේෂ දිනයට ඔබ සහභාගී වනවාදැයි කරුණාකර දැනුම් දෙන්න.',
    yourName: 'ඔබගේ නම',
    enterName: 'ඔබගේ නම ඇතුළත් කරන්න',
    willAttend: 'ඔබ සහභාගී වෙනවාද?',
    yesAttend: 'ඔව්, මම සහභාගී වෙනවා',
    cannotAttend: 'කණගාටුයි, මට සහභාගී වීමට නොහැකියි',
    sendRsvp: 'WHATSAPP හරහා යවන්න',
    rsvpFooter: 'අපගේ සතුටට එක්වීම ගැන ස්තුතියි.',
    musicOn: 'සංගීතය ක්‍රියාත්මකයි',
    musicOff: 'සංගීතය අක්‍රියයි',
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('wedding-language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('wedding-language', language);
  }, [language]);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }

  return context;
}
