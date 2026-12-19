import { useEffect, useMemo, useRef, useState } from 'react';
import { Building2, ChevronDown, Type } from 'lucide-react';
import { PASS_TEMPLATE_CONFIG } from '../config/passTemplate';
import {
  NORTH_ZONE_UNIVERSITIES,
  UNIVERSITY_FONT_PRESETS,
  resolveUniversityFontPreset,
  type UniversityFontPresetId,
} from '../data/universities';

export type UniversityFontMode = 'auto' | UniversityFontPresetId;

interface UniversitySelectProps {
  value: string;
  fontMode: UniversityFontMode;
  error?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onFontModeChange: (mode: UniversityFontMode) => void;
}

const FONT_MODE_OPTIONS: Array<{ id: UniversityFontMode; label: string }> = [
  { id: 'auto', label: 'Auto' },
  { id: 'heritage-serif', label: 'Serif' },
  { id: 'condensed-modern', label: 'Condensed' },
  { id: 'clean-sans', label: 'Modern' },
];

export function UniversitySelect({
  value,
  fontMode,
  error,
  disabled = false,
  onChange,
  onFontModeChange,
}: UniversitySelectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const maxLength = PASS_TEMPLATE_CONFIG.validation.maxUniversityLength;

  const filteredUniversities = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return NORTH_ZONE_UNIVERSITIES.slice(0, 25);
    return NORTH_ZONE_UNIVERSITIES.filter(
      (uni) =>
        uni.name.toLowerCase().includes(q) || uni.city.toLowerCase().includes(q)
    ).slice(0, 20);
  }, [value]);

  const activePreset =
    fontMode === 'auto'
      ? resolveUniversityFontPreset(value)
      : UNIVERSITY_FONT_PRESETS[fontMode];

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelect = (uniName: string) => {
    onChange(uniName);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label
          htmlFor="yuvaan-university"
          className="font-sans text-sm font-semibold text-yuvaan-ivory"
        >
          University <span className="text-yuvaan-orange">*</span>
        </label>
        <span className="text-[11px] text-[#c9a9b3]">
          {value.length}/{maxLength}
        </span>
      </div>

      {/* Searchable Combobox Input */}
      <div className="relative">
        <Building2
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b995a0]"
          aria-hidden="true"
        />
        <input
          id="yuvaan-university"
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls="university-listbox"
          aria-autocomplete="list"
          aria-invalid={Boolean(error)}
          autoComplete="organization"
          maxLength={maxLength}
          value={value}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setIsOpen(true);
              setActiveIndex((prev) =>
                prev < filteredUniversities.length - 1 ? prev + 1 : 0
              );
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActiveIndex((prev) =>
                prev > 0 ? prev - 1 : filteredUniversities.length - 1
              );
            } else if (e.key === 'Enter' && isOpen && activeIndex >= 0) {
              e.preventDefault();
              const chosen = filteredUniversities[activeIndex];
              if (chosen) handleSelect(chosen.name);
            } else if (e.key === 'Escape') {
              setIsOpen(false);
              setActiveIndex(-1);
            }
          }}
          placeholder="Select or type your university name"
          disabled={disabled}
          className={`w-full rounded-xl border bg-yuvaan-well/90 py-3 pl-10 pr-10 font-sans text-sm text-yuvaan-ivory placeholder:text-[#a88692] transition-colors focus:border-yuvaan-orange focus:ring-2 focus:ring-yuvaan-orange/25 focus:outline-none disabled:opacity-60 ${
            error
              ? 'border-rose-400/80 bg-rose-950/35'
              : 'border-[#7c294b]/65'
          }`}
        />
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          aria-label="Toggle university suggestions"
          onClick={() => setIsOpen((prev) => !prev)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-[#c29ea9] transition-colors hover:text-yuvaan-gold disabled:opacity-50"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Suggestions Dropdown */}
        {isOpen && !disabled && (
          <ul
            id="university-listbox"
            role="listbox"
            className="absolute z-30 mt-1.5 max-h-64 w-full overflow-y-auto rounded-xl border border-[#8d3358]/70 bg-[#230410] p-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)]"
          >
            <li
              aria-hidden="true"
              className="px-3 pb-1.5 pt-1 font-sans text-[10px] font-medium tracking-wide text-[#b995a0] uppercase"
            >
              {NORTH_ZONE_UNIVERSITIES.length} North India Universities · Type to search or enter any name
            </li>
            {filteredUniversities.length > 0 ? (
              filteredUniversities.map((uni, idx) => {
                const preset = UNIVERSITY_FONT_PRESETS[uni.fontPreset];
                const isSelected = uni.name.toLowerCase() === value.trim().toLowerCase();
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={uni.name}
                    role="option"
                    aria-selected={isSelected}
                    onMouseDown={(e) => {
                      // Use onMouseDown so selection fires before input blur
                      e.preventDefault();
                      handleSelect(uni.name);
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors ${
                      isActive || isSelected
                        ? 'bg-[#460a22] text-yuvaan-ivory'
                        : 'text-[#ecd7df] hover:bg-[#37071a]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-sans text-xs font-medium text-yuvaan-ivory sm:text-[13px]">
                        {uni.name}
                      </p>
                      <p className="truncate font-sans text-[11px] text-[#bc9aa5]">
                        {uni.city}
                      </p>
                    </div>
                    <span
                      style={{
                        fontFamily: preset.fontFamily,
                        fontWeight: preset.fontWeight,
                      }}
                      className="shrink-0 rounded bg-[#18020a] px-2 py-0.5 text-[10px] text-yuvaan-gold/90 ring-1 ring-[#7c294b]/50"
                    >
                      {preset.shortLabel}
                    </span>
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-2.5 text-xs text-[#d6b8c2]">
                Using custom university:{' '}
                <strong className="font-semibold text-yuvaan-ivory">
                  &ldquo;{value.trim()}&rdquo;
                </strong>{' '}
                — matched with{' '}
                <span className="font-semibold text-yuvaan-gold">
                  {activePreset.label}
                </span>
                .
              </li>
            )}
          </ul>
        )}
      </div>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-rose-300" role="alert">
          {error}
        </p>
      )}

      {/* Subtle Matched Font Indicator + Optional Style Switcher */}
      <div className="mt-2.5 flex flex-col gap-2 rounded-lg border border-[#6e2443]/45 bg-[#1b030c]/75 px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-[#d7bcc5]">
          <Type className="h-3.5 w-3.5 shrink-0 text-yuvaan-gold" />
          <span className="truncate">
            Font:{' '}
            <strong
              style={{
                fontFamily: activePreset.fontFamily,
                fontWeight: activePreset.fontWeight,
              }}
              className="text-yuvaan-ivory"
            >
              {activePreset.label}
            </strong>
            <span className="text-[#b4929e]"> ({activePreset.shortLabel})</span>
          </span>
        </div>

        <div
          role="group"
          aria-label="University name font style"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FONT_MODE_OPTIONS.map((option) => {
            const active = fontMode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                disabled={disabled}
                onClick={() => onFontModeChange(option.id)}
                className={`cursor-pointer rounded-md px-2 py-0.5 font-sans text-[10px] font-semibold transition-colors disabled:opacity-50 ${
                  active
                    ? 'bg-yuvaan-orange/20 text-yuvaan-gold ring-1 ring-yuvaan-orange/45'
                    : 'text-[#bfa0aa] hover:bg-[#36081a] hover:text-yuvaan-ivory'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
