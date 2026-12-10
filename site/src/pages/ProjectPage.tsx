import { useEffect, useRef } from 'react';
import { Canvas } from '../components/Canvas';
import { Layer } from '../components/Layer';
import { Text } from '../components/Text';
import { Logo } from '../components/Logo';
import { ContactLines } from '../sections/Footer';
import { useReveal } from '../components/Reveal';
import { HomeMark, RoughFilter } from '../components/HomeMark';
import { cx, type Box, type VarStyle } from '../components/layout';
import { img } from '../assets';
import { links } from '../links';
import line1 from '../assets/svg/line-1.svg';
import line2 from '../assets/svg/line-2.svg';
import line3 from '../assets/svg/line-3.svg';
import './ProjectPage.css';

type Asset = { src: string; intrinsic: readonly [number, number]; srcSet?: string };

/**
 * Blue-monochrome treatment from the Figma file, recreated in CSS so hover
 * can bring the colour back: `screen` = greyscale image screened onto
 * #042ea6 (the exhibition photos); an rgba tuple = greyscale image under a
 * blue overlay.
 */
type Tint = { screen: true; opacity?: number } | { overlay: string };

function Pic({
  asset,
  alt,
  box,
  mobile,
  tint,
  position,
  className,
}: {
  asset: Asset;
  alt: string;
  box: Box;
  mobile?: Box;
  tint?: Tint;
  position?: string;
  className?: string;
}) {
  const style: VarStyle = {};
  if (tint && 'overlay' in tint) style['--tint'] = tint.overlay;
  if (tint && 'screen' in tint && tint.opacity) style['--tint-opacity'] = tint.opacity;
  return (
    <Layer
      box={box}
      mobile={mobile}
      className={cx('pic reveal', tint && 'pic--tint', tint && ('screen' in tint ? 'pic--screen' : 'pic--overlay'), className)}
      style={style}
    >
      <img
        src={asset.src}
        srcSet={asset.srcSet}
        alt={alt}
        width={asset.intrinsic[0]}
        height={asset.intrinsic[1]}
        loading="lazy"
        decoding="async"
        style={position ? { objectPosition: position } : undefined}
      />
    </Layer>
  );
}

function Line({ src, box, mobile, from = 'left' }: { src: string; box: Box; mobile?: Box; from?: 'left' | 'right' }) {
  return (
    <Layer box={[box[0], box[1], box[2], 1]} mobile={mobile && [mobile[0], mobile[1], mobile[2], 1]} className={`pp-line reveal reveal--line reveal--from-${from}`} aria-hidden>
      <img src={src} alt="" />
    </Layer>
  );
}

function Lotus({ box, mobile }: { box: [number, number]; mobile?: [number, number] }) {
  return (
    <Layer box={[box[0], box[1], 169, 159]} mobile={mobile && [mobile[0], mobile[1], 132, 124]} className="pic pp-lotus reveal" aria-hidden>
      <img src={img.whiteLotus.src} alt="" width={img.whiteLotus.intrinsic[0]} height={img.whiteLotus.intrinsic[1]} loading="lazy" />
    </Layer>
  );
}

function Video({ name, box, mobile, label }: { name: string; box: Box; mobile?: Box; label: string }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <Layer
      as="video"
      box={box}
      mobile={mobile}
      className="pp-video reveal"
      src={`videos/${name}.mp4`}
      poster={`videos/${name}-poster.jpg`}
      autoPlay={!reduce}
      controls={reduce}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}

/**
 * Live thumbnail of a standalone project page, shown as one link. The page is
 * laid out at a fixed width (`frame` CSS px) and scaled down to the box, so the
 * preview looks the same at every screen size; it ignores the pointer so a
 * click anywhere opens the project.
 */
