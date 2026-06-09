/* app.jsx — FlavorReel: turn a dish photo into a short promo reel */
const { useState, useEffect, useRef, useCallback } = React;

const U = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const SAMPLES = [
  { id: '1568901346375-23c9450c58cd', name: 'Smashburger Deluxe',  price: '$14', tag: 'Bestseller' },
  { id: '1569718212165-3a8278d5f624', name: 'Tonkotsu Ramen',      price: '$16', tag: 'New' },
  { id: '1513104890138-7c749659a591', name: 'Margherita Pizza',    price: '$18', tag: '' },
  { id: '1565299624946-b28f40a0ae38', name: 'Street Tacos',        price: '$12', tag: '' },
  { id: '1551782450-a2132b4ba21d',    name: 'Double Bacon Burger', price: '$15', tag: '' },
  { id: '1467003909585-2f8a72700288', name: 'Salmon Poke Bowl',    price: '$17', tag: 'Healthy' },
];

const PRESETS = [
  { id: 'sizzle',    label: 'Sizzle',    cls: 'm-sizzle',    desc: 'Heat shimmer + glowing embers',  ov: 'sizzle' },
  { id: 'steam',     label: 'Steam Rise',cls: 'm-steam',     desc: 'Soft steam drifting upward',      ov: 'steam' },
  { id: 'zoom',      label: 'Slow Zoom', cls: 'm-zoom',      desc: 'Cinematic Ken-Burns push-in',     ov: 'none' },
  { id: 'pour',      label: 'Drizzle',   cls: 'm-pour',      desc: 'Sauce ribbons + glossy sheen',    ov: 'pour' },
  { id: 'parallax',  label: 'Parallax',  cls: 'm-parallax',  desc: 'Subtle 3D depth sway',            ov: 'none' },
  { id: 'turntable', label: 'Turntable', cls: 'm-turntable', desc: 'Slow rotating showcase + sheen',  ov: 'sheen' },
];

const PROMPTS = [
  'Steam curling off the top, warm golden light',
  'Slow cheese pull, glossy and fresh',
  'Sauce drizzling down in slow motion',
  'Gentle push-in, shallow depth of field',
  'Sprinkle of herbs falling onto the dish',
];

const TRACKS = ['Lo-fi Kitchen', 'Tasty Beats', 'Golden Hour', 'Night Market'];

const presetById = (id) => PRESETS.find((p) => p.id === id) || PRESETS[0];

/* ───────────────────────── motion overlays ───────────────────────── */
function Overlay({ kind, paused }) {
  const pc = paused ? ' paused' : '';
  if (kind === 'steam')
    return (
      <div className={'ov' + pc}>
        <div className="steam s1" /><div className="steam s2" /><div className="steam s3" />
      </div>
    );
  if (kind === 'sizzle')
    return (
      <div className={'ov' + pc}>
        {[12, 28, 44, 58, 72, 86].map((l, i) => (
          <div key={i} className="ember"
            style={{ left: l + '%', animation: `frEmber ${(2.2 + (i % 3) * 0.6)}s ease-in ${i * 0.45}s infinite` }} />
        ))}
        <div className="sheen" style={{ opacity: .25 }} />
      </div>
    );
  if (kind === 'pour')
    return (
      <div className={'ov' + pc}>
        {[30, 46, 62].map((l, i) => (
          <div key={i} className="drip"
            style={{ left: l + '%', height: (26 + i * 8) + '%',
              animation: `frDrip ${2.4 + i * 0.5}s ease-in ${i * 0.7}s infinite` }} />
        ))}
        <div className="sheen" />
      </div>
    );
  if (kind === 'sheen')
    return <div className={'ov' + pc}><div className="sheen" /></div>;
  return null;
}

