import type { CSSProperties } from 'react';
import { useHref, useSite } from '../site/context';
import { flag, image, list, text } from '../site/model';
import { paintName } from '../site/palette';
import { PHOTOS } from '../site/photos.generated';
import { MediaPicture } from './Picture';

/** "Colour, set down *precisely.*" → the asterisked words in the italic accent. */
export function Headline({ text: value }: { text: string }) {
  const parts = value.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/**
 * Where the schedule's markers sit on the BUNDLED photograph (percent of the
 * 16:9 frame, and of the 4:3 crop phones see). Owners' own photos get no
 * markers: nobody can know where their walls are.
 */
const MARKERS: Array<{ x: number; y: number; xs: number; ys: number }> = [
  // Measured on the bundled photograph (Curtis Adams, Pexels 16641362): the 16:9 frame is its top
  // 4000 × 2250 px; the phones' 4:3 crop starts 500 px in (xs = (x − 12.5) / 0.75).
  { x: 22, y: 35.5, xs: 12.7, ys: 35.5 }, // walls — sage
  { x: 31, y: 71, xs: 24.7, ys: 71 }, // wall panelling — chalk (the back wall, between the windows)
  { x: 41, y: 10, xs: 38, ys: 10 }, // ceiling & cornice — linen
  { x: 79.6, y: 59, xs: 89.5, ys: 59 }, // door casings — chalk
];

interface Row extends Record<string, unknown> {
  surface?: string;
  colour?: string;
  finish?: string;
}

function BundledHero() {
  const { env } = useSite();
  const wide = PHOTOS['hero-room'];
  const crop = PHOTOS['hero-room-43'];
  const set = (id: string, widths: readonly number[], ext: string) => widths.map((w) => `${env.base}photos/${id}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture className="hero-picture">
      <source media="(max-width: 47.99em)" type="image/avif" srcSet={set('hero-room-43', crop.widths, 'avif')} sizes="100vw" />
      <source media="(max-width: 47.99em)" type="image/webp" srcSet={set('hero-room-43', crop.widths, 'webp')} sizes="100vw" />
      <source type="image/avif" srcSet={set('hero-room', wide.widths, 'avif')} sizes="(min-width: 80em) 760px, 58vw" />
      <source type="image/webp" srcSet={set('hero-room', wide.widths, 'webp')} sizes="(min-width: 80em) 760px, 58vw" />
      <img src={`${env.base}photos/hero-room-1024.webp`} alt={wide.alt} width={wide.width} height={wide.height} fetchPriority="high" decoding="async" />
    </picture>
  );
}

export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const rows = list<Row>(v, 'schedule.rows').filter((r) => (r.surface ?? '').trim());
  const showSchedule = flag(v, 'schedule.show') && rows.length > 0;
  const markers = showSchedule && !own;
  const secondaryLabel = text(v, 'home.secondaryLabel');
  // A link to the portfolio waits until there is a project to show.
  const secondaryLink = text(v, 'home.secondaryLink').startsWith('/projects') && !data.projects.length ? '' : text(v, 'home.secondaryLink');
  const intro = text(v, 'home.intro');
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        {text(v, 'home.eyebrow') ? <p className="eyebrow">{text(v, 'home.eyebrow')}</p> : null}
        <h1 id="hero-title" className="display hero-title">
          <Headline text={text(v, 'home.headline') || data.business.name} />
        </h1>
        {intro ? <p className="hero-intro">{intro}</p> : null}
        <div className="hero-actions">
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(v, 'home.primaryCta') || 'Request a quote'}
          </a>
          {secondaryLabel && secondaryLink ? (
            <a className="link-arrow" href={secondaryLink.startsWith('/') ? href(secondaryLink) : secondaryLink}>
              {secondaryLabel}
            </a>
          ) : null}
        </div>
      </div>
      <figure className={`hero-figure${showSchedule ? ' hero-figure--schedule' : ''}`}>
        <div className="hero-photo">
          {own ? <MediaPicture image={own} sizes="(min-width: 80em) 760px, (min-width: 48em) 58vw, 100vw" priority className="hero-picture" /> : <BundledHero />}
          {markers
            ? rows.slice(0, MARKERS.length).map((_, i) => {
                const m = MARKERS[i]!;
                return (
                  <span key={i} className="hero-marker" data-marker={i + 1} aria-hidden="true" style={{ '--x': `${m.x}%`, '--y': `${m.y}%`, '--xs': `${m.xs}%`, '--ys': `${m.ys}%` } as CSSProperties}>
                    {i + 1}
                  </span>
                );
              })
            : null}
        </div>
        {showSchedule ? (
          <table className="schedule">
            <caption>{text(v, 'schedule.title') || 'Finish schedule'}</caption>
            <thead className="visually-hidden">
              <tr>
                {markers ? <th scope="col">Marker</th> : null}
                <th scope="col">Surface</th>
                <th scope="col">Colour and finish</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const colour = typeof r.colour === 'string' ? r.colour : '#f5f2eb';
                const name = paintName(colour);
                const detail = [name, (r.finish ?? '').trim()].filter(Boolean).join(' · ');
                return (
                  <tr key={i} data-row={i + 1}>
                    {markers ? <td className="schedule-no">{i < MARKERS.length ? i + 1 : ''}</td> : null}
                    <th scope="row">{r.surface}</th>
                    <td className="schedule-detail">
                      <span>{detail}</span>
                      <span className="schedule-chip" style={{ background: colour }} aria-hidden="true" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : null}
        {!own ? <figcaption className="hero-caption">Demonstration photograph</figcaption> : null}
      </figure>
    </section>
  );
}
