import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

const STORAGE_KEY = 'fareed-portfolio-theme';

const themes = [
  { id: 'midnight-cobalt', name: 'Midnight Cobalt', swatch: '#526BFF' },
  { id: 'modern-earth', name: 'Modern Earth', swatch: '#B9D6A4' },
  { id: 'creative-digital', name: 'Creative Digital', swatch: '#B7A0FF' },
  { id: 'neo-brutalist', name: 'Neo Brutalist', swatch: '#D4FF36' },
] as const;

type ThemeId = (typeof themes)[number]['id'];

function isThemeId(value: string | undefined): value is ThemeId {
  return themes.some((theme) => theme.id === value);
}

function ThemeSwitcher() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>(() => {
    const activeTheme = document.documentElement.dataset.theme;
    return isThemeId(activeTheme) ? activeTheme : 'midnight-cobalt';
  });
  const [status, setStatus] = useState(() =>
    document.documentElement.dataset.themeStorage === 'unavailable'
      ? 'Theme preference storage is unavailable in this browser session.'
      : '',
  );
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  function chooseTheme(theme: ThemeId) {
    document.documentElement.dataset.theme = theme;
    setSelectedTheme(theme);
    setStatus('');

    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
      delete document.documentElement.dataset.themeStorage;
    } catch {
      document.documentElement.dataset.themeStorage = 'unavailable';
      setStatus('Theme changed, but your preference could not be saved.');
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (index + 1) % themes.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (index - 1 + themes.length) % themes.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = themes.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    chooseTheme(themes[nextIndex].id);
    buttons.current[nextIndex]?.focus();
  }

  return (
    <div className="theme-control">
      <span className="theme-control__label" id="theme-control-label">
        Theme
      </span>
      <div
        className="theme-options"
        role="radiogroup"
        aria-labelledby="theme-control-label"
      >
        {themes.map((theme, index) => {
          const isSelected = selectedTheme === theme.id;

          return (
            <button
              aria-checked={isSelected}
              aria-label={theme.name}
              className="theme-option"
              key={theme.id}
              onClick={() => chooseTheme(theme.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              role="radio"
              tabIndex={isSelected ? 0 : -1}
              type="button"
            >
              <span
                aria-hidden="true"
                className="theme-option__swatch"
                style={{ backgroundColor: theme.swatch }}
              />
              <span className="theme-option__name">{theme.name}</span>
            </button>
          );
        })}
      </div>
      <span className="theme-control__status" aria-live="polite" role="status">
        {status}
      </span>
    </div>
  );
}

export default ThemeSwitcher;
