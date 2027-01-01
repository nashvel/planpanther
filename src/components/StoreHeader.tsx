import { useEffect, useState } from 'react';
import {
  BookmarkIcon,
  CloseIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from './Icons';
import { BrandLogo } from './BrandLogo';
import { ProjectSearchModal } from './ProjectSearchModal';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useBookmarks } from '../context/BookmarksContext';
import { BRAND } from '../config/brand';

interface StoreHeaderProps {
  currentPath: string;
  isDetailView: boolean;
  shortcutActive?: boolean;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
  onNavigate: (path: string) => void;
  onCloseDetail?: () => void;
}

export function StoreHeader({
  currentPath,
  isDetailView,
  shortcutActive = true,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  onCloseDetail,
}: StoreHeaderProps) {
  const { lang, setLang } = useLanguage();
  const { resolved: theme, setPreference: setThemePreference } = useTheme();
  const { bookmarkedIds } = useBookmarks();
  const isEs = lang === 'es';
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  useEffect(() => {
    if (!shortcutActive) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (event.key === '/' && !isTyping && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setSearchModalOpen(true);
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shortcutActive]);

  const isStoreRoute =
    currentPath === '/store' ||
    currentPath.startsWith('/store/') ||
    currentPath === '/projects' ||
    currentPath.startsWith('/projects/');

  return (
    <>
      <header className="sticky top-0 z-[70] w-full shrink-0 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="flex h-14 w-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-7">
          {/* Left: Brand Logo + Compact Mode Switcher */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label={`${BRAND.name} Home`}
              className="shrink-0"
            >
              <BrandLogo variant="light" size="nav" />
            </a>

            {!isDetailView && (
              <div
                className="hidden md:inline-flex items-center rounded-full border border-border/80 bg-muted/65 p-0.5"
                role="navigation"
                aria-label={isEs ? 'Secciones de tienda' : 'Store sections'}
              >
                <button
                  type="button"
                  onClick={() => onNavigate('/store')}
                  className={`inline-flex h-8 items-center rounded-full px-3 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    isStoreRoute
                      ? 'bg-card text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isEs ? 'Tienda CA' : 'Bid Store'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/store?tab=services')}
                  className="inline-flex h-8 items-center rounded-full px-3 text-[12.5px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  {isEs ? 'Servicios' : 'Custom Services'}
                </button>
              </div>
            )}
          </div>

          {/* Center: Trigger Pill that Enlarges into Command Search Modal */}
          <div className="relative flex-1 min-w-0 max-w-[460px] mx-auto">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={searchModalOpen}
              className="flex h-9 w-full items-center gap-2.5 rounded-full border border-border/80 bg-muted/55 pl-3.5 pr-2.5 text-left text-[13px] transition-all duration-200 hover:border-foreground/25 hover:bg-muted/85 cursor-pointer"
            >
              <SearchIcon
                className="size-4 text-muted-foreground shrink-0"
                aria-hidden="true"
              />
              <span
                className={`min-w-0 flex-1 truncate ${
                  searchValue ? 'font-medium text-foreground' : 'text-muted-foreground'
                }`}
              >
                {searchValue ||
                  (isEs
                    ? 'Buscar proyecto, ciudad, alcance o #código...'
                    : 'Search projects, city, scope, or #code...')}
              </span>
              {!searchValue && (
                <kbd
                  aria-hidden="true"
                  className="hidden sm:inline-flex size-5 items-center justify-center rounded border border-border bg-card font-mono text-[11px] text-muted-foreground shrink-0"
                >
                  /
                </kbd>
              )}
            </button>

            {searchValue && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onSearchSubmit('');
                }}
                aria-label={isEs ? 'Limpiar búsqueda' : 'Clear search'}
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex size-6 items-center justify-center rounded-full text-muted-foreground hover:bg-card hover:text-foreground transition-colors cursor-pointer"
              >
                <CloseIcon className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Right: Utilities + Split Upgrade/Pricing Pill + Sign In or Close Detail */}
          <div className="flex items-center gap-2 shrink-0">
            {!isDetailView && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('/store?tab=saved')}
                  aria-label={
                    isEs
                      ? `Obras guardadas (${bookmarkedIds.length})`
                      : `Bookmarked bids (${bookmarkedIds.length})`
                  }
                  title={
                    isEs
                      ? `Obras guardadas (${bookmarkedIds.length})`
                      : `Bookmarked bids (${bookmarkedIds.length})`
                  }
                  className={`relative inline-flex h-9 items-center justify-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-colors cursor-pointer ${
                    bookmarkedIds.length > 0
                      ? 'border-primary/40 bg-primary/10 text-primary hover:bg-primary/15'
                      : 'border-border bg-card text-foreground/80 hover:border-foreground/25 hover:text-foreground'
                  }`}
                >
                  <BookmarkIcon
                    filled={bookmarkedIds.length > 0}
                    className="size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="hidden xl:inline">{isEs ? 'Guardados' : 'Saved'}</span>
                  {bookmarkedIds.length > 0 && (
                    <span className="inline-flex min-w-4 h-4 items-center justify-center rounded-full bg-primary px-1 font-mono text-[10px] font-bold text-primary-foreground tabular-nums">
                      {bookmarkedIds.length}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                  aria-label={isEs ? 'Cambiar a inglés' : 'Switch to Spanish'}
                  className="hidden sm:inline-flex h-9 items-center justify-center rounded-full border border-border bg-card px-2.5 font-mono text-[11.5px] font-semibold text-foreground hover:border-foreground/25 transition-colors cursor-pointer"
                >
                  {lang.toUpperCase()}
                </button>

                <button
                  type="button"
                  onClick={() => setThemePreference(theme === 'dark' ? 'light' : 'dark')}
                  aria-label={
                    theme === 'dark'
                      ? isEs
                        ? 'Cambiar a modo claro'
                        : 'Switch to light mode'
                      : isEs
                        ? 'Cambiar a modo oscuro'
                        : 'Switch to dark mode'
                  }
                  className="hidden sm:inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-foreground/25 transition-colors cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <SunIcon className="size-4" aria-hidden="true" />
                  ) : (
                    <MoonIcon className="size-4" aria-hidden="true" />
                  )}
                </button>
              </>
            )}

            {/* Split Brand-Blue Plans Pill */}
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="hidden sm:inline-flex h-9 items-center rounded-full bg-primary p-0.5 pl-3.5 text-[12.5px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
            >
              <span className="pr-2">{isEs ? 'Planes' : 'Plans'}</span>
              <span className="inline-flex h-8 items-center rounded-full bg-card px-2.5 text-[11.5px] font-semibold text-primary">
                {isEs ? '1 crédito' : '1 credit'}
              </span>
            </button>

            {isDetailView ? (
              <button
                key="close-detail"
                type="button"
                onClick={() => (onCloseDetail ? onCloseDetail() : onNavigate('/store'))}
                aria-label={isEs ? 'Volver a la tienda' : 'Close project detail'}
                className="header-action-pop inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-foreground/35 hover:bg-muted transition-colors cursor-pointer"
              >
                <CloseIcon className="size-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                key="signin-store"
                type="button"
                onClick={() => onNavigate('/signin')}
                className="header-action-pop inline-flex h-9 items-center justify-center rounded-full border border-border bg-card px-3.5 text-[12.5px] font-semibold text-foreground hover:border-foreground/25 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isEs ? 'Iniciar sesión' : 'Sign in'}
              </button>
            )}
          </div>
        </div>
      </header>

      <ProjectSearchModal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={onNavigate}
        initialQuery={searchValue}
        onQuerySync={onSearchChange}
      />
    </>
  );
}
