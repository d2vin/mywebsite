import Image from 'next/image';
import { DOWNTOWN_YOGURT_URL } from '../lib/links';

// The first photo leads the grid at double size.
const photos = [
  { src: '/work/downtown-yogurt/hoodie.webp', alt: 'A white Downtown Yogurt hoodie, the logo in pink bubble letters over Japanese katakana, against a city skyline at night.' },
  { src: '/work/downtown-yogurt/hoodie-worn.webp', alt: 'A person wearing the white Downtown Yogurt hoodie with the hood up over a white cap, on a city street at dusk.' },
  { src: '/work/downtown-yogurt/tee.webp', alt: 'A hot pink Downtown Yogurt T-shirt with the logo in white bubble letters.' },
  { src: '/work/downtown-yogurt/pop-up.jpg', alt: 'Devin and friends at the Downtown Yogurt pop-up: four people under a pink canopy, behind a table stacked with folded pink Downtown Yogurt T-shirts, with more hanging on racks.' },
];

const DowntownYogurt = () => (
  <section className="feature-section feature-section--pink" id="downtown-yogurt" aria-labelledby="downtown-yogurt-heading">
    <div className="feature-heading">
      <div>
        <p className="feature-kicker">Off-screen</p>
        <h2 id="downtown-yogurt-heading">Downtown Yogurt,<br />logo to <em>pop-up.</em></h2>
      </div>
      <p className="feature-intro">
        I managed a pop-up and designed merchandise, logos and marketing materials for <a href={DOWNTOWN_YOGURT_URL} target="_blank" rel="noreferrer">Downtown Yogurt</a>, a frozen yogurt franchise with locations in Jersey City, Tribeca and the Oculus.
      </p>
    </div>

    <div className="popup-grid">
      {photos.map(({ src, alt }, index) => (
        <figure key={src} className={`popup-photo${index === 0 ? ' popup-photo--lead' : ''}`}>
          <Image
            src={src}
            alt={alt}
            layout="fill"
            objectFit="cover"
            sizes={index === 0 ? '(max-width: 760px) 100vw, 540px' : '(max-width: 760px) 50vw, 270px'}
          />
        </figure>
      ))}
      <div className="popup-note">
        <div>
          <span className="popup-note-label">My role</span>
          <ul className="popup-note-roles">
            <li>Pop-up manager</li>
            <li>Merch &amp; logos</li>
            <li>Marketing</li>
          </ul>
        </div>
        <div className="popup-note-shops">
          <span className="popup-note-label">The shops</span>
          <ul>
            <li>Jersey City</li>
            <li>Tribeca</li>
            <li>The Oculus</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default DowntownYogurt;
