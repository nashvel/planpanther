import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckIcon, ChevronDownIcon, MapPinIcon, SearchIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

interface ProjectSearchBarProps {
  initialQuery?: string;
  initialLocation?: string;
  onSearch: (query: string, location: string) => void;
  submitLabel?: string;
  stacked?: boolean;
}

export function ProjectSearchBar({
  initialQuery = '',
  initialLocation = '',
  onSearch,
  submitLabel,
  stacked = false,
}: ProjectSearchBarProps) {
  const { data } = useLanguage();
  const { searchBar } = data.hero;
  const hubs = data.serviceAreaSection.hubs;
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setLocation(initialLocation);
  }, [initialLocation]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [dropdownOpen]);

  const locationOptions = [
    { value: '', label: searchBar.locationAllLabel },
    { value: 'NorCal', label: 'NorCal (Region)' },
    { value: 'Central Valley', label: 'Central Valley (Region)' },
    { value: 'SoCal', label: 'SoCal (Region)' },
    ...hubs.map((hub) => ({ value: hub.name, label: `${hub.name}, CA` })),
  ];

  const activeLocationLabel =
    locationOptions.find((opt) => opt.value === location)?.label ??
    searchBar.locationAllLabel;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDropdownOpen(false);
    onSearch(query.trim(), location);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search commercial flooring projects"
      className={`w-full max-w-2xl bg-card border border-border rounded-lg p-1.5 shadow-sheet flex items-stretch gap-1.5 ${
        stacked ? 'flex-col' : 'flex-col sm:flex-row sm:items-center'
      }`}
    >
      {/* Keyword Input */}
      <label className="flex-1 min-w-0 flex items-center gap-2.5 px-3.5 h-12 rounded-md border border-border bg-background/60 focus-within:border-primary focus-within:bg-card transition-colors">
        <SearchIcon className="size-4 text-primary shrink-0" aria-hidden="true" />
        <span className="sr-only">Search project, scope, or finish</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchBar.keywordPlaceholder}
          className="w-full bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
      </label>

      {/* Location Dropdown */}
      <div ref={dropdownRef} className={`relative shrink-0 ${stacked ? 'w-full' : 'sm:w-52'}`}>
        <button
          type="button"
          onClick={() => setDropdownOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={dropdownOpen}
          className="w-full h-12 px-3.5 rounded-md border border-border bg-background/60 hover:border-primary focus-visible:border-primary flex items-center justify-between gap-2 text-[15px] text-foreground transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 min-w-0">
            <MapPinIcon className="size-4 text-primary shrink-0" aria-hidden="true" />
            <span className="truncate">{activeLocationLabel}</span>
          </span>
          <ChevronDownIcon
            className={`size-4 text-muted-foreground shrink-0 transition-transform duration-150 ${
              dropdownOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {dropdownOpen && (
          <ul
            role="listbox"
            aria-label="Filter by location"
            className="liquid-glass-card glass-scroll absolute left-0 right-0 sm:min-w-[230px] top-[calc(100%+8px)] z-50 rounded-[18px] p-1.5 max-h-64 overflow-y-auto overflow-x-hidden"
          >
            {locationOptions.map((opt) => {
              const selected = opt.value === location;
              return (
                <li key={opt.label} role="option" aria-selected={selected} className="relative z-10">
                  <button
                    type="button"
                    onClick={() => {
                      setLocation(opt.value);
                      setDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-[10px] text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-primary/14 text-primary font-semibold'
                        : 'text-foreground/90 font-medium hover:bg-white/65 hover:text-foreground'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {selected && (
                      <CheckIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Search Now Button */}
      <button
        type="submit"
        className="h-12 px-5 rounded-md bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap cursor-pointer"
      >
        <SearchIcon className="size-4" aria-hidden="true" />
        <span>{submitLabel ?? searchBar.submitLabel}</span>
      </button>
    </form>
  );
}