/* ───────────────────────── reel preview ───────────────────────── */
function ReelPreview({ photo, preset, playing = true, grain = true, captions, t, dish, brand, mini }) {
  const p = presetById(preset);
  const pc = playing ? '' : ' paused';
  const img =
    photo === 'slot'
      ? <image-slot id="hero" className={'reel-img ' + p.cls + pc} fit="cover"
          placeholder="Drop a dish photo"></image-slot>
      : <div className={'reel-img ' + p.cls + pc}><img src={photo} alt="" /></div>;
  return (
    <div className="reelframe" style={{ width: '100%', height: '100%' }}>
      {img}
      <Overlay kind={p.ov} paused={!playing} />
      <div className="vignette" />
      {grain && <div className="grain" style={{ animationPlayState: playing ? 'running' : 'paused' }} />}
      {mini && <div style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none',
        background: 'linear-gradient(180deg, transparent 55%, rgba(0,0,0,.5))' }} />}
      {/* top gradient + brand */}
      {!mini && <>
      <div style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(0,0,0,.45), transparent 22%, transparent 60%, rgba(0,0,0,.72))' }} />
      <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 6, display: 'flex',
        alignItems: 'center', gap: 8 }}>
        <div style={{ width: 26, height: 26, borderRadius: 8, background: 'var(--accent)',
          display: 'grid', placeItems: 'center', fontFamily: 'var(--disp)', fontWeight: 800,
          fontSize: 15, color: '#1a0d07' }}>{(brand || 'F')[0]}</div>
        <span style={{ fontSize: 12.5, fontWeight: 700, textShadow: '0 1px 6px rgba(0,0,0,.6)' }}>{brand}</span>
      </div>
      </>}
      {/* captions */}
      {captions && dish && (
        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 18, zIndex: 6 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 26, lineHeight: 1.02,
                letterSpacing: '-.02em', textShadow: '0 2px 12px rgba(0,0,0,.6)' }}>{dish.name}</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,.82)', marginTop: 5, fontWeight: 600,
                textShadow: '0 1px 8px rgba(0,0,0,.6)' }}>Order in 2 taps · ready in 18 min</div>
            </div>
            <div style={{ flexShrink: 0, background: 'var(--accent)', color: '#1a0d07', fontWeight: 800,
              fontSize: 15, padding: '8px 13px', borderRadius: 12, fontFamily: 'var(--disp)',
              boxShadow: '0 6px 20px rgba(255,90,44,.4)' }}>{dish.price}</div>
          </div>
        </div>
      )}
      {/* progress playhead */}
      {typeof t === 'number' && (
        <div style={{ position: 'absolute', left: 12, right: 12, bottom: 8, height: 3, zIndex: 7,
          borderRadius: 3, background: 'rgba(255,255,255,.22)', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: (t * 100) + '%', background: '#fff', borderRadius: 3 }} />
        </div>
      )}
    </div>
  );
}