function ProjectPreview({ href, src, title, box, mobile, frame = 1100 }: { href: string; src: string; title: string; box: Box; mobile?: Box; frame?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => el.style.setProperty('--s', String(e.contentRect.width / frame)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [frame]);
  const style: VarStyle = { '--frame': `${frame}px` };
  return (
    <Layer as="a" href={href} box={box} mobile={mobile} className="pp-preview reveal" style={style} aria-label={`Open ${title}`}>
      <div ref={ref} className="pp-preview__fit">
        <iframe src={src} title={`${title} (preview)`} tabIndex={-1} aria-hidden loading="lazy" scrolling="no" />
      </div>
    </Layer>
  );
}

/* ------------------------------------------------------------------------
   Sections. Each is its own Canvas; `origin` lets the older sections keep the
   coordinates of the original 1971 × 9800 Figma frame, so they can be put in
   any order. `n` is the section's number on the page.
   ---------------------------------------------------------------------- */

type Sec = { n: string };

type IndexItem = { id: string; title: string; medium: string };

/** Title, then a clickable index of the projects in page order. */
function PageHead({ items }: { items: IndexItem[] }) {
  const rows = items.length;
  const top = 690;
  const mtop = 620;
  return (
    <Canvas as="header" size={[1971, top + rows * 78 + 70]} mobileSize={[900, mtop + rows * 118 + 50]} className="pp" aria-label="what i’ve been creating">
      <nav aria-label="Primary" className="pp-nav">
        <Text as="a" href={links.writings} box={[1715, 20, 100]} mobile={[560, 30, 140]} variant="note" color="frost" nowrap>
          writings
        </Text>
        <Text as="a" href={links.library} box={[1850, 20, 100]} mobile={[730, 30, 140]} variant="note" color="frost" nowrap>
          library
        </Text>
      </nav>
      <RoughFilter />
      <h1 className="pp-heading">
        <Text as="span" box={[77, 225, 909]} mobile={[48, 250, 800]} variant="title" color="moonshine" nowrap>
          what i’ve been
        </Text>
        <Text as="span" box={[413, 234, 1227, 346]} mobile={[100, 330, 760, 216]} variant="display" color="ice" nowrap>
          creating...
        </Text>
      </h1>
      <nav aria-label="Projects on this page">
        {items.map((it, i) => (
          <Layer
            key={it.id}
            as="a"
            href={`#${it.id}`}
            box={[77, top + i * 78, 1838, 78]}
            mobile={[48, mtop + i * 118, 804, 118]}
            className="pp-index-row reveal"
          >
            <span className="pp-index-row__n">{String(i + 1).padStart(2, '0')}</span>
            <span className="pp-index-row__t">{it.title}</span>
            <span className="pp-index-row__m">{it.medium}</span>
          </Layer>
        ))}
      </nav>
    </Canvas>
  );
}

/** Graduation exhibition (Figma section 01). */
function Exhibition({ n }: Sec) {
  return (
    <Canvas id="exhibition" size={[1971, 2680]} mobileSize={[900, 4000]} origin={[680, 600]} className="pp" aria-labelledby="pp-exhibition">
      <Pic
        asset={img.exhibition1}
        alt="Graduation exhibition: white partition walls hung with paintings in the library reading room."
        box={[77, 726, 524, 393]}
        mobile={[48, 640, 409, 307]}
        tint={{ screen: true, opacity: 0.66 }}
      />
      <Pic
        asset={img.exhibition3}
        alt="Graduation exhibition: the glass-walled storage room, with paintings hung on the walls beside it."
        box={[158, 1119, 683, 512]}
        mobile={[111, 947, 533, 400]}
        tint={{ screen: true, opacity: 0.66 }}
      />
      <Pic
        asset={img.exhibition2}
        alt="Graduation exhibition: the glass storage room turned into a ceremonial, candle-lit installation for two large paintings."
        box={[568, 875, 535, 401]}
        mobile={[431, 757, 417, 313]}
        tint={{ screen: true }}
      />
      <Lotus box={[1783, 726]} mobile={[738, 1390]} />
      <Text as="h2" id="pp-exhibition" box={[1224, 814, 560]} mobile={[48, 1430, 680]} variant="section" color="moonshine" nowrap className="reveal">
        {n} | graduation exhibition
      </Text>
      <Line src={line1} box={[1136, 885, 647]} mobile={[48, 1500, 680]} from="right" />
      <Text box={[1436, 915, 468]} mobile={[48, 1535, 760]} anchor="right" variant="body" color="white" className="pp-desc reveal">
        a multi-media exhibition i held in collaboration with three other artists at my high school. we didn’t have a
        proper exhibition space, so we made use of the library reading room. i transformed its glass storage room to a
        ceremonial installation housing two large paintings of mine.
      </Text>
      <Text as="h3" box={[1609, 1670, 300]} mobile={[552, 1985, 300]} anchor="right" variant="caption" color="white" nowrap className="reveal">
        in this exhibition
      </Text>
      <Pic
        asset={img.strangerPart2}
        alt="The Stranger, Part II: three blue faces painted on a torn, layered collage under plastic."
        box={[77, 1644, 788, 591]}
        mobile={[48, 2050, 804, 603]}
      />
      <Pic
        asset={img.monster}
        alt="Abstract painting of swirling brushstrokes, shown in blue monochrome."
        box={[869, 1719, 1046, 844]}
        mobile={[48, 2670, 804, 649]}
        tint={{ overlay: 'rgba(0, 55, 255, 0.28)' }}
      />
      <Pic
        asset={img.matinsAltar}
        alt="Matin, installation: a hooded figure with praying hands, displayed on an altar of candles and a brass plate."
        box={[77, 2225, 788, 1051]}
        mobile={[48, 3340, 500, 667]}
      />
      <Pic
        asset={img.vespersPortrait}
        alt="Vesper: a girl in a red headband, one eye hidden by a red moth, among gold leaf."
        box={[879, 2569, 525, 701]}
        mobile={[566, 3340, 286, 382]}
      />
      <Pic
        asset={img.gymnopedie}
        alt="Gymnopédie: a colourful painting of overlapping faces."
        box={[1413, 2563, 502, 375]}
        mobile={[566, 3738, 286, 214]}
      />
      <Pic
        asset={img.matinsDetail}
        alt="Matin, detail: an ornate mirror reflecting the painting, in blue monochrome."
        box={[1424, 2948, 240, 320]}
        mobile={[48, 4027, 396, 528]}
        tint={{ overlay: 'rgba(12, 46, 170, 0.3)' }}
      />
      <Pic
        asset={img.strangerDetails}
        alt="The Stranger, detail: a painted face with a coin for an eye, in blue monochrome."
        box={[1685, 2948, 230, 328]}
        mobile={[456, 4027, 396, 528]}
        tint={{ overlay: 'rgba(0, 48, 225, 0.2)' }}
        position="50% 0%"
      />
    </Canvas>
  );
}

/** Argentine Tango Club of Berkeley rebrand (Figma section 02, lower half). */
function TangoRebrand() {
  return (
    <>
      <Layer box={[0, 5324, 1319, 670]} mobile={[0, 5830, 900, 620]} className="pp-panel" aria-hidden />
      <Text box={[1343, 5335, 600]} mobile={[48, 5765, 600]} variant="caption" color="white" nowrap className="reveal">
        visual design | 2025
      </Text>
      <Pic
        asset={img.atcbLogoOld}
        alt="Old logo: Argentine Tango Club of Berkeley, a yellow dancing couple on a navy circle."
        box={[80, 5369, 536, 536]}
        mobile={[70, 5880, 370, 370]}
      />
      <Pic
        asset={img.atcbLogo}
        alt="New logo: Argentine Tango, Club of Berkeley, a pink dancing couple on a deep plum circle."
        box={[592, 5396, 497, 497]}
        mobile={[470, 5898, 343, 343]}
        className="pp-round"
      />
      <Text box={[300, 5893, 120]} mobile={[205, 6290, 120]} variant="note" color="white" nowrap className="reveal">
        old logo
      </Text>
      <Text box={[793, 5893, 120]} mobile={[590, 6290, 120]} variant="note" color="white" nowrap className="reveal">
        new logo
      </Text>
    </>
  );
}

/** The Argentine Tango Club of Berkeley rebrand, as its own section. */
function Rebrand({ n }: Sec) {
  return (
    <Canvas id="rebrand" size={[1971, 860]} mobileSize={[900, 860]} origin={[5180, 5650]} className="pp" aria-labelledby="pp-rebrand">
      <Text as="h2" id="pp-rebrand" box={[1343, 5240, 560]} mobile={[48, 5680, 800]} variant="section" color="moonshine" nowrap className="reveal">
        {n} | club rebrand
      </Text>
      <TangoRebrand />
    </Canvas>
  );
}

/** ATLAS (Figma section 03). */
function Atlas({ n }: Sec) {
  return (
    <Canvas id="atlas" size={[1971, 3240]} mobileSize={[900, 1670]} origin={[6140, 6620]} className="pp" aria-labelledby="pp-atlas">
      <Layer box={[0, 6363, 1970, 2977]} mobile={[0, 6900, 900, 1360]} className="pp-atlas-bg" aria-hidden>
        <img src={img.atlasBackground.src} alt="" width={1970} height={2977} loading="lazy" decoding="async" />
      </Layer>
      <Lotus box={[1764, 6191]} mobile={[730, 6670]} />
      <Text as="h2" id="pp-atlas" box={[1483, 6271, 250]} mobile={[440, 6710, 270]} anchor="right" variant="section" color="moonshine" nowrap className="reveal">
        {n} | ATLAS
      </Text>
      <Line src={line3} box={[1364, 6350, 400]} mobile={[310, 6780, 400]} from="right" />
      <Text box={[1315, 6376, 600]} mobile={[252, 6800, 600]} anchor="right" variant="caption" color="white" nowrap className="reveal">
        painting &amp; digital installation | 2026
      </Text>
      <Video
        name="ua862-closeup"
        label="ATLAS in progress: the blue painting leaning against a wall, filmed close up."
        box={[1204, 6752, 488.8, 869]}
        mobile={[480, 6990, 340, 604]}
      />
      <Video
        name="ua862-process"
        label="ATLAS in progress: the artist painting the large blue canvas on the floor."
        box={[377, 7313, 688, 917]}
        mobile={[70, 7390, 400, 533]}
      />
      <Text as="a" href={links.atlas} box={[1302, 8944, 500]} mobile={[352, 8130, 500]} anchor="right" variant="mono" color="moonshine" nowrap className="pp-portal reveal">
        → secret portal to ATLAS
      </Text>
    </Canvas>
  );
}

const CC_TITLE = 'pauses and discoveries: seeing and entering in julia morgan’s berkeley city club';
const CC_DESC =
  'an interactive companion to my research paper on julia morgan’s berkeley city club: how seeing a room and entering it are sequenced to serve the club’s social life. read the story, walk the floor, or explore the two graphs behind it.';

/** The two interactive projects side by side, one spread. */
function DigitalPair({ n1, n2 }: { n1: string; n2: string }) {
  const L = 77;
  const R = 1035;
  return (
    <Canvas id="digital" size={[1971, 1290]} mobileSize={[900, 2260]} className="pp" aria-label="digital and interactive work">
      <Text box={[L, 40, 800]} mobile={[48, 30, 800]} variant="note" color="frost" nowrap className="reveal">
        digital &amp; interactive
      </Text>

      <div id="cityclub" aria-labelledby="pp-cityclub">
        <Text as="h2" id="pp-cityclub" box={[L, 100, 880]} mobile={[48, 90, 800]} variant="section" color="moonshine" nowrap className="reveal">
          {n1} | pauses and discoveries
        </Text>
        <Line src={line1} box={[L, 170, 620]} mobile={[48, 160, 700]} />
        <ProjectPreview href={links.cityClub} src={`${links.cityClub}?preview`} title={CC_TITLE} box={[L, 215, 880, 700]} mobile={[48, 470, 804, 600]} />
        <Text box={[L, 945, 880]} mobile={[48, 190, 800]} variant="caption" color="white" nowrap className="pp-meta-l reveal">
          interactive essay | 2026
        </Text>
        <Text box={[L, 995, 880]} mobile={[48, 240, 800]} variant="body" color="white" className="pp-desc reveal">
          {CC_DESC}
        </Text>
        <Text as="a" href={`${links.cityClub}#read`} box={[L, 1180, 200]} mobile={[48, 1100, 250]} variant="mono" color="moonshine" nowrap className="pp-portal reveal">
          → read
        </Text>
        <Text as="a" href={`${links.cityClub}#walk`} box={[L + 220, 1180, 200]} mobile={[300, 1100, 250]} variant="mono" color="moonshine" nowrap className="pp-portal reveal">
          → walk
        </Text>
        <Text as="a" href={`${links.cityClub}#explore`} box={[L + 440, 1180, 300]} mobile={[552, 1100, 300]} variant="mono" color="moonshine" nowrap className="pp-portal reveal">
          → explore
        </Text>
      </div>

      <div id="tango" aria-labelledby="pp-tango">
        <Text as="h2" id="pp-tango" box={[R, 100, 880]} mobile={[48, 1250, 800]} variant="section" color="moonshine" nowrap className="pp-tango-title reveal">
          {n2} | just <span className="pp-script">tango on</span>
        </Text>
        <Line src={line2} box={[R, 170, 620]} mobile={[48, 1320, 700]} />
        <ProjectPreview href={links.tango} src={`${links.tango}?preview`} title="if tango was an architecture, you and i" box={[R, 215, 880, 700]} mobile={[48, 1560, 804, 560]} />
        <Text box={[R, 945, 880]} mobile={[48, 1350, 800]} variant="caption" color="white" nowrap className="pp-meta-l reveal">
          motion visualization | 2026
        </Text>
        <Text box={[R, 995, 880]} mobile={[48, 1400, 800]} variant="body" color="white" className="pp-desc reveal">
          graphs tracking the movement of tango dancers, notated like an architect’s plan and elevation. built with pose
          landmarker &amp; claude code.
        </Text>
        <Text as="a" href={links.tango} box={[R, 1180, 500]} mobile={[48, 2160, 600]} variant="mono" color="moonshine" nowrap className="pp-portal reveal">
          → open the notation
        </Text>
      </div>
    </Canvas>
  );
}

/** Math 110 notes as a graph: not a project, kept here for reference. */
function Garden({ n }: Sec) {
  const L = 77;
  return (
    <Canvas id="garden" size={[1971, 1290]} mobileSize={[900, 1220]} className="pp" aria-labelledby="pp-garden">
      <Text as="h2" id="pp-garden" box={[L, 100, 880]} mobile={[48, 90, 800]} variant="section" color="moonshine" nowrap className="reveal">
        {n} | math 110 garden
      </Text>
      <Line src={line1} box={[L, 170, 620]} mobile={[48, 160, 700]} />
      <ProjectPreview href={links.math110} src={links.math110} title="math 110 garden" box={[L, 215, 880, 700]} mobile={[48, 470, 804, 600]} />
      <Text box={[L, 945, 880]} mobile={[48, 190, 800]} variant="caption" color="white" nowrap className="pp-meta-l reveal">
        study notes, for reference | fall 2026
      </Text>
      <Text box={[L, 995, 880]} mobile={[48, 240, 800]} variant="body" color="white" className="pp-desc reveal">
        not a project, just my notes: the key definitions, theorems and examples of abstract linear algebra as a digital
        garden, linked like an obsidian graph.
      </Text>
      <Text as="a" href={links.math110} box={[L, 1180, 500]} mobile={[48, 1100, 600]} variant="mono" color="moonshine" nowrap className="pp-portal reveal">
        → open the garden
      </Text>
    </Canvas>
  );
}

function PageFoot() {
  return (
    <Canvas as="footer" size={[1971, 460]} mobileSize={[900, 580]} origin={[10640, 9540]} className="pp pp-footer" aria-label="Contact">
      <Text box={[809, 10693, 400]} mobile={[250, 9580, 400]} anchor="center" variant="note" color="white" nowrap className="reveal">
        more creations coming...
      </Text>
      <Logo href="./" mark={[34, 10805, 159, 161]} markMobile={[48, 9700, 161, 161]} word={[193, 10805]} wordMobile={[190, 9720]} />
      <Text box={[333, 10992, 216]} mobile={[300, 9890, 216]} variant="note" color="white" nowrap>
        by jacqueline song
      </Text>
      <ContactLines box={[1456, 10980, 480]} mobile={[48, 9980, 800]} anchor="right" />
    </Canvas>
  );
}

const MEDIUM = {
  cityclub: { title: 'pauses and discoveries', medium: 'interactive essay · 2026' },
  tango: { title: 'if you make a mistake, just tango on', medium: 'motion visualization · 2026' },
  atlas: { title: 'ATLAS', medium: 'painting & digital installation · 2026' },
  exhibition: { title: 'graduation exhibition', medium: 'multi-media exhibition' },
  rebrand: { title: 'club rebrand', medium: 'visual design · 2025' },
  garden: { title: 'math 110 garden', medium: 'study notes · for reference' },
};
const item = (id: keyof typeof MEDIUM): IndexItem => ({ id, ...MEDIUM[id] });

/** Project Page, winter rose: an index, the digital work first, then the
 *  painting and installation work, then visual design. */
export default function ProjectPage() {
  useReveal();
  return (
    <div className="page page--project">
      <HomeMark />
      <main>
        <PageHead items={[item('cityclub'), item('tango'), item('atlas'), item('exhibition'), item('rebrand'), item('garden')]} />
        <DigitalPair n1="01" n2="02" />
        <Atlas n="03" />
        <Exhibition n="04" />
        <Rebrand n="05" />
        <Garden n="06" />
      </main>
      <PageFoot />
    </div>
  );
}
