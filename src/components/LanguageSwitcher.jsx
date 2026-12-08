
import { useLanguage } from '../context/LanguageContext';
import './LanguageSwitcher.css';

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-switcher">
      <button
        className={language === 'si' ? 'active' : ''}
        onClick={() => setLanguage('si')}
      >
        සිංහල
      </button>

      <button
        className={language === 'en' ? 'active' : ''}
        onClick={() => setLanguage('en')}
      >
        English
      </button>
    </div>
  );
}

export default LanguageSwitcher;