/* playhead hook — loops 0..1 over `dur` seconds while playing */
function usePlayhead(playing, dur) {
  const [t, setT] = useState(0);
  const ref = useRef({ start: performance.now(), base: 0 });
  useEffect(() => {
    let raf;
    if (!playing) { ref.current.base = t; return; }
    ref.current.start = performance.now();
    const startBase = ref.current.base;
    const loop = (now) => {
      const elapsed = (now - ref.current.start) / 1000 + startBase * dur;
      setT((elapsed % dur) / dur);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line
  }, [playing, dur]);
  return [t, setT];
}

/* ───────────────────────── small UI bits ───────────────────────── */
const TopBar = ({ onBack, title, step, right }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px 12px' }}>
    {onBack ? (
      <Pressable onClick={onBack} style={{ width: 38, height: 38, borderRadius: 12, display: 'grid',
        placeItems: 'center', background: 'var(--panel)', border: '1px solid var(--line)' }}>
        <IcBack size={20} />
      </Pressable>
    ) : <div style={{ width: 38 }} />}
    <div style={{ flex: 1, textAlign: 'center' }}>
      <div style={{ fontSize: 15.5, fontWeight: 700, fontFamily: 'var(--disp)' }}>{title}</div>
      {step && <Stepper step={step} />}
    </div>
    <div style={{ width: 38, display: 'flex', justifyContent: 'flex-end' }}>{right}</div>
  </div>
);

const Stepper = ({ step }) => (
  <div style={{ display: 'flex', gap: 5, justifyContent: 'center', marginTop: 6 }}>
    {[1, 2, 3, 4].map((n) => (
      <div key={n} style={{ height: 4, borderRadius: 3, width: n === step ? 22 : 8,
        background: n <= step ? 'var(--accent)' : 'var(--line2)', transition: 'all .35s cubic-bezier(.2,.8,.2,1)' }} />
    ))}
  </div>
);

const CTA = ({ children, onClick, disabled, icon }) => (
  <Pressable onClick={onClick} disabled={disabled} style={{
    height: 56, borderRadius: 17, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
    background: 'linear-gradient(180deg, #ff6a3d, var(--accent))', color: '#1a0d07',
    fontWeight: 800, fontSize: 16.5, fontFamily: 'var(--disp)', letterSpacing: '-.01em', whiteSpace: 'nowrap',
    boxShadow: disabled ? 'none' : '0 10px 28px rgba(255,90,44,.36)' }}>
    {children}{icon}
  </Pressable>
);

/* ───────────────────────── screens ───────────────────────── */
function PickScreen({ photo, setPhoto, onNext }) {
  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="New Reel" step={1} />
      <div className="noscroll" style={{ flex: 1, overflow: 'auto', padding: '0 16px 12px' }}>
        <h2 style={{ fontSize: 27, fontWeight: 800, lineHeight: 1.06, letterSpacing: '-.03em' }}>
          Pick a dish to bring<br />to life
        </h2>
        <p style={{ color: 'var(--mut)', fontSize: 14, margin: '8px 0 18px', maxWidth: 300 }}>
          Choose a menu photo or upload your own. We’ll turn the still into a short, scroll-stopping reel.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 11 }}>
          {/* upload tile */}
          <div style={{ position: 'relative', aspectRatio: '1/1' }}>
            <image-slot id="hero" className="reel-img"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: 16 }}
              radius="16" placeholder="Upload photo"></image-slot>
            <Pressable onClick={() => setPhoto('slot')} style={{
              position: 'absolute', inset: 0, borderRadius: 16, border: photo === 'slot'
                ? '2.5px solid var(--accent)' : '1.5px dashed var(--line2)',
              background: photo === 'slot' ? 'transparent' : 'rgba(255,255,255,.02)',
              display: 'grid', placeItems: 'center', pointerEvents: photo === 'slot' ? 'none' : 'auto' }}>
              {photo !== 'slot' && (
                <div style={{ textAlign: 'center', color: 'var(--mut)' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 13, margin: '0 auto 9px',
                    display: 'grid', placeItems: 'center', background: 'var(--panel2)', color: 'var(--accent)' }}>
                    <IcPlus size={22} />
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 700 }}>Upload</div>
                </div>
              )}
            </Pressable>
            {photo === 'slot' && <SelBadge />}
          </div>

          {SAMPLES.map((s) => {
            const sel = photo === U(s.id);
            return (
              <Pressable key={s.id} onClick={() => setPhoto(U(s.id))} style={{
                position: 'relative', aspectRatio: '1/1', borderRadius: 16, overflow: 'hidden',
                border: sel ? '2.5px solid var(--accent)' : '1.5px solid var(--line)' }}>
                <img src={U(s.id, 500)} alt={s.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0,
                  background: 'linear-gradient(180deg, transparent 45%, rgba(0,0,0,.72))' }} />
                {s.tag && (
                  <div style={{ position: 'absolute', top: 8, left: 8, fontSize: 10, fontWeight: 800,
                    letterSpacing: '.04em', textTransform: 'uppercase', padding: '4px 7px', borderRadius: 7,
                    background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(6px)', color: 'var(--accent2)' }}>{s.tag}</div>
                )}
                <div style={{ position: 'absolute', left: 10, right: 10, bottom: 9 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.1 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--mut)', marginTop: 2 }}>{s.price}</div>
                </div>
                {sel && <SelBadge />}
              </Pressable>
            );
          })}
        </div>
      </div>
      <div style={{ padding: '8px 16px 14px' }}>
        <CTA onClick={onNext} disabled={!photo} icon={<IcChevR size={20} />}>Choose motion</CTA>
      </div>
    </div>
  );
}

