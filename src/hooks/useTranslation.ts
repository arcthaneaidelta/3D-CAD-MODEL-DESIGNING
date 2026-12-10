import en from '../locales/en.json';
import de from '../locales/de.json';
import hu from '../locales/hu.json';
import { useAppStore } from '../store/useAppStore';

const dictionaries = { en, de, hu };

export function useTranslation() {
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const t = dictionaries[language];

  return { t, language, setLanguage };
}
