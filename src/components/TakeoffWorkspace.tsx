import { useLanguage } from '../context/LanguageContext';

export function TakeoffWorkspace() {
  const { lang, data } = useLanguage();
  const { takeoffSheet } = data;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <figure className="relative mx-auto w-full overflow-hidden">
        <img
          src="/assets/takeoff/macbook-takeoff.jpg?v=2"
          alt={
            lang === 'es'
              ? 'MacBook Pro mostrando el plano de cuantificación de pisos de oficina de PlanPanther con 6 zonas de acabados codificadas por color y un total de 42,560 pies cuadrados'
              : `MacBook Pro displaying ${takeoffSheet.title} with 6 color-coded commercial flooring zones and 42,560 sq ft breakdown`
          }
          width={1408}
          height={768}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block mx-auto select-none"
        />
      </figure>
    </div>
  );
}