const SelBadge = () => (
  <div className="pop" style={{ position: 'absolute', top: 8, right: 8, width: 26, height: 26, borderRadius: '50%',
    background: 'var(--accent)', color: '#1a0d07', display: 'grid', placeItems: 'center',
    boxShadow: '0 4px 12px rgba(255,90,44,.5)' }}>
    <IcCheck size={16} />
  </div>
);

function MotionScreen({ photo, preset, setPreset, dish, brand, onBack, onNext }) {
  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar onBack={onBack} title="Choose motion" step={2} />
      <div style={{ padding: '0 16px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 196, aspectRatio: '9/16', borderRadius: 20, overflow: 'hidden',
          border: '1px solid var(--line)', boxShadow: '0 20px 50px rgba(0,0,0,.5)' }}>
          <ReelPreview photo={photo} preset={preset} captions grain dish={dish} brand={brand} />
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 12 }}>
        <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 16 }}>{presetById(preset).label}</div>
        <div style={{ color: 'var(--mut)', fontSize: 12.5, marginTop: 2 }}>{presetById(preset).desc}</div>
      </div>
      <div className="noscroll" style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '14px 16px 10px' }}>
        {PRESETS.map((p) => {
          const sel = preset === p.id;
          return (
            <Pressable key={p.id} onClick={() => setPreset(p.id)} style={{ flexShrink: 0, width: 80 }}>
              <div style={{ width: 80, height: 80, borderRadius: 15, overflow: 'hidden', position: 'relative',
                border: sel ? '2.5px solid var(--accent)' : '1.5px solid var(--line)' }}>
                <div className={'reel-img ' + p.cls}><img src={photo === 'slot' ? U(SAMPLES[0].id, 240) : photo + ''} alt="" /></div>
                <Overlay kind={p.ov} />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.12)' }} />
              </div>
              <div style={{ textAlign: 'center', fontSize: 11.5, fontWeight: 700, marginTop: 7,
                color: sel ? 'var(--tx)' : 'var(--mut)' }}>{p.label}</div>
            </Pressable>
          );
        })}
      </div>
      <div style={{ padding: '6px 16px 14px' }}>
        <CTA onClick={onNext} icon={<IcChevR size={20} />}>Describe motion</CTA>
      </div>
    </div>
  );
}

