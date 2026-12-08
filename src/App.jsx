
import Envelope from './components/Envelope';
import LanguageSwitcher from './components/LanguageSwitcher';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <LanguageSwitcher />

      <main>
        <Envelope />
      </main>
    </LanguageProvider>
  );
}

export default App;
