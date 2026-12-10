import { useEffect, useRef, useState } from 'react';
import { Canvas } from '../components/Canvas';
import { Art } from '../components/Art';
import { Layer } from '../components/Layer';
import { Text } from '../components/Text';
import { img } from '../assets';
import { links } from '../links';
import { cx, type Box, type VarStyle } from '../components/layout';
import './Projects.css';

/**
 * Figma frame "Projects" (15:166, 1996 × 6603 at x=2) plus the loose layers
 * that sit on the Home frame below it. The canvas starts at the end of the
 * About frame, so it also includes the 88px gap above Projects.
 *
 * The arcade PNGs have transparent windows: artworks are layered *under*
 * them and show through the arches. Two of the "artworks" are live pages
 * (the City Club pool and the tango notation), so those windows move.
 *
 * The arcade has four bays, one per project, in the Project Page's order.
 * Each bay is one link: its art brightens on hover, and the scroll guide on
 * the right marks the bay in view.
 */
const TOP = 88; // About ends at y=2727, Projects starts at y=2815.
const FRAME_H = 6303; // the Figma frame was 6603; the empty band at the bottom is 300 shorter.

type Bay = { n: string; title: string; href: string; band: Box };

const BAYS: Bay[] = [
  { n: '01', title: 'pauses and discoveries', href: links.cityClub, band: [0, 194, 2001, 1437] },
  { n: '02', title: 'tango', href: links.tango, band: [0, 1631, 2001, 1100] },
  { n: '03', title: 'ATLAS', href: links.atlas, band: [0, 2731, 2001, 1444] },
  { n: '04', title: 'graduation exhibition', href: links.exhibition, band: [0, 4175, 2001, 1489] },
];

/** A live page seen through the arcade: laid out `frame` px wide and scaled
 *  to the box, its top `offset` px cut off. It never takes the pointer; the bay's link does. */
function LiveWindow({ src, title, box, frame, offset = 0, className }: { src: string; title: string; box: Box; frame: number; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => el.style.setProperty('--s', String(e.contentRect.width / frame)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [frame]);
  return (
    <Layer box={box} clip className={cx('live-window', className)} style={{ '--frame': `${frame}px`, '--off': `${offset}px` } as VarStyle} aria-hidden>
      <div ref={ref} className="live-window__fit">
        <iframe src={src} title={title} tabIndex={-1} loading="lazy" scrolling="no" />
      </div>
    </Layer>
  );
}

/** Four small arches at the right edge: where you are in the arcade. */
function ScrollGuide() {
  const [active, setActive] = useState(-1);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const section = document.getElementById('projects');
    const bays = BAYS.map((_, i) => document.getElementById(`bay-${i + 1}`)).filter(Boolean) as HTMLElement[];
    if (!section || !bays.length) return;
    const inSection = new IntersectionObserver(([e]) => setShown(e.isIntersecting), { rootMargin: '-30% 0px -30% 0px' });
    inSection.observe(section);
    const inBay = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(bays.indexOf(e.target as HTMLElement))),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    bays.forEach((b) => inBay.observe(b));
    return () => {
      inSection.disconnect();
      inBay.disconnect();
    };
  }, []);
  return (
    <nav className={cx('arcade-guide', shown && 'arcade-guide--shown')} aria-label="Selected projects">
      {BAYS.map((b, i) => (
        <a key={b.n} href={`#bay-${i + 1}`} className="arcade-guide__item" aria-current={i === active ? 'true' : undefined}>
          <span className="arcade-guide__label">
            {b.n} {b.title}
          </span>
          <span className="arcade-guide__arch" aria-hidden />
        </a>
      ))}
    </nav>
  );
}