function PromptScreen({ prompt, setPrompt, dur, setDur, aspect, setAspect, track, setTrack, onBack, onNext }) {
  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar onBack={onBack} title="Describe it" step={3} />
      <div className="noscroll" style={{ flex: 1, overflow: 'auto', padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent2)',
          fontSize: 12.5, fontWeight: 700, marginBottom: 9 }}>
          <IcWand size={16} /> Direct the motion
        </div>
        <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 16, padding: 14 }}>
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3}
            placeholder="Describe how the dish should move…"
            style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', resize: 'none',
              color: 'var(--tx)', fontSize: 15, fontFamily: 'var(--ui)', lineHeight: 1.4 }} />
          <div style={{ height: 1, background: 'var(--line)', margin: '6px 0 10px' }} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {PROMPTS.map((s) => (
              <Pressable key={s} onClick={() => setPrompt(s)} style={{ fontSize: 11.5, fontWeight: 600,
                padding: '7px 11px', borderRadius: 20, background: 'var(--panel2)', border: '1px solid var(--line)',
                color: 'var(--mut)' }}>{s.length > 26 ? s.slice(0, 24) + '…' : s}</Pressable>
            ))}
          </div>
        </div>

        <Section label="Duration" />
        <Segmented value={dur} setValue={setDur}
          options={[{ v: 5, l: '5s' }, { v: 8, l: '8s' }, { v: 12, l: '12s' }]} />

        <Section label="Aspect ratio" />
        <Segmented value={aspect} setValue={setAspect}
          options={[{ v: '9:16', l: '9:16 · Reel' }, { v: '1:1', l: '1:1 · Feed' }, { v: '4:5', l: '4:5 · Post' }]} />

        <Section label="Soundtrack" />
        <div className="noscroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {TRACKS.map((tr) => {
            const sel = track === tr;
            return (
              <Pressable key={tr} onClick={() => setTrack(tr)} style={{ flexShrink: 0, display: 'flex',
                alignItems: 'center', gap: 8, padding: '10px 13px', borderRadius: 13,
                background: sel ? 'rgba(255,90,44,.13)' : 'var(--panel)',
                border: sel ? '1.5px solid var(--accent)' : '1px solid var(--line)' }}>
                <IcMusic size={16} style={{ color: sel ? 'var(--accent)' : 'var(--mut)' }} />
                <span style={{ fontSize: 12.5, fontWeight: 700, color: sel ? 'var(--tx)' : 'var(--mut)' }}>{tr}</span>
              </Pressable>
            );
          })}
        </div>
        <div style={{ height: 8 }} />
      </div>
      <div style={{ padding: '8px 16px 14px' }}>
        <CTA onClick={onNext} icon={<IcSparkle size={19} />}>Generate reel</CTA>
      </div>
    </div>
  );
}

const Section = ({ label }) => (
  <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '.05em', textTransform: 'uppercase',
    color: 'var(--mut2)', margin: '20px 0 10px' }}>{label}</div>
);

const Segmented = ({ value, setValue, options }) => (
  <div style={{ display: 'flex', gap: 6, background: 'var(--panel)', border: '1px solid var(--line)',
    borderRadius: 14, padding: 4 }}>
    {options.map((o) => {
      const sel = value === o.v;
      return (
        <Pressable key={o.v} onClick={() => setValue(o.v)} style={{ flex: 1, textAlign: 'center',
          padding: '10px 4px', borderRadius: 10, fontSize: 13, fontWeight: 700,
          background: sel ? 'var(--accent)' : 'transparent', color: sel ? '#1a0d07' : 'var(--mut)' }}>
          {o.l}
        </Pressable>
      );
    })}
  </div>
);

const GEN_STEPS = [
  'Analysing your dish…',
  'Mapping depth & textures…',
  'Choreographing the motion…',
  'Rendering frames…',
  'Grading & polishing…',
];

function GenScreen({ photo, preset, dish, brand, onDone }) {
  const [prog, setProg] = useState(0);
  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 7 + 2.5;
      if (p >= 100) { p = 100; clearInterval(id); setTimeout(onDone, 650); }
      setProg(p);
    }, 240);
    return () => clearInterval(id);
  }, []);
  const stepIdx = Math.min(GEN_STEPS.length - 1, Math.floor(prog / 20));
  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column', height: '100%',
      alignItems: 'center', justifyContent: 'center', padding: '0 28px' }}>
      <div style={{ position: 'relative', width: 188, aspectRatio: '9/16', borderRadius: 22, overflow: 'hidden',
        border: '1px solid var(--line)', boxShadow: '0 24px 60px rgba(0,0,0,.55)' }}>
        <ReelPreview photo={photo} preset={preset} grain captions={false} dish={dish} brand={brand} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 8, background: 'rgba(8,7,11,.34)',
          backdropFilter: 'blur(1.5px)' }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 9, display: 'grid', placeItems: 'center' }}>
          <div className="ringspin" style={{ width: 52, height: 52, borderRadius: '50%',
            border: '3px solid rgba(255,255,255,.18)', borderTopColor: 'var(--accent)' }} />
        </div>
        {/* scanning sheen */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 8,
          background: 'linear-gradient(180deg, transparent 40%, rgba(255,90,44,.28) 50%, transparent 60%)',
          backgroundSize: '100% 220%', animation: 'barsweep 1.6s linear infinite' }} />
      </div>
      <div style={{ marginTop: 30, textAlign: 'center', width: '100%' }}>
        <h2 style={{ fontSize: 21, fontWeight: 800, letterSpacing: '-.02em' }}>Creating your reel</h2>
        <div style={{ color: 'var(--accent2)', fontSize: 13.5, fontWeight: 600, marginTop: 7, minHeight: 18 }}>
          {GEN_STEPS[stepIdx]}
        </div>
        <div style={{ marginTop: 18, height: 7, borderRadius: 5, background: 'var(--panel2)', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: prog + '%', borderRadius: 5,
            background: 'linear-gradient(90deg, var(--accent2), var(--accent))', transition: 'width .24s linear' }} />
        </div>
        <div style={{ marginTop: 9, fontSize: 12.5, color: 'var(--mut)', fontWeight: 700,
          fontVariantNumeric: 'tabular-nums' }}>{Math.round(prog)}%</div>
      </div>
    </div>
  );
}

