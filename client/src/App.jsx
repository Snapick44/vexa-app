import { useEffect, useRef, useState } from "react";
import { vexaApi } from "./services/vexaApi.js";

const svg = { width:16, height:16, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:2, strokeLinecap:"round", strokeLinejoin:"round" };
const IconSearch = () => <svg {...svg}><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const IconBell = () => <svg {...svg}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
const IconShuffle = () => <svg {...svg}><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>;
const IconPrev = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14l-9-7z"/></svg>;
const IconNext = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l9 7-9 7z"/></svg>;
const IconPlay = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 7.5 C8 6.5 9 6 9.8 6.5 L18 11.2 C18.9 11.7 18.9 12.3 18 12.8 L9.8 17.5 C9 18 8 17.5 8 16.5 Z"/></svg>;
const IconPause = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="2"/><rect x="14" y="5" width="4" height="14" rx="2"/></svg>;
const IconRepeat = () => <svg {...svg}><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>;
const IconHeart = ({ filled }) => <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const IconList = () => <svg {...svg}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>;
const IconSliders = () => <svg {...svg}><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="9" x2="6" y2="15"/><line x1="10" y1="9" x2="10" y2="15"/><line x1="14" y1="9" x2="14" y2="15"/><line x1="18" y1="9" x2="18" y2="15"/></svg>;
const IconVolume = () => <svg {...svg}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>;
const IconSettings = () => <svg {...svg}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
const IconUser = () => <svg {...svg}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconLock = () => <svg {...svg}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const IconInfo = () => <svg {...svg}><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>;
const IconMonitor = () => <svg {...svg}><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18"/><path d="M12 7a5 5 0 0 1 0 10"/></svg>;
const IconMusic = () => <svg {...svg}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>;
const IconStar = () => <svg {...svg}><polygon points="12 2 15 9 22 9.3 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9.3 9 9"/></svg>;

const PLUS_ITEMS = [
  { icon: "◔", title: "Скорость воспроизведения", desc: "Замедляйте или ускоряйте треки прямо во время прослушивания." },
  { icon: "◎", title: "Пространство", desc: "Добавляйте к музыке реверберацию комнаты или зала." },
  { icon: "▦", title: "Биткрашер", desc: "Превращайте звук в грубое лоу-фай, а при желании и интерфейс." },
  { icon: "○", title: "Винил", desc: "Музыка звучит так, будто играет со старой пластинки." },
  { icon: "⇄", title: "Кроссфейд", desc: "Конец трека плавно переходит в начало следующего." },
  { icon: "⌨", title: "Свои горячие клавиши", desc: "Выбирайте свои клавиши для воспроизведения, поиска и мини-плеера." },
  { icon: "∿", title: "Форма звука в полосе перемотки", desc: "Форма трека в полосе перемотки: перейти можно в любое место." },
  { icon: "✧", title: "Пробовать оба написания имён исполнителей", desc: "Искать по имени и кириллицей, и латиницей." },
  { icon: "⌕", title: "Искать тексты на других сайтах", desc: "Искать на других сайтах, если нет в LRCLIB." },
  { icon: "⟳", title: "Облачная синхронизация", desc: "Данные медиатеки синхронизируются между вашими устройствами." },
  { icon: "⌁", title: "Распознавание песен", desc: "Узнайте, что играет на устройстве, за пару секунд прямо из поиска." },
  { icon: "✦", title: "Своя иконка приложения", desc: "Выберите другую иконку приложения на своём устройстве." },
  { icon: "☆", title: "Свой профиль", desc: "Рамка у аватара, баннер и стиль имени, которые видят все." },
  { icon: "⌂", title: "Свои комнаты", desc: "Создайте комнату, позовите друзей по коду и включайте музыку всем сразу." },
  { icon: "◌", title: "Чат сообщества", desc: "Отдельная комната чата для всех, у кого есть Plus, рядом с общей." },
  { icon: "☁", title: "Облачное хранилище", desc: "Слушайте музыку из папки, которую синхронизирует ваше облако." },
  { icon: "⬇", title: "Скачивание", desc: "Сохраняйте песни на устройство и слушайте их без интернета." }
];