export default function Projects() {
  return (
    <>
      <Canvas size={[2005, TOP + FRAME_H + 2]} id="projects" aria-labelledby="projects-title" className="projects">
        <Layer box={[2, TOP, 1996, FRAME_H]} clip className="projects__frame">
          {/* 01: the Loggia's window onto the pool, glimpsed at the foot of the first bay */}
          <Layer box={[1362, 1295, 575, 402]} clip className="art bay-art-1" aria-hidden>
            <img className="art__img art__img--cover" src="/projects/city-club/img/loggia-pool.jpg" alt="" loading="lazy" decoding="async" />
          </Layer>
          <Art
            {...img.projectsTexture}
            alt=""
            box={[2, 5664, 1994, 941]}
            rotate={{ deg: -90, inner: [941, 1994] }}
            className="projects__texture"
          />
          <Art {...img.stainedGlassA} alt="" box={[490, 3842, 243, 332]} fit="fill" />
          <Art
            {...img.vespers}
            alt="Vesper, painting detail: a hand with red nails resting at red lips."
            box={[1315, 4191, 666, 1488]}
            crop={[-27.06, -0.01, 169.07, 100.9]}
            className="bay-art-4"
          />
          <Art
            {...img.matinsInstallation}
            alt="Matin, installation view: a painting reflected in an ornate gold mirror beside a candle."
            box={[15, 4174, 683, 1505]}
            fit="fill"
            className="bay-art-4"
          />
          {/* 03: ATLAS, the painting, in the third bay */}
          <Art
            {...img.ua862}
            alt="ATLAS: painted moonlit lotus pond with a moon face."
            box={[-32, 2745, 755, 755]}
            crop={[0, -50.8, 100, 150.8]}
            className="bay-art-3"
          />
          <Art {...img.stainedGlassB} alt="" box={[480, 1718, 263, 327]} fit="fill" />
          {/* 02: the tango notation, live, in the second bay */}
          <LiveWindow
            src={`${links.tango}?preview&dark`}
            title="if tango was an architecture, you and i (live preview)"
            box={[1005, 1697, 928, 696]}
            frame={1100}
            offset={150}
            className="bay-art-2"
          />
          <Art {...img.stainedGlassA} alt="" box={[1528, 290, 243, 332]} fit="fill" />
          <Art {...img.stainedGlassC} alt="" box={[987, 960, 274, 332]} fit="fill" />
          {/* 01: the City Club pool, live, behind the first bay's arches */}
          <LiveWindow
            src={`${links.cityClub}?preview=arch`}
            title="pauses and discoveries (live preview)"
            box={[36, 262, 687, 1051]}
            frame={600}
            className="bay-art-1"
          />
          <Art {...img.arcades} alt="" box={[0, 194, 2001, 1503]} crop={[0.02, 1.75, 100, 100.01]} />
          <Art {...img.arcades} alt="" box={[2, 1631, 2001, 1503]} crop={[0.02, 1.75, 100, 100.01]} />
          <Art {...img.whiteLotus} alt="" box={[1706, 0, 227, 214]} />
          <Art {...img.arcades} alt="" box={[-2, 3067, 2001, 1108]} crop={[0.02, 2.37, 100, 135.67]} />
          <Art {...img.threeArches} alt="" box={[2, 4175, 2005, 1504]} />

          {/* Each bay is one link (the titles below are the keyboard and screen-reader links). */}
          {BAYS.map((b, i) => (
            <Layer key={b.n} as="a" id={`bay-${i + 1}`} href={b.href} box={b.band} className={`bay-hit bay-${i + 1}`} tabIndex={-1} aria-hidden />
          ))}

          {/* "selected" in Season Mix, "projects" in Kapakana dropped below. */}
          <Text as="h2" id="projects-title" box={[64, 10, 704]} variant="title" color="lotus" nowrap className="mixed-title">
            selected{' '}
            <span className="mixed-title__script mixed-title__drop" style={{ '--ks': 168, '--sx': -19, '--sy': 46 } as VarStyle}>
              projects
            </span>
          </Text>
          <Text as="a" href={links.projects} box={[1100, 110, 560]} mobile={[900, 120, 760]} anchor="right" variant="note" color="moonshine" nowrap className="projects__all">
            all projects →
          </Text>

          {/* Each bay's label is centred in one large arch opening of its arcade
              (measured from the arcade image), clear of the wall and the art:
              number, title, medium | year, one line, and the way in. */}

          {/* 01: pauses and discoveries, centred in the large arch at x 1380–1960 */}
          <Text box={[1370, 690, 600]} mobile={[700, 625, 1200]} anchor="center" variant="note" color="frost" nowrap className="bay-1">
            01
          </Text>
          <Text as="h3" box={[1370, 720, 600]} mobile={[700, 665, 1200]} anchor="center" variant="heading" color="ice" nowrap className="bay-1">
            <a href={links.cityClub}>pauses and discoveries</a>
          </Text>
          <Text box={[1370, 782, 600]} mobile={[700, 770, 1200]} anchor="center" variant="note" color="frost" nowrap className="bay-1">
            interactive essay | 2026
          </Text>
          <Text box={[1430, 814, 480]} anchor="center" variant="body" color="white" className="bay-desc bay-1">
            how julia morgan sequences seeing and entering at the berkeley city club.
          </Text>
          <Text as="a" href={links.cityClub} box={[1370, 892, 600]} mobile={[700, 835, 1200]} anchor="center" variant="mono" color="moonshine" nowrap className="bay-open bay-1">
            → read, walk, explore
          </Text>

          {/* 02: tango, centred in the large arch at x 25–605 */}
          <Text box={[15, 2127, 600]} mobile={[160, 2062, 1200]} anchor="center" variant="note" color="frost" nowrap className="bay-2">
            02
          </Text>
          <Text as="h3" box={[15, 2157, 600]} mobile={[160, 2102, 1200]} anchor="center" variant="heading" color="lotus" nowrap className="bay-2">
            <a href={links.tango}>tango</a>
          </Text>
          <Text box={[15, 2219, 600]} mobile={[160, 2207, 1200]} anchor="center" variant="note" color="frost" nowrap className="bay-2">
            motion visualization &amp; club rebrand | 2025–26
          </Text>
          <Text box={[75, 2251, 480]} anchor="center" variant="body" color="white" className="bay-desc bay-2">
            tango dancers’ movement, notated like an architect’s plan and elevation.
          </Text>
          <Text as="a" href={links.tango} box={[15, 2329, 600]} mobile={[160, 2272, 1200]} anchor="center" variant="mono" color="moonshine" nowrap className="bay-open bay-2">
            → open the notation
          </Text>

          {/* 03: ATLAS, centred in the large arch at x 1366–1946 */}
          <Text box={[1356, 2843, 600]} mobile={[700, 2800, 1200]} anchor="center" variant="note" color="frost" nowrap className="bay-3">
            03
          </Text>
          <Text as="h3" box={[1356, 2873, 600]} mobile={[700, 2840, 1200]} anchor="center" variant="heading" color="ice" nowrap className="bay-3">
            <a href={links.atlas}>ATLAS</a>
          </Text>
          <Text box={[1356, 2935, 600]} mobile={[700, 2945, 1200]} anchor="center" variant="note" color="frost" nowrap className="bay-3">
            painting &amp; digital installation | 2026
          </Text>
          <Text box={[1416, 2967, 480]} anchor="center" variant="body" color="white" className="bay-desc bay-3">
            a moonlit lotus pond, painted, then built into a digital installation.
          </Text>
          <Text as="a" href={links.atlas} box={[1356, 3045, 600]} mobile={[700, 3010, 1200]} anchor="center" variant="mono" color="moonshine" nowrap className="bay-open bay-3">
            → enter ATLAS
          </Text>

          {/* 04: graduation exhibition, in the centre of the three arches */}
          <Text box={[953, 4440, 100]} mobile={[953, 4330, 100]} anchor="center" variant="note" color="frost" nowrap className="bay-4">
            04
          </Text>
          <h3 className="projects__centre-title">
            <Text as="a" href={links.exhibition} box={[803, 4530, 400]} mobile={[803, 4430, 400]} anchor="center" variant="heading" color="ice" nowrap className="bay-4">
              graduation
            </Text>{' '}
            <Text as="a" href={links.exhibition} box={[803, 4590, 400]} mobile={[803, 4570, 400]} anchor="center" variant="heading" color="ice" nowrap className="bay-4">
              exhibition
            </Text>
          </h3>
          <Text box={[780, 4762, 446]} anchor="center" variant="body" color="white" className="bay-desc bay-4">
            matin &amp; vesper and the stranger, shown in my high school’s library reading room.
          </Text>
          <Text as="a" href={links.exhibition} box={[703, 4880, 600]} mobile={[703, 5050, 600]} anchor="center" variant="mono" color="moonshine" nowrap className="bay-open bay-4">
            → see the exhibition
          </Text>

          <Text as="a" href={links.projects} box={[560, 6010, 880]} anchor="center" variant="mono" color="moonshine" nowrap className="projects__more">
            → see all projects
          </Text>
        </Layer>

        {/* Loose layers on the Home frame (16:252, 16:254). */}
        <Text box={[858, 4800, 300]} mobile={[858, 5000, 300]} variant="note" color="frost" anchor="center" nowrap className="bay-4">
          multi-media exhibition | 2024
        </Text>
        <Art {...img.whiteLotus} alt="" box={[915, 5760 + TOP, 227, 214]} />
      </Canvas>
      <ScrollGuide />
    </>
  );
}