function PreviewScreen({ photo, preset, dish, brand, captions, dur, track, onBack, onRegen, onPublish }) {
  const [playing, setPlaying] = useState(true);
  const [t, setT] = usePlayhead(playing, dur);
  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar onBack={onBack} title="Your reel"
        right={<div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--mint)',
          fontSize: 11.5, fontWeight: 800 }}><IcSparkle size={13} />HD</div>} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '0 16px', minHeight: 0 }}>
        <Pressable onClick={() => setPlaying((v) => !v)}
          style={{ position: 'relative', height: '100%', maxHeight: 440, aspectRatio: '9/16', borderRadius: 22,
            overflow: 'hidden', border: '1px solid var(--line)', boxShadow: '0 22px 55px rgba(0,0,0,.55)' }}>
          <ReelPreview photo={photo} preset={preset} playing={playing} grain captions={captions}
            dish={dish} brand={brand} t={t} />
          {/* play/pause flash */}
          {!playing && (
            <div className="pop" style={{ position: 'absolute', inset: 0, zIndex: 8, display: 'grid',
              placeItems: 'center' }}>
              <div style={{ width: 58, height: 58, borderRadius: '50%', background: 'rgba(0,0,0,.5)',
                backdropFilter: 'blur(6px)', display: 'grid', placeItems: 'center', color: '#fff' }}>
                <IcPlay size={26} />
              </div>
            </div>
          )}
          {/* music chip */}
          <div style={{ position: 'absolute', right: 12, top: 52, zIndex: 8, display: 'flex',
            alignItems: 'center', gap: 7, fontSize: 11, fontWeight: 700, padding: '6px 10px',
            borderRadius: 20, background: 'rgba(0,0,0,.45)', backdropFilter: 'blur(8px)' }}>
            <IcMusic size={12} style={{ color: 'var(--accent2)' }} /> {track}
          </div>
        </Pressable>

        <div style={{ display: 'flex', gap: 10, marginTop: 14, width: '100%' }}>
          <SecBtn icon={<IcRefresh size={18} />} label="Regenerate" onClick={onRegen} />
          <SecBtn icon={<IcMusic size={18} />} label="Music" />
          <SecBtn icon={<IcCrop size={18} />} label="Trim" />
          <SecBtn icon={<IcShare size={18} />} label="Share" />
        </div>
      </div>
      <div style={{ padding: '14px 16px 14px' }}>
        <CTA onClick={onPublish} icon={<IcChevR size={20} />}>Publish to menu</CTA>
      </div>
    </div>
  );
}

const SecBtn = ({ icon, label, onClick }) => (
  <Pressable onClick={onClick} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
    gap: 6, padding: '11px 4px', borderRadius: 14, background: 'var(--panel)', border: '1px solid var(--line)',
    color: 'var(--tx)' }}>
    {icon}
    <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--mut)' }}>{label}</span>
  </Pressable>
);