const TOP_ARTISTS = [
  { name: "greyrock", time: "1 мин", cover: "" },
  { name: "madkid", time: "1 мин", cover: "" },
  { name: "tewiq", time: "1 мин", cover: "" },
  { name: "CUPSIZE", time: "1 мин", cover: "" }
];

const VEXA_ICONS = [
  { id: "classic", title: "Классика", bg: "#060607", v: "#ffffff" },
  { id: "inverse", title: "Инверсная", bg: "#f5f5f5", v: "#0b0b0c" },
  { id: "graphite", title: "Графит", bg: "#3a3a40", v: "#0b0b0c" }
];

function VexaIconPreview({ id, size = 48 }) {
  const ic = VEXA_ICONS.find(x => x.id === id) || VEXA_ICONS[0];
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" style={{ borderRadius: 10, display: "block", margin: "0 auto 6px" }}>
      <rect width="512" height="512" rx="112" fill={ic.bg}/>
      <path d="M140 122 Q160 108 186 108 L206 108 Q228 108 236 128 L256 290 L276 128 Q284 108 306 108 L326 108 Q352 108 372 122 L350 388 Q346 408 326 408 L296 408 Q280 408 274 392 Q256 356 238 392 Q232 408 216 408 L186 408 Q166 408 162 388 Z" fill={ic.v}/>
    </svg>
  );
}

