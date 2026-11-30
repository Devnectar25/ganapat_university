import { Languages } from "lucide-react";
import { languages, translations } from "./i18n";

export function LanguageToggle({ currentLanguage, onLanguageChange }) {
  return (
    <label className="goa-chat-language">
      <Languages size={15} aria-hidden="true" />
      <span className="sr-only">Chat language</span>
      <select value={currentLanguage} onChange={(event) => onLanguageChange(event.target.value)}>
        {languages.map((language) => (
          <option key={language} value={language} lang={language}>{translations[language].label}</option>
        ))}
      </select>
    </label>
  );
}