function DoneScreen({ photo, preset, dish, brand, captions, dur, onAgain }) {
  const [t] = usePlayhead(true, dur);
  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column', height: '100%',
      alignItems: 'center', padding: '0 22px', justifyContent: 'center' }}>
      <div className="pop" style={{ width: 70, height: 70, borderRadius: '50%', display: 'grid', placeItems: 'center',
        background: 'linear-gradient(180deg, #4cf0b3, var(--mint))', color: '#04231a',
        boxShadow: '0 12px 34px rgba(55,224,160,.4)' }}>
        <IcCheck size={34} />
      </div>
      <h2 className="rise" style={{ fontSize: 25, fontWeight: 800, marginTop: 20, textAlign: 'center',
        letterSpacing: '-.02em', whiteSpace: 'nowrap' }}>Your reel is live</h2>
      <p className="rise" style={{ color: 'var(--mut)', fontSize: 14, marginTop: 7, textAlign: 'center',
        maxWidth: 280, animationDelay: '.05s' }}>
        <b style={{ color: 'var(--tx)' }}>{dish.name}</b> now plays at the top of your menu listing.
      </p>

      {/* mock listing card */}
      <div className="rise" style={{ marginTop: 22, width: '100%', maxWidth: 320, background: 'var(--panel)',
        border: '1px solid var(--line)', borderRadius: 20, overflow: 'hidden', animationDelay: '.1s',
        boxShadow: '0 18px 44px rgba(0,0,0,.4)' }}>
        <div style={{ display: 'flex', gap: 12, padding: 12 }}>
          <div style={{ width: 76, height: 96, borderRadius: 13, overflow: 'hidden', flexShrink: 0,
            border: '1px solid var(--line)' }}>
            <ReelPreview photo={photo} preset={preset} captions={false} grain={false} mini dish={dish} brand={brand} />
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '.05em', color: 'var(--accent2)',
                background: 'rgba(255,178,62,.12)', padding: '3px 7px', borderRadius: 6 }}>● LIVE REEL</span>
            </div>
            <div style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 17, marginTop: 8,
              letterSpacing: '-.01em' }}>{dish.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 5, fontSize: 12,
              color: 'var(--mut)', whiteSpace: 'nowrap' }}>
              <IcStar size={13} style={{ color: 'var(--accent2)' }} /> 4.9
              <span style={{ opacity: .4 }}>·</span> {dish.price}
              <span style={{ opacity: .4 }}>·</span> 18 min
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', borderTop: '1px solid var(--line)' }}>
          {[['+34%', 'Projected views'], ['+12%', 'Add-to-cart'], ['18min', 'Avg. prep']].map(([a, b], i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center', padding: '11px 4px',
              borderLeft: i ? '1px solid var(--line)' : 'none' }}>
              <div style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 16,
                color: i < 2 ? 'var(--mint)' : 'var(--tx)' }}>{a}</div>
              <div style={{ fontSize: 9.5, color: 'var(--mut2)', marginTop: 2, fontWeight: 600 }}>{b}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 24, width: '100%', maxWidth: 320 }}>
        <Pressable onClick={onAgain} style={{ flex: 1, height: 52, borderRadius: 15, display: 'flex',
          alignItems: 'center', justifyContent: 'center', gap: 8, background: 'var(--panel)',
          border: '1px solid var(--line2)', fontWeight: 700, fontSize: 14.5, color: 'var(--tx)' }}>
          <IcPlus size={18} /> New reel
        </Pressable>
        <Pressable style={{ flex: 1, height: 52, borderRadius: 15, display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: 8, background: 'linear-gradient(180deg,#ff6a3d,var(--accent))',
          color: '#1a0d07', fontWeight: 800, fontSize: 14.5, fontFamily: 'var(--disp)' }}>
          <IcShare size={18} /> Share
        </Pressable>
      </div>
    </div>
  );
}

/* ───────────────────────── app ───────────────────────── */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#FF5A2C",
  "motion": 1,
  "duration": 8,
  "captions": true,
  "brand": "Fuego Kitchen"
}/*EDITMODE-END*/;