function VexaSelect({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const current = options.find(o => o.value === value) || options[0];
  return (
    <div className="vselect" ref={ref}>
      <button type="button" className="vselect-btn" onClick={() => setOpen(v => !v)}>
        <span>{current.label}</span><span className="vselect-arrow" />
      </button>
      {open && (
        <div className="vselect-menu">
          {options.map(o => (
            <div key={o.value} className={"vselect-item" + (o.value === value ? " active" : "")} onClick={() => { onChange(o.value); setOpen(false); }}>
              {o.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("home");
  const [q, setQ] = useState("");
  const [wave, setWave] = useState([]);
  const [searchRes, setSearchRes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [repeat, setRepeat] = useState("off");
  const [shuffle, setShuffle] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [vol, setVol] = useState(80);
  const [showSettings, setShowSettings] = useState(false);
  const [settingsSection, setSettingsSection] = useState("profile");
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [photoPicker, setPhotoPicker] = useState(null);
  const [settings, setSettings] = useState({
    language: "ru", theme: "bw", style: "glass", radius: 18, glassBlur: 24,
    density: "normal", animations: true, shadows: true, noise: false,
    accent: "#ffffff", bwOnly: true, font: "system", fontScale: "100%",
    coverSize: "normal", coverRadius: 16, borders: true, backdrop: true,
    hover: true, compact: false, reduceMotion: false,
    plan: "plus", planLifetime: true, planUntil: null,
    profileName: "Сергей", username: "sergey", avatar: "", cover: "",
    bio: "", avatarFrame: "glow", nickColor: "#ffffff",
    appIcon: "classic", performance: "all"
  });
  const [draftSettings, setDraftSettings] = useState(settings);
  const avatarRef = useRef(null);
  const coverRef = useRef(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("vexa_settings") || "{}");
    if (Object.keys(s).length) setSettings(prev => ({ ...prev, ...s }));
  }, []);

  useEffect(() => {
    localStorage.setItem("vexa_settings", JSON.stringify(settings));
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.dataset.style = settings.style;
    document.documentElement.style.setProperty("--radius", settings.radius + "px");
    document.documentElement.style.setProperty("--glass-blur", settings.glassBlur + "px");
  }, [settings]);

  useEffect(() => { if (showSettings) setDraftSettings(settings); }, [showSettings, settings]);

  useEffect(() => {
    vexaApi.getWave().then(setWave).catch(() => {});
    vexaApi.getFavorites().then(setFavorites).catch(() => {});
  }, []);

  function toggleDraft(key) { setDraftSettings(s => ({ ...s, [key]: !s[key] })); }
  function applySettings() {
    setSettings(draftSettings);
    if (window.VexaIcon) window.VexaIcon.switchIcon(draftSettings.appIcon);
    setShowSettings(false);
  }

  function toBase64(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  async function handlePickedFile(e, field) {
    const f = e.target.files[0];
    if (!f) return;
    const b64 = await toBase64(f);
    if (showSettings) {
      setDraftSettings(s => ({ ...s, [field]: b64 }));
    } else {
      setSettings(s => ({ ...s, [field]: b64 }));
    }
    setPhotoPicker(null);
  }

  function fmt(sec) {
    if (!sec || !isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  const sections = [
    { id: "plus", title: "Подписка Plus", icon: <IconStar /> },
    { id: "appearance", title: "Внешний вид", icon: <IconMonitor /> },
    { id: "profile", title: "Профиль", icon: <IconUser /> },
    { id: "privacy", title: "Конфиденциальность", icon: <IconLock /> },
    { id: "about", title: "О программе", icon: <IconInfo /> },
  ];

  return (
    <div className={"app style-" + settings.style + " density-" + settings.density + (settings.noise ? " noise" : "") + (settings.reduceMotion ? " reduce-motion" : "")}>
      <header className="topbar">
        <div className="brand"><div className="logo-v">V</div><span className="ver">v1.0</span></div>
        <nav className="nav-icons desktop-only">
          <button className={tab === "home" ? "active" : ""} onClick={() => setTab("home")}><IconMonitor /></button>
          <button className={tab === "search" ? "active" : ""} onClick={() => setTab("search")}><IconSearch /></button>
          <button className={tab === "favorites" ? "active" : ""} onClick={() => setTab("favorites")}><IconHeart /></button>
          <button onClick={() => setShowSettings(true)}><IconSettings /></button>
        </nav>
        <div className="search-box"><IconSearch /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Поиск" /></div>
        <button className="profile-pill desktop-only" onClick={() => setTab("profile")}>
          <span className={"profile-pill-avatar frame-" + settings.avatarFrame}>
            {settings.avatar ? <img src={settings.avatar} alt="" /> : <IconUser />}
          </span>
          <span className="profile-pill-name">{settings.profileName || "Профиль"}</span>
        </button>
        <div className="top-right"><button onClick={() => setShowNotifications(v => !v)}><IconBell /></button></div>
      </header>

      <main className="content">
        {tab === "home" && (
          <section className="home-page">
            <h1>Мой поток</h1>
            <p>Настроен под вас</p>
            <div className="hero-cards">
              {wave.slice(0, 5).map((tr, i) => (
                <div key={tr.id} className="hero-card" onClick={() => setCurrent(tr)}>
                  {tr.cover ? <img src={tr.cover} alt="" /> : <div className="cover-placeholder">{tr.title?.[0] || "♪"}</div>}
                </div>
              ))}
            </div>
            <h3>Новые релизы</h3>
            <div className="release-row">
              {wave.slice(0, 6).map((tr, i) => (
                <div key={i} className="release-card" onClick={() => setCurrent(tr)}>
                  <div className="release-cover">{tr.cover ? <img src={tr.cover} alt="" /> : (tr.title?.[0] || "♪")}</div>
                  <div className="release-title">{tr.title}</div>
                  <div className="release-artist">{tr.artist}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "search" && (
          <section className="list-page">
            <h2>Поиск</h2>
            <ul className="track-list">
              {searchRes.map(tr => (
                <li key={tr.id} className="track-row">
                  <div className="track-info"><div className="track-title">{tr.title}</div><div className="track-artist">{tr.artist}</div></div>
                  <button onClick={() => setCurrent(tr)}><IconPlay /></button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tab === "favorites" && (
          <section className="list-page">
            <h2>Избранное</h2>
            <ul className="track-list">
              {favorites.map(tr => (
                <li key={tr.id} className="track-row">
                  <div className="track-info"><div className="track-title">{tr.title}</div><div className="track-artist">{tr.artist}</div></div>
                  <button onClick={() => setCurrent(tr)}><IconPlay /></button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tab === "profile" && (
          <section className="profile-page">
            <div className="profile-card">
              <div className="profile-cover" style={{ backgroundImage: settings.cover ? `url(${settings.cover})` : "none" }} onClick={() => setPhotoPicker({ field: "cover" })}>
                <div className="profile-cover-overlay" />
              </div>
              <div className="profile-head">
                <div className={"profile-avatar frame-" + settings.avatarFrame} onClick={() => setPhotoPicker({ field: "avatar" })}>
                  {settings.avatar ? <img src={settings.avatar} alt="" /> : <span>?</span>}
                </div>
                <div className="profile-meta">
                  <div className="profile-name-row">
                    <div className="profile-name" style={{ color: settings.nickColor }}>{settings.profileName}</div>
                    {settings.planLifetime && <span className="profile-badge">✦ Plus</span>}
                  </div>
                  <div className="profile-username">@{settings.username}</div>
                </div>
                <button className="profile-gear" onClick={() => { setSettingsSection("profile"); setShowSettings(true); }}><IconSettings /></button>
              </div>
              <div className="profile-bio">{settings.bio || "+ Добавьте пару слов о себе"}</div>
            </div>

            <h3 className="profile-section-title">Любимое</h3>
            <div className="profile-fav-card">
              <div className="profile-fav-icon"><IconMusic /></div>
              <div className="profile-fav-info">
                <div className="profile-fav-title">Что вы любите слушать?</div>
                <div className="profile-fav-desc">Выберите любимого исполнителя и до трёх песен — это первое, что видят другие.</div>
              </div>
              <button className="profile-btn">✎ Выбрать исполнителя</button>
              <button className="profile-btn">+ Добавить песню</button>
            </div>

            <h3 className="profile-section-title">В этом месяце</h3>
            <div className="profile-stats">
              <div className="profile-stat"><div className="profile-stat-icon">◔</div><div><div className="profile-stat-value">4 минуты</div><div className="profile-stat-label">Прослушано за месяц</div></div></div>
              <div className="profile-stat"><div className="profile-stat-icon">⌁</div><div><div className="profile-stat-value">4</div><div className="profile-stat-label">Прослушиваний</div></div></div>
              <div className="profile-stat"><div className="profile-stat-icon">◌</div><div><div className="profile-stat-value">0 дней</div><div className="profile-stat-label">Серия</div></div></div>
            </div>

            <div className="profile-artists">
              {TOP_ARTISTS.map((a, i) => (
                <div className="profile-artist" key={i}>
                  <div className="profile-artist-cover">{a.cover ? <img src={a.cover} alt="" /> : a.name[0].toUpperCase()}</div>
                  <div className="profile-artist-name">{i + 1} {a.name}</div>
                  <div className="profile-artist-time">{a.time}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="player">
        <div className="player-left" onClick={() => setTab("profile")} style={{ cursor: "pointer" }}>
          <div className="mini-cover">{current?.cover ? <img src={current.cover} alt="" /> : (current?.title?.[0] || "♪")}</div>
          <div className="mini-info">
            <div className="mini-title">{current?.title || "Ничего не играет"}</div>
            <div className="mini-artist">{current?.artist || "Vexa"}</div>
          </div>
        </div>
        <div className="player-center">
          <div className="player-buttons">
            <button onClick={() => setShuffle(s => !s)} className={shuffle ? "on" : ""}><IconShuffle /></button>
            <button><IconPrev /></button>
            <button className="play-main" onClick={() => setPlaying(p => !p)}>{playing ? <IconPause /> : <IconPlay />}</button>
            <button><IconNext /></button>
            <button onClick={() => setRepeat(r => r === "off" ? "all" : r === "all" ? "one" : "off")} className={"repeat-btn " + (repeat !== "off" ? "on" : "")}>
              <IconRepeat />{repeat === "one" && <span className="rep-one">1</span>}{repeat !== "off" && <span className="rep-dot" />}
            </button>
          </div>
          <div className="progress-row"><span>{fmt(progress)}</span><div className="progress-bar"><div className="progress-fill" style={{ width: duration ? `${(progress / duration) * 100}%` : "0%" }} /></div><span>{fmt(duration)}</span></div>
        </div>
        <div className="player-right">
          <button className="icon-btn"><IconList /></button>
          <button className="icon-btn"><IconSliders /></button>
          <button className="icon-btn"><IconVolume /></button>
          <input type="range" min="0" max="100" value={vol} onChange={e => setVol(Number(e.target.value))} className="volume" style={{ "--val": vol + "%" }} />
        </div>
      </footer>

      <nav className="mobile-nav">
        <button className={tab === "home" ? "active" : ""} onClick={() => setTab("home")}><IconMonitor /></button>
        <button className={tab === "search" ? "active" : ""} onClick={() => setTab("search")}><IconSearch /></button>
        <button className={tab === "favorites" ? "active" : ""} onClick={() => setTab("favorites")}><IconHeart /></button>
        <button className="mobile-profile" onClick={() => setTab("profile")}>
          <div className={"mobile-avatar frame-" + settings.avatarFrame}>
            {settings.avatar ? <img src={settings.avatar} alt="" /> : <IconUser />}
          </div>
          <span className="mobile-nick">{settings.profileName}</span>
        </button>
        <button className={showSettings ? "active" : ""} onClick={() => setShowSettings(true)}><IconSettings /></button>
      </nav>

      {photoPicker && (
        <div className="modal-overlay" onClick={() => setPhotoPicker(null)}>
          <div className="photo-picker" onClick={e => e.stopPropagation()}>
            <h3>Выберите откуда взять фото</h3>
            <button onClick={() => { avatarRef.current.click(); }}>📁 Галерея</button>
            <button onClick={() => { cameraRef.current.click(); }}>📷 Сфотографироваться</button>
            <button onClick={() => setPhotoPicker(null)}>Отмена</button>
            <input
              ref={photoPicker.field === "cover" ? coverRef : avatarRef}
              type="file"
              accept="image/*"
              hidden
              onChange={e => handlePickedFile(e, photoPicker.field)}
            />
            <input
              ref={cameraRef}
              type="file"
              accept="image/*"
              capture="user"
              hidden
              onChange={e => handlePickedFile(e, photoPicker.field)}
            />
          </div>
        </div>
      )}

      {showSettings && (
        <div className="modal-overlay" onClick={() => setShowSettings(false)}>
          <div className="modal-settings" onClick={e => e.stopPropagation()}>
            <div className="ms-side">
              <div className="ms-title">Настройки</div>
              <input className="ms-search" placeholder="Найти настройку" />
              {sections.map(s => (
                <div key={s.id} className={"ms-item " + (settingsSection === s.id ? "active" : "")} onClick={() => setSettingsSection(s.id)}>
                  <span className="ms-icon">{s.icon}</span><span>{s.title}</span>
                </div>
              ))}
            </div>
            <div className="ms-main">
              <button className="ms-close" onClick={() => setShowSettings(false)}>✕</button>

              {settingsSection === "plus" && (
                <>
                  <h2>Подписка Plus</h2>
                  <div className="plus-header">
                    <div>
                      <div className="plus-small">Vexa Plus подключён</div>
                      <div className="plus-big">Plus навсегда</div>
                      <div className="plus-date">Пожизненный доступ активен</div>
                    </div>
                    <div className="plus-actions"><button className="plus-btn ghost">🎁 Подарить</button></div>
                  </div>
                  <div className="plus-section">
                    <div className="plus-section-head"><span>Что даёт Plus</span><span className="plus-tag">✦ Plus</span></div>
                    <div className="plus-grid">
                      {PLUS_ITEMS.map((it, i) => (
                        <div className="plus-item" key={i}>
                          <div className="plus-item-icon">{it.icon}</div>
                          <div><div className="plus-item-title">{it.title}</div><div className="plus-item-desc">{it.desc}</div></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {settingsSection === "appearance" && (
                <>
                  <h2>Внешний вид</h2>
                  <div className="ms-card">
                    <div className="ms-row"><div>Стиль интерфейса</div>
                      <VexaSelect value={draftSettings.style} onChange={(v) => setDraftSettings(s => ({ ...s, style: v }))} options={[{ value: "glass", label: "Жидкое стекло" }, { value: "neumorph", label: "Неоморфизм" }, { value: "matte", label: "Матовый" }, { value: "minimal", label: "Минимал" }, { value: "retro", label: "Ретро" }]} />
                    </div>
                    <div className="ms-row"><div>Скругление углов</div><input type="range" min="0" max="30" value={draftSettings.radius} onChange={e => setDraftSettings(s => ({ ...s, radius: Number(e.target.value) }))} /></div>
                    <div className="ms-row"><div>Прозрачность стекла</div><input type="range" min="0" max="40" value={draftSettings.glassBlur} onChange={e => setDraftSettings(s => ({ ...s, glassBlur: Number(e.target.value) }))} /></div>
                    <div className="ms-row"><div>Плотность</div>
                      <VexaSelect value={draftSettings.density} onChange={(v) => setDraftSettings(s => ({ ...s, density: v }))} options={[{ value: "compact", label: "Плотная" }, { value: "normal", label: "Обычная" }, { value: "spacious", label: "Просторная" }]} />
                    </div>
                    <div className="ms-row"><div>Анимации</div><div className={"t-track " + (draftSettings.animations ? "on" : "")} onClick={() => toggleDraft("animations")}><div className="t-knob" /></div></div>
                    <div className="ms-row"><div>Тени и подсветка</div><div className={"t-track " + (draftSettings.shadows ? "on" : "")} onClick={() => toggleDraft("shadows")}><div className="t-knob" /></div></div>
                    <div className="ms-row"><div>Зерно / шум</div><div className={"t-track " + (draftSettings.noise ? "on" : "")} onClick={() => toggleDraft("noise")}><div className="t-knob" /></div></div>
                    <div className="ms-row"><div>Только чёрно-белое</div><div className={"t-track " + (draftSettings.bwOnly ? "on" : "")} onClick={() => toggleDraft("bwOnly")}><div className="t-knob" /></div></div>
                    <div className="ms-row"><div>Акцентный цвет</div><input type="color" value={draftSettings.accent} onChange={e => setDraftSettings(s => ({ ...s, accent: e.target.value }))} /></div>
                    <div className="ms-section-title">Иконка приложения</div>
                    <div className="icon-grid">
                      {VEXA_ICONS.map(ic => (
                        <div key={ic.id} className={"icon-card " + (draftSettings.appIcon === ic.id ? "active" : "")} onClick={() => setDraftSettings(s => ({ ...s, appIcon: ic.id }))}>
                          <VexaIconPreview id={ic.id} />
                          <div className="icon-name">{ic.title}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {settingsSection === "profile" && (
                <>
                  <h2>Профиль</h2>
                  <div className="ms-card">
                    <div className="profile-cover" style={{ backgroundImage: draftSettings.cover ? `url(${draftSettings.cover})` : "none" }} onClick={() => setPhotoPicker({ field: "cover" })}>
                      <button>Сменить обложку</button>
                    </div>
                    <div className={"profile-avatar frame-" + draftSettings.avatarFrame} onClick={() => setPhotoPicker({ field: "avatar" })}>
                      {draftSettings.avatar ? <img src={draftSettings.avatar} alt="" /> : <span>?</span>}
                      <button>Сменить аватар</button>
                    </div>
                    <div className="ms-row"><div>Имя</div><input value={draftSettings.profileName} onChange={e => setDraftSettings(s => ({ ...s, profileName: e.target.value }))} /></div>
                    <div className="ms-row"><div>@username</div><input value={draftSettings.username} onChange={e => setDraftSettings(s => ({ ...s, username: e.target.value }))} /></div>
                    <div className="ms-row"><div>О себе</div><input value={draftSettings.bio} onChange={e => setDraftSettings(s => ({ ...s, bio: e.target.value }))} /></div>
                    <div className="ms-row"><div>Цвет ника</div><input type="color" value={draftSettings.nickColor} onChange={e => setDraftSettings(s => ({ ...s, nickColor: e.target.value }))} /></div>
                    <div className="ms-row"><div>Рамка аватарки</div>
                      <VexaSelect value={draftSettings.avatarFrame} onChange={(v) => setDraftSettings(s => ({ ...s, avatarFrame: v }))} options={[{ value: "none", label: "Без рамки" }, { value: "white", label: "Белая" }, { value: "double", label: "Двойная" }, { value: "glow", label: "Светящаяся" }, { value: "star", label: "Звёздная" }]} />
                    </div>
                  </div>
                </>
              )}

              {settingsSection === "privacy" && (
                <>
                  <h2>Конфиденциальность</h2>
                  <div className="ms-card"><div className="ms-row"><div>Аналитика</div><span className="badge">выкл</span></div></div>
                </>
              )}

              {settingsSection === "about" && (
                <>
                  <h2>О программе</h2>
                  <div className="ms-card"><div className="ms-row"><div>Vexa</div><span className="badge">v1.0</span></div></div>
                </>
              )}

              <button type="button" className="ms-apply" onClick={applySettings}>Применить</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}