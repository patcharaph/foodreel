/* icons.jsx — inline SVG icons + small UI atoms for FlavorReel */

const Icon = ({ d, size = 24, stroke = 2, fill = 'none', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}
       stroke="currentColor" strokeWidth={stroke} strokeLinecap="round"
       strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const IcBack    = (p) => <Icon {...p} d="M15 18l-6-6 6-6" />;
const IcClose   = (p) => <Icon {...p} d={["M6 6l12 12", "M18 6L6 18"]} />;
const IcPlus    = (p) => <Icon {...p} d={["M12 5v14", "M5 12h14"]} />;
const IcImage   = (p) => <Icon {...p} d={["M3 5h18v14H3z", "M3 16l5-5 4 4 3-3 6 6"]} stroke={1.8} />;
const IcSparkle = (p) => <Icon {...p} d="M12 3l1.9 4.6L18.5 9.5 13.9 11.4 12 16l-1.9-4.6L5.5 9.5 10.1 7.6z" />;
const IcCheck   = (p) => <Icon {...p} d="M4 12.5l5 5 11-11" stroke={2.4} />;
const IcPlay    = (p) => <Icon {...p} fill="currentColor" stroke="none" d="M7 4.5v15l13-7.5z" />;
const IcPause   = (p) => <Icon {...p} fill="currentColor" stroke="none" d={["M7 4.5h3.5v15H7z", "M13.5 4.5H17v15h-3.5z"]} />;
const IcMusic   = (p) => <Icon {...p} d={["M9 18V6l11-2v12", "M9 18a3 3 0 11-6 0 3 3 0 016 0z", "M20 16a3 3 0 11-6 0 3 3 0 016 0z"]} stroke={1.8} />;
const IcRefresh = (p) => <Icon {...p} d={["M21 12a9 9 0 11-3.5-7.1", "M21 3v5h-5"]} stroke={2} />;
const IcShare   = (p) => <Icon {...p} d={["M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7", "M12 3v13", "M7 8l5-5 5 5"]} stroke={2} />;
const IcSound   = (p) => <Icon {...p} d={["M4 9v6h4l5 5V4L8 9z", "M17 8a5 5 0 010 8"]} stroke={1.9} />;
const IcChevR   = (p) => <Icon {...p} d="M9 6l6 6-6 6" />;
const IcStar    = (p) => <Icon {...p} fill="currentColor" stroke="none" d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6L12 16.9 6.6 19.5l1.2-6-4.5-4.1 6.1-.7z" />;
const IcClock   = (p) => <Icon {...p} d={["M12 7v5l3 2"]} stroke={2} fill="none" />;
const IcCrop    = (p) => <Icon {...p} d={["M6 2v16h16", "M2 6h16v16"]} stroke={1.9} />;
const IcWand    = (p) => <Icon {...p} d={["M5 19L16 8", "M15 4l1.2 2.8L19 8l-2.8 1.2L15 12l-1.2-2.8L11 8l2.8-1.2z"]} stroke={1.9} />;

// Small reusable atoms ---------------------------------------------------

function Pressable({ children, onClick, style, className, disabled }) {
  const [down, setDown] = React.useState(false);
  return (
    <div
      role="button"
      className={className}
      onClick={disabled ? undefined : onClick}
      onPointerDown={() => setDown(true)}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => setDown(false)}
      style={{
        cursor: disabled ? 'default' : 'pointer',
        transform: down && !disabled ? 'scale(0.97)' : 'scale(1)',
        transition: 'transform .12s cubic-bezier(.2,.8,.2,1), opacity .2s, background .2s',
        opacity: disabled ? 0.4 : 1,
        userSelect: 'none', WebkitTapHighlightColor: 'transparent',
        ...style,
      }}
    >{children}</div>
  );
}

Object.assign(window, {
  IcBack, IcClose, IcPlus, IcImage, IcSparkle, IcCheck, IcPlay, IcPause,
  IcMusic, IcRefresh, IcShare, IcSound, IcChevR, IcStar, IcClock, IcCrop, IcWand,
  Pressable,
});