const ACCENTS = {
  '#FF5A2C': '#FFB23E', '#E23744': '#FF8A4C', '#16C172': '#7CF0B0',
  '#8B5CF6': '#C4A6FF', '#2A6FDB': '#6FB0FF',
};

function useFitScale(h = 892, pad = 56) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(1, (window.innerHeight - pad) / h));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [h, pad]);
  return scale;
}

function App() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const scale = useFitScale();
  const [screen, setScreen] = useState('pick');
  const [photo, setPhoto] = useState(U(SAMPLES[0].id));
  const [preset, setPreset] = useState('sizzle');
  const [prompt, setPrompt] = useState(PROMPTS[0]);
  const [dur, setDur] = useState(tw.duration);
  const [aspect, setAspect] = useState('9:16');
  const [track, setTrack] = useState(TRACKS[0]);

  const dish = (() => {
    const s = SAMPLES.find((x) => U(x.id) === photo);
    return s || { name: 'My Special', price: '$15' };
  })();

  // apply theme vars
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', tw.accent);
    r.style.setProperty('--accent2', ACCENTS[tw.accent] || '#FFB23E');
    r.style.setProperty('--mo', String(tw.motion));
  }, [tw.accent, tw.motion]);
  useEffect(() => { setDur(tw.duration); }, [tw.duration]);

  const go = (s) => setScreen(s);
  useEffect(() => { window.__setScreen = setScreen; }, []);

  let body;
  if (screen === 'pick')
    body = <PickScreen photo={photo} setPhoto={setPhoto} onNext={() => go('motion')} />;
  else if (screen === 'motion')
    body = <MotionScreen photo={photo} preset={preset} setPreset={setPreset} dish={dish}
      brand={tw.brand} onBack={() => go('pick')} onNext={() => go('prompt')} />;
  else if (screen === 'prompt')
    body = <PromptScreen prompt={prompt} setPrompt={setPrompt} dur={dur} setDur={setDur}
      aspect={aspect} setAspect={setAspect} track={track} setTrack={setTrack}
      onBack={() => go('motion')} onNext={() => go('gen')} />;
  else if (screen === 'gen')
    body = <GenScreen photo={photo} preset={preset} dish={dish} brand={tw.brand} onDone={() => go('preview')} />;
  else if (screen === 'preview')
    body = <PreviewScreen photo={photo} preset={preset} dish={dish} brand={tw.brand} captions={tw.captions}
      dur={dur} track={track} onBack={() => go('motion')} onRegen={() => go('gen')} onPublish={() => go('done')} />;
  else
    body = <DoneScreen photo={photo} preset={preset} dish={dish} brand={tw.brand} captions={tw.captions}
      dur={dur} onAgain={() => { setScreen('pick'); }} />;

  return (
    <div className="stage">
      <div className="phone-scaler" style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}>
      <AndroidDevice dark>
        <div data-screen-label={screen} style={{ height: '100%', background: 'var(--bg)',
          display: 'flex', flexDirection: 'column' }}>
          {body}
        </div>
      </AndroidDevice>
      </div>

      <TweaksPanel>
        <TweakSection label="Brand" />
        <TweakText label="Restaurant" value={tw.brand} onChange={(v) => setTweak('brand', v)} />
        <TweakColor label="Accent" value={tw.accent}
          options={['#FF5A2C', '#E23744', '#16C172', '#8B5CF6', '#2A6FDB']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakSection label="Motion" />
        <TweakSlider label="Intensity" value={tw.motion} min={0.5} max={1.6} step={0.1}
          onChange={(v) => setTweak('motion', v)} />
        <TweakRadio label="Default length" value={tw.duration} options={[5, 8, 12]}
          onChange={(v) => setTweak('duration', v)} />
        <TweakToggle label="Caption overlay" value={tw.captions} onChange={(v) => setTweak('captions', v)} />
      </TweaksPanel>

      <div className="cap">FlavorReel · <b>image → video</b> · tap a dish, pick a motion, publish</div>
    </div>
  );
}

function boot() {
  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot);
else boot();
