import React, { useState } from 'react';
import { Palette, X, Check, Link2 } from 'lucide-react';
import { DESIGN_THEMES } from '../data/themes';

export default function ThemeSwitcher({
  activeTheme,
  onSelectTheme,
  onCopyLink,
}) {
  const [open, setOpen] = useState(false);
  const current =
    DESIGN_THEMES.find((t) => t.id === activeTheme) || DESIGN_THEMES[0];

  const handleCopy = (e, themeId, themeName) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}?theme=${themeId}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    onCopyLink(themeName, url);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="animate-fade-in w-80 max-w-[calc(100vw-2.5rem)] bg-white border border-hairline rounded-xl shadow-elevated overflow-hidden">
          <div className="px-4 py-3 bg-sand border-b border-hairline flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-clinical-700">
                Client Demo Switcher
              </div>
              <div className="text-xs text-ink-subtle mt-0.5">
                4 curated hospital design directions
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-ink-subtle hover:text-ink hover:bg-white transition-colors"
              aria-label="Close design switcher"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-2.5 space-y-1.5">
            {DESIGN_THEMES.map((theme) => {
              const isSelected = theme.id === activeTheme;
              return (
                <div
                  key={theme.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectTheme(theme.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectTheme(theme.id);
                    }
                  }}
                  className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                    isSelected
                      ? 'bg-clinical-50 border-clinical-700'
                      : 'bg-white border-hairline hover:bg-porcelain'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-ink">
                        {theme.name}
                      </span>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-clinical-700 shrink-0" />
                      )}
                    </div>
                    <div className="text-[11px] text-ink-muted mt-0.5">
                      {theme.subtitle}
                    </div>
                    <div className="text-[10px] text-ink-subtle mt-1">
                      {theme.fonts}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="flex items-center -space-x-1">
                      {theme.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-4 h-4 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleCopy(e, theme.id, theme.name)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-subtle hover:text-clinical-700 transition-colors"
                      title={`Copy direct link to ${theme.name}`}
                    >
                      <Link2 className="w-3 h-3" />
                      <span>Copy link</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-hairline shadow-elevated hover:border-clinical-700 transition-all text-xs font-semibold text-ink"
          aria-label="Switch demo design theme"
        >
          <Palette className="w-4 h-4 text-clinical-700" />
          <span>Design: {current.name}</span>
          <span className="flex items-center -space-x-1 ml-0.5">
            {current.swatches.slice(0, 2).map((hex) => (
              <span
                key={hex}
                className="w-3.5 h-3.5 rounded-full border border-black/15"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
        </button>
      )}
    </div>
  );
}
