import { useState, useEffect, } from "react";
import banner from "./assets/banner.png";

const GAMES = [
    { id: "ml", name: "Mobile Legends", emoji: "🗡️", price: "ab Rp 19.000", tag: "POPULER", tagType: "pop" },
    { id: "ff", name: "Free Fire", emoji: "🔥", price: "ab Rp 15.000", tag: "HOT", tagType: "hot" },
    { id: "pubg", name: "PUBG Mobile", emoji: "🪖", price: "ab Rp 15.000", tag: "", tagType: "" },
    { id: "genshin", name: "Genshin Impact", emoji: "⚔️", price: "ab Rp 15.000", tag: "", tagType: "" },
    { id: "val", name: "Valorant", emoji: "💎", price: "ab Rp 50.000", tag: "BARU", tagType: "new" },
    { id: "honkai", name: "Honkai Star Rail", emoji: "🌟", price: "ab Rp 15.000", tag: "", tagType: "" },
];

const GAME_ROWS = [
    { label: "Battle & Survival", color1: "#1a54c8", color2: "#0ea5e9", games: GAMES.slice(0, 3) },
    { label: "RPG & Tactical", color1: "#7c3aed", color2: "#ec4899", games: GAMES.slice(3, 6) },
];

const PROMOS = [
    { pct: 10, code: "NEWUSER", desc: "Diskon 10% untuk pengguna baru — berlaku untuk semua top up pertama.", expiry: "📅 Berlaku hingga 30 Jun 2026", color1: "#2a6de8", color2: "#0ea5e9", pctColor: "#2a6de8" },
    { pct: 50, code: "FLASH50", desc: "Flash sale! Diskon 50% terbatas — semua top up Diamond & UC.", expiry: "⚡ Flash Sale — Hari ini saja!", color1: "#f59e0b", color2: "#ef4444", pctColor: "#ef4444" },
    { pct: 25, code: "MLBB25", desc: "Diskon 25% khusus top up Mobile Legends — Diamonds lebih hemat!", expiry: "📅 Berlaku hingga 15 Jun 2026", color1: "#8b5cf6", color2: "#ec4899", pctColor: "#8b5cf6" },
    { pct: 15, code: "WEEKEND15", desc: "Diskon 15% setiap Sabtu & Minggu — nikmati weekend gaming lebih hemat.", expiry: "🎰 Berlaku setiap Sabtu & Minggu", color1: "#10b981", color2: "#06b6d4", pctColor: "#10b981" },
];

const REVIEWS = [
    { initial: "R", name: "RizkyGamer_", game: "Mobile Legends", rating: 5, text: "Cepet banget prosesnya, diamond langsung masuk dalam 2 menit! Sudah 10x order di sini. Recommended banget!", avatarColor: "linear-gradient(135deg,#2a6de8,#0ea5e9)" },
    { initial: "V", name: "ViperValorant", game: "Valorant", rating: 5, text: "Joki ranknya profesional banget, naik dari Gold ke Platinum cuma dalam sehari. Akun aman, ga kena suspend!", avatarColor: "linear-gradient(135deg,#ef4444,#f97316)" },
    { initial: "F", name: "FFBossku", game: "Free Fire", rating: 4, text: "Harga murah dibanding tempat lain, proses cepat, dan CS-nya responsif. Pake kode WEEKEND15 makin hemat!", avatarColor: "linear-gradient(135deg,#f59e0b,#ef4444)" },
    { initial: "P", name: "PUBGKing99", game: "PUBG Mobile", rating: 5, text: "Sudah 5x order di sini, selalu memuaskan. CS juga ramah & fast response. Top up UC paling murah!", avatarColor: "linear-gradient(135deg,#8b5cf6,#3b82f6)" },
];

const JOKI_LIST = [
    { emoji: "🗡️", name: "Mobile Legends", range: "Warrior → Mythic", price: "ab Rp 25.000" },
    { emoji: "💎", name: "Valorant", range: "Iron → Radiant", price: "ab Rp 50.000" },
    { emoji: "🪖", name: "PUBG Mobile", range: "Bronze → Ace", price: "ab Rp 30.000" },
    { emoji: "🔥", name: "Free Fire", range: "Bronze → Grandmaster", price: "ab Rp 20.000" },
];

// ── COUNTDOWN ──
function useCountdown(ms) {
    const [left, setLeft] = useState(ms);
    useEffect(() => {
        const id = setInterval(() => setLeft(p => Math.max(0, p - 1000)), 1000);
        return () => clearInterval(id);
    }, []);
    const h = String(Math.floor(left / 3600000)).padStart(2, "0");
    const m = String(Math.floor((left % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");
    return { h, m, s };
}

// ── SCROLL REVEAL ──
function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll(".lp-reveal");
        const obs = new IntersectionObserver(
            (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("lp-visible"); obs.unobserve(e.target); } }),
            { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
        );
        els.forEach(el => obs.observe(el));
        return () => obs.disconnect();
    }, []);
}

export default function LandingPage({ setPage }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [copied, setCopied] = useState(null);
    const { h, m, s } = useCountdown(6 * 3600 * 1000);

    useReveal();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const copyCode = (code) => {
        navigator.clipboard.writeText(code).catch(() => { });
        setCopied(code);
        setTimeout(() => setCopied(null), 2000);
    };

    const goApp = () => setPage("home");

    const tagStyle = (type) => {
        if (type === "hot") return { background: "#fee2e2", color: "#dc2626" };
        if (type === "new") return { background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" };
        if (type === "pop") return { background: "#fef3c7", color: "#d97706" };
        return {};
    };

    return (
        <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#1e293b", overflowX: "hidden" }}>

            {/* ── CSS ── */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
        *{box-sizing:border-box;}
        @keyframes lpFloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
        @keyframes lpFloatB{0%,100%{transform:translateY(0);}50%{transform:translateY(-7px);}}
        @keyframes lpBlob{0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%;}50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;}}
        @keyframes lpTicker{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}
        @keyframes lpPulse{0%,100%{opacity:1;}50%{opacity:.5;}}
        @keyframes lpFadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
        @keyframes lpBadge{0%{transform:scale(.8);opacity:0;}70%{transform:scale(1.06);}100%{transform:scale(1);opacity:1;}}
        @keyframes heroOrb{0%,100%{transform:translate(0,0) scale(1);}33%{transform:translate(30px,-20px) scale(1.05);}66%{transform:translate(-20px,15px) scale(.96);}}
        @keyframes heroDot{0%,100%{opacity:.4;}50%{opacity:.9;}}
        @keyframes gameGlow{0%,100%{box-shadow:0 0 0 0 rgba(42,109,232,0);}50%{box-shadow:0 0 18px 4px rgba(42,109,232,.12);}}
        .lp-reveal{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1);}
        .lp-visible{opacity:1!important;transform:translateY(0)!important;}
        .lp-d1{transition-delay:.1s!important;}
        .lp-d2{transition-delay:.2s!important;}
        .lp-d3{transition-delay:.3s!important;}
        .lp-d4{transition-delay:.4s!important;}
        .lp-nav-link{background:transparent;border:none;padding:8px 16px;border-radius:8px;font-size:14px;font-weight:500;color:#475569;cursor:pointer;text-decoration:none;transition:color .2s,background .2s;font-family:'DM Sans',sans-serif;}
        .lp-nav-link:hover{color:#2a6de8;background:#eff6ff;}
        .lp-game-card{background:#fff;border-radius:12px;padding:24px 12px;text-align:center;cursor:pointer;position:relative;overflow:hidden;transition:transform .25s,background .25s;}
        .lp-game-card:hover{transform:translateY(-4px);background:#f0f7ff;}
        .lp-feature-card{background:#f8fafc;border:1px solid #e2e8f0;border-radius:24px;padding:36px 28px;position:relative;overflow:hidden;transition:border-color .3s,box-shadow .3s;}
        .lp-feature-card:hover{border-color:#93c5fd;box-shadow:0 4px 16px rgba(42,109,232,.12);}
        .lp-joki-item{display:flex;align-items:center;gap:14px;padding:16px 20px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);border-radius:14px;cursor:pointer;transition:background .2s,border-color .2s;}
        .lp-joki-item:hover{background:rgba(255,255,255,.11);border-color:rgba(255,255,255,.22);}
        .lp-promo-card{background:#fff;border:1px solid #e2e8f0;border-radius:24px;overflow:hidden;display:flex;transition:transform .25s,box-shadow .25s;}
        .lp-promo-card:hover{transform:translateY(-4px);box-shadow:0 12px 40px rgba(42,109,232,.14);}
        .lp-review-card{background:#f8fafc;border:1px solid #e2e8f0;border-radius:24px;padding:28px;transition:border-color .25s,box-shadow .25s;}
        .lp-review-card:hover{border-color:#bfdbfe;box-shadow:0 4px 16px rgba(42,109,232,.10);}
        .lp-btn-primary{padding:14px 30px;border-radius:14px;background:linear-gradient(135deg,#1a54c8,#0ea5e9);color:#fff;font-size:15px;font-weight:600;border:none;cursor:pointer;box-shadow:0 6px 24px rgba(42,109,232,.38);transition:transform .2s,box-shadow .2s;display:inline-flex;align-items:center;gap:8px;font-family:'DM Sans',sans-serif;}
        .lp-btn-primary:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(42,109,232,.48);}
        .lp-btn-secondary{padding:14px 30px;border-radius:14px;background:#fff;color:#1d4ed8;font-size:15px;font-weight:600;border:2px solid #bfdbfe;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:8px;font-family:'DM Sans',sans-serif;}
        .lp-btn-secondary:hover{border-color:#93c5fd;background:#eff6ff;}
        .lp-copy-btn{padding:8px 16px;border-radius:8px;border:none;color:#fff;font-size:12px;font-weight:700;cursor:pointer;transition:opacity .2s,transform .15s;font-family:'DM Sans',sans-serif;}
        .lp-copy-btn:hover{transform:scale(1.04);}
        .lp-copy-btn:active{transform:scale(.97);}
        .lp-float-card{background:#fff;border:1px solid #dbeafe;border-radius:14px;padding:18px 22px;box-shadow:0 4px 16px rgba(42,109,232,.12);display:flex;align-items:center;gap:13px;min-width:160px;}
        .lp-float-1{animation:lpFloat 6s ease-in-out infinite;}
        .lp-float-2{animation:lpFloatB 7s ease-in-out infinite;animation-delay:-1.5s;}
        .lp-float-3{animation:lpFloat 5.5s ease-in-out infinite;animation-delay:-3s;}
        .lp-float-4{animation:lpFloatB 6.5s ease-in-out infinite;animation-delay:-4.5s;}
        .lp-footer-link{display:block;font-size:14px;color:rgba(255,255,255,.4);text-decoration:none;margin-bottom:10px;transition:color .2s;cursor:pointer;background:none;border:none;text-align:left;font-family:'DM Sans',sans-serif;}
        .lp-footer-link:hover{color:#93c5fd;}
        .lp-game-row-box{border-radius:20px;overflow:hidden;transition:box-shadow .3s;}
        .lp-game-row-box:hover{box-shadow:0 8px 32px rgba(42,109,232,.12);}
        @media(max-width:768px){
          .lp-hide-mob{display:none!important;}
          .lp-show-mob{display:flex!important;}
          .lp-grid-3{grid-template-columns:1fr!important;}
          .lp-grid-2{grid-template-columns:1fr!important;}
          .lp-stats-grid{grid-template-columns:repeat(2,1fr)!important;}
          .lp-games-grid{grid-template-columns:repeat(3,1fr)!important;}
          .lp-footer-grid{grid-template-columns:1fr 1fr!important;}
          .lp-joki-grid{grid-template-columns:1fr!important;}
          .lp-joki-visual{display:none!important;}
          .lp-hero-h1{font-size:clamp(36px,9vw,88px)!important;}
          .lp-hero-banner-text{font-size:clamp(28px,7vw,60px)!important;}
          .lp-stat-item{padding:32px 16px!important;}
        }
        @media(max-width:480px){
          .lp-games-grid{grid-template-columns:repeat(2,1fr)!important;}
          .lp-footer-grid{grid-template-columns:1fr!important;}
        }
      `}</style>

            {/* ── NAVBAR ── */}
            <nav style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
                height: 68, padding: "0 32px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                background: "rgba(255,255,255,.88)", backdropFilter: "blur(20px)",
                borderBottom: "1px solid rgba(42,109,232,.10)",
                boxShadow: scrolled ? "0 2px 24px rgba(42,109,232,.10)" : "none",
                transition: "box-shadow .3s"
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={goApp}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#1a54c8,#0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: "0 4px 12px rgba(42,109,232,.35)" }}>⚡</div>
                    <div>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 800, color: "#0c2660", letterSpacing: .5, lineHeight: 1 }}>TopUp</div>
                        <div style={{ fontSize: 10, fontWeight: 600, color: "#4d8df5", letterSpacing: 2, textTransform: "uppercase" }}>&amp; Joki ID</div>
                    </div>
                </div>
                <div className="lp-hide-mob" style={{ display: "flex", gap: 2 }}>
                    {[["#games", "Game"], ["#cara-kerja", "Cara Kerja"], ["#joki", "Joki"], ["#promo", "Promo"], ["#ulasan", "Ulasan"]].map(([href, label]) => (
                        <a key={href} href={href} className="lp-nav-link">{label}</a>
                    ))}
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <button className="lp-nav-link lp-hide-mob" onClick={goApp}>Masuk ke App</button>
                    <button className="lp-btn-primary lp-hide-mob" style={{ padding: "9px 20px", fontSize: 13 }} onClick={goApp}>Mulai Sekarang →</button>
                    <button className="lp-show-mob" onClick={() => setMobileOpen(!mobileOpen)} style={{ display: "none", background: "none", border: "1px solid #e2e8f0", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 18, color: "#0c2660" }}>
                        {mobileOpen ? "✕" : "☰"}
                    </button>
                </div>
            </nav>

            {/* ── MOBILE MENU ── */}
            {mobileOpen && (
                <div style={{ position: "fixed", inset: 0, zIndex: 999, background: "#fff", display: "flex", flexDirection: "column", padding: "100px 32px 40px", gap: 8, animation: "lpFadeUp .2s ease" }}>
                    {[["#games", "🎮 Game"], ["#cara-kerja", "📖 Cara Kerja"], ["#joki", "🏆 Joki"], ["#promo", "🎁 Promo"], ["#ulasan", "⭐ Ulasan"]].map(([href, label]) => (
                        <a key={href} href={href} onClick={() => setMobileOpen(false)} style={{ padding: "14px 18px", borderRadius: 14, fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#0c2660", textDecoration: "none", transition: "background .2s" }} onMouseEnter={e => e.currentTarget.style.background = "#eff6ff"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>{label}</a>
                    ))}
                    <button className="lp-btn-primary" style={{ marginTop: 16, justifyContent: "center" }} onClick={() => { setMobileOpen(false); goApp(); }}>⚡ Buka Aplikasi</button>
                </div>
            )}

            {/* ── HERO — menggunakan banner.png sebagai background ── */}
            <section id="home" style={{
                minHeight: "100vh",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
            }}>
                {/* Gambar banner.png sebagai background penuh */}
                <div style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url(${banner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center center",
                    backgroundRepeat: "no-repeat",
                    zIndex: 0,
                }} />

                {/* Overlay gelap agar teks tetap terbaca */}
                <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(135deg, rgba(4,18,46,0.70) 0%, rgba(12,38,96,0.50) 50%, rgba(0,0,0,0.30) 100%)",
                    zIndex: 1,
                }} />

                {/* Dot dekoratif */}
                <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 2 }}>
                    {[
                        { top: "15%", left: "8%", size: 6 }, { top: "30%", left: "20%", size: 4 },
                        { top: "60%", left: "5%", size: 5 }, { top: "75%", left: "25%", size: 3 },
                        { top: "20%", right: "10%", size: 5 }, { top: "45%", right: "8%", size: 4 },
                        { top: "70%", right: "18%", size: 6 }, { top: "85%", right: "35%", size: 3 },
                    ].map((d, i) => (
                        <div key={i} style={{ position: "absolute", width: d.size, height: d.size, borderRadius: "50%", background: "#93c5fd", top: d.top, left: d.left, right: d.right, animation: `heroDot ${2.5 + i * 0.4}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }} />
                    ))}
                </div>

                {/* Konten hero di atas gambar */}
                <div style={{ position: "relative", zIndex: 3, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 32px 80px" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 18px", borderRadius: 99, background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.25)", fontSize: 13, fontWeight: 600, color: "#93c5fd", marginBottom: 28, animation: "lpFadeUp .6s .2s both" }}>
                        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#34d399", animation: "lpPulse 1.5s infinite" }} />
                        Platform Gaming Terpercaya #1 Indonesia
                    </div>

                    <h1 className="lp-hero-banner-text" style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(42px,6.5vw,88px)", fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, textAlign: "center", animation: "lpFadeUp .8s .3s both", marginBottom: 0, color: "#fff" }}>
                        <div>Top Up &amp; Joki</div>
                        <div style={{ background: "linear-gradient(135deg,#93c5fd 0%,#38bdf8 50%,#67e8f9 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Game Favoritmu</div>
                    </h1>

                    <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(15px,1.8vw,18px)", color: "rgba(255,255,255,.88)", maxWidth: 520, margin: "22px auto 40px", lineHeight: 1.75, textAlign: "center", animation: "lpFadeUp .8s .45s both" }}>
                        Top up diamond, UC, VP &amp; item game lainnya dengan harga terbaik. Atau boost rank bareng joki profesional — cepat, aman, dijamin!
                    </p>

                    <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", animation: "lpFadeUp .8s .55s both" }}>
                        <button style={{ padding: "14px 30px", borderRadius: 14, background: "#fff", color: "#0c2660", fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", boxShadow: "0 6px 24px rgba(0,0,0,.30)", transition: "transform .2s,box-shadow .2s", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'DM Sans',sans-serif" }} onClick={goApp} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>⚡ Top Up Sekarang</button>
                        <button style={{ padding: "14px 30px", borderRadius: 14, background: "transparent", color: "#fff", fontSize: 15, fontWeight: 600, border: "2px solid rgba(255,255,255,.50)", cursor: "pointer", transition: "all .2s", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'DM Sans',sans-serif" }} onClick={goApp} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.9)"; e.currentTarget.style.background = "rgba(255,255,255,.12)"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.50)"; e.currentTarget.style.background = "transparent"; }}>🎮 Lihat Paket Joki</button>
                    </div>

                    <div style={{ marginTop: 64, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", animation: "lpFadeUp .9s .65s both" }}>
                        {[
                            { emoji: "🗡️", name: "Mobile Legends", price: "ab Rp 19rb", cls: "lp-float-1" },
                            { emoji: "🔥", name: "Free Fire", price: "ab Rp 15rb", cls: "lp-float-2" },
                            { emoji: "💎", name: "Valorant", price: "ab Rp 50rb", cls: "lp-float-3" },
                            { emoji: "🌟", name: "Honkai SR", price: "ab Rp 15rb", cls: "lp-float-4" },
                        ].map(fc => (
                            <div key={fc.name} className={fc.cls} style={{ background: "rgba(255,255,255,.13)", border: "1px solid rgba(255,255,255,.25)", backdropFilter: "blur(12px)", borderRadius: 14, padding: "12px 18px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={goApp}>
                                <span style={{ fontSize: 22 }}>{fc.emoji}</span>
                                <div>
                                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{fc.name}</div>
                                    <div style={{ fontSize: 11, color: "#93c5fd", marginTop: 3 }}>{fc.price}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: 52, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, animation: "lpFadeUp 1s .9s both" }}>
                        <div style={{ fontSize: 12, color: "rgba(255,255,255,.4)", letterSpacing: 2, textTransform: "uppercase" }}>Scroll</div>
                        <div style={{ width: 1, height: 36, background: "linear-gradient(to bottom,rgba(255,255,255,.4),transparent)" }} />
                    </div>
                </div>
            </section>

            {/* ── TICKER ── */}
            <div style={{ background: "linear-gradient(90deg,#0c2660,#1a54c8)", padding: "12px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
                <div style={{ display: "inline-block", animation: "lpTicker 22s linear infinite" }}>
                    {[...Array(2)].map((_, i) => (
                        <span key={i}>
                            {[["⚡", "FLASH SALE 50%", "· Kode: FLASH50"], ["🎮", "Top Up ML, FF, PUBG, Valorant, Genshin", ""], ["🏆", "Joki Rank", "Profesional Bersertifikat"], ["✅", "Proses Otomatis", "1–5 Menit"], ["💬", "CS Online", "24/7"], ["🎁", "Daftar & Dapat Diskon", "10%"]].map(([ico, bold, rest], j) => (
                                <span key={j} style={{ fontSize: 13, fontWeight: 500, color: "#93c5fd", letterSpacing: .5, padding: "0 28px" }}>
                                    {ico} <span style={{ color: "#fff", fontWeight: 700 }}>{bold}</span> {rest}
                                </span>
                            ))}
                        </span>
                    ))}
                </div>
            </div>

            {/* ── STATS ── */}
            <section style={{ background: "#04122e", padding: "72px 32px" }}>
                <div style={{ maxWidth: 1120, margin: "0 auto" }}>
                    <div className="lp-stats-grid lp-reveal" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(255,255,255,.07)", borderRadius: 24, overflow: "hidden", marginBottom: 1 }}>
                        {[
                            { ico: "⚡", val: "50K+", lbl: "Total Transaksi" },
                            { ico: "👾", val: "12K+", lbl: "Pengguna Aktif" },
                            { ico: "🎮", val: "20+", lbl: "Game Tersedia" },
                            { ico: "⭐", val: "4.9★", lbl: `Rating (${REVIEWS.length * 1200}+ Ulasan)` },
                        ].map(item => (
                            <div key={item.lbl} className="lp-stat-item" style={{ padding: "44px 32px", textAlign: "center", background: "#04122e" }}>
                                <div style={{ fontSize: 28, marginBottom: 14 }}>{item.ico}</div>
                                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,3.5vw,48px)", fontWeight: 800, lineHeight: 1, letterSpacing: -2, background: "linear-gradient(135deg,#fff,#93c5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{item.val}</div>
                                <div style={{ fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,.4)", marginTop: 8, letterSpacing: .5 }}>{item.lbl}</div>
                            </div>
                        ))}
                    </div>

                    <div className="lp-reveal lp-d2" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "rgba(255,255,255,.05)", borderRadius: 20, overflow: "hidden", marginTop: 1 }}>
                        {[
                            { ico: "💎", label: "Top Up Diamond & UC", range: "Rp 15.000 – Rp 1.560.000", note: "≈ 50 Diamond (Rp 15rb) hingga 5.000+ Diamond / 1.800 UC" },
                            { ico: "🏆", label: "Joki Rank", range: "Rp 20.000 – Rp 600.000", note: "Dari Warrior hingga Mythic, Bronze sampai Radiant / Ace" },
                            { ico: "🎁", label: "Hemat dengan Promo", range: "Diskon 10% – 50%", note: "Gunakan kode voucher saat checkout" },
                        ].map(r => (
                            <div key={r.label} style={{ padding: "28px 28px", background: "#061428", display: "flex", alignItems: "center", gap: 16 }}>
                                <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(42,109,232,.18)", border: "1px solid rgba(42,109,232,.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{r.ico}</div>
                                <div>
                                    <div style={{ fontSize: 12, color: "rgba(255,255,255,.35)", marginBottom: 4, letterSpacing: .5 }}>{r.label}</div>
                                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 800, color: "#93c5fd", letterSpacing: -0.5 }}>{r.range}</div>
                                    <div style={{ fontSize: 11, color: "rgba(255,255,255,.25)", marginTop: 3 }}>{r.note}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── GAMES ── */}
            <section id="games" style={{ background: "#f8fafc", padding: "96px 32px" }}>
                <div style={{ maxWidth: 1120, margin: "0 auto" }}>
                    <div className="lp-reveal" style={{ marginBottom: 52 }}>
                        <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#2a6de8", background: "#eff6ff", border: "1px solid #bfdbfe", padding: "5px 14px", borderRadius: 99, marginBottom: 16 }}>Game Tersedia</div>
                        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1, color: "#04122e", marginBottom: 10 }}>Top Up 20+ Game <span style={{ background: "linear-gradient(135deg,#1a54c8,#0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Populer</span></h2>
                        <p style={{ fontSize: 16, color: "#475569" }}>Harga kompetitif, proses instan, dijamin aman untuk semua game favoritmu.</p>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        {GAME_ROWS.map((row, ri) => (
                            <div key={row.label} className={`lp-game-row-box lp-reveal lp-d${ri + 1}`} style={{ border: `2px solid`, borderColor: ri === 0 ? "#bfdbfe" : "#ddd6fe", borderRadius: 20, overflow: "hidden" }}>
                                <div style={{ padding: "14px 24px", background: ri === 0 ? "linear-gradient(135deg,#eff6ff,#dbeafe)" : "linear-gradient(135deg,#faf5ff,#ede9fe)", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${ri === 0 ? "#bfdbfe" : "#ddd6fe"}` }}>
                                    <div style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg,${row.color1},${row.color2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>
                                        {ri === 0 ? "⚔️" : "✨"}
                                    </div>
                                    <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: ri === 0 ? "#1a54c8" : "#7c3aed", letterSpacing: .5 }}>{row.label}</span>
                                    <span style={{ marginLeft: "auto", fontSize: 12, color: ri === 0 ? "#93c5fd" : "#c4b5fd", fontWeight: 500 }}>3 game tersedia</span>
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 0, background: "#fff" }}>
                                    {row.games.map((g, gi) => (
                                        <div key={g.id} className="lp-game-card" onClick={goApp} style={{ borderRight: gi < 2 ? `1px solid ${ri === 0 ? "#e0eeff" : "#ede9fe"}` : "none", borderRadius: 0, padding: "36px 20px" }}>
                                            {g.tag && (
                                                <div style={{ position: "absolute", top: 12, right: 12, fontSize: 9, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase", padding: "3px 8px", borderRadius: 99, ...tagStyle(g.tagType) }}>{g.tag}</div>
                                            )}
                                            <div style={{ fontSize: 52, display: "block", marginBottom: 14 }}>{g.emoji}</div>
                                            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: "#0c2660", marginBottom: 5 }}>{g.name}</div>
                                            <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 14 }}>{g.price}</div>
                                            <div style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 99, background: ri === 0 ? "#eff6ff" : "#faf5ff", border: `1px solid ${ri === 0 ? "#bfdbfe" : "#ddd6fe"}`, fontSize: 11, fontWeight: 700, color: ri === 0 ? "#2a6de8" : "#7c3aed", cursor: "pointer" }}>
                                                Top Up →
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CARA KERJA ── */}
            <section id="cara-kerja" style={{ background: "#fff", padding: "96px 32px" }}>
                <div style={{ maxWidth: 1120, margin: "0 auto" }}>
                    <div className="lp-reveal" style={{ textAlign: "center", marginBottom: 56 }}>
                        <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#2a6de8", background: "#eff6ff", border: "1px solid #bfdbfe", padding: "5px 14px", borderRadius: 99, marginBottom: 16 }}>Cara Kerja</div>
                        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1, color: "#04122e", marginBottom: 10 }}>Mudah, Cepat, <span style={{ background: "linear-gradient(135deg,#1a54c8,#0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Terpercaya</span></h2>
                        <p style={{ fontSize: 16, color: "#475569" }}>Top up game & joki rank dalam 3 langkah simpel tanpa ribet.</p>
                    </div>
                    <div className="lp-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
                        {[
                            { n: "01", icon: "🎮", title: "Pilih Game & Paket", desc: "Pilih game favoritmu dan nominal top up yang sesuai. 6 paket tersedia untuk setiap game dengan harga transparan." },
                            { n: "02", icon: "💳", title: "Masukkan ID & Bayar", desc: "Masukkan User ID game kamu lalu pilih metode pembayaran. QRIS, GoPay, OVO, DANA, transfer bank — semua tersedia." },
                            { n: "03", icon: "⚡", title: "Item Langsung Masuk", desc: "Proses otomatis 1–5 menit. Diamond, UC, atau VP langsung masuk ke akun game kamu tanpa perlu nunggu lama!" },
                        ].map((f, i) => (
                            <div key={f.n} className={`lp-feature-card lp-reveal lp-d${i + 1}`}>
                                <div style={{ position: "absolute", top: 24, right: 24, fontFamily: "'Syne',sans-serif", fontSize: 60, fontWeight: 800, color: "#dbeafe", lineHeight: 1, userSelect: "none" }}>{f.n}</div>
                                <div style={{ width: 54, height: 54, borderRadius: 12, background: "linear-gradient(135deg,#1a54c8,#0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 24, boxShadow: "0 6px 18px rgba(42,109,232,.3)" }}>{f.icon}</div>
                                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#071a42", marginBottom: 10 }}>{f.title}</div>
                                <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.7 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── JOKI ── */}
            <section id="joki" style={{ background: "linear-gradient(135deg,#04122e 0%,#0c2660 100%)", padding: "96px 32px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -200, right: -200, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(42,109,232,.2) 0%,transparent 70%)", pointerEvents: "none" }} />
                <div style={{ maxWidth: 1120, margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <div className="lp-joki-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
                        <div className="lp-reveal">
                            <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#93c5fd", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.15)", padding: "5px 14px", borderRadius: 99, marginBottom: 16 }}>Jasa Joki Rank</div>
                            <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1, color: "#fff", marginBottom: 10 }}>Boost Rank dengan <span style={{ color: "#93c5fd" }}>Booster Pro</span></h2>
                            <p style={{ fontSize: 16, color: "rgba(255,255,255,.6)", marginBottom: 32, maxWidth: 440 }}>Naik rank dijamin aman & cepat. Semua booster kami terverifikasi dan berpengalaman.</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                {JOKI_LIST.map(j => (
                                    <div key={j.name} className="lp-joki-item" onClick={goApp}>
                                        <span style={{ fontSize: 26 }}>{j.emoji}</span>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, color: "#fff" }}>{j.name}</div>
                                            <div style={{ fontSize: 13, color: "rgba(255,255,255,.45)", marginTop: 2 }}>{j.range}</div>
                                        </div>
                                        <div style={{ padding: "4px 12px", borderRadius: 99, background: "rgba(42,109,232,.3)", border: "1px solid rgba(42,109,232,.5)", fontSize: 11, fontWeight: 700, color: "#93c5fd", whiteSpace: "nowrap" }}>{j.price}</div>
                                    </div>
                                ))}
                            </div>
                            <button className="lp-btn-primary" style={{ marginTop: 32, background: "#fff", color: "#0c2660" }} onClick={goApp}>🚀 Pesan Joki Sekarang</button>
                        </div>
                        <div className="lp-joki-visual lp-reveal lp-d2" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,.3)", marginBottom: 4 }}>Contoh Progress Rank</div>
                            {[
                                { icon: "🥉", from: "Warrior", to: "Epic", toColor: "#a78bfa", price: "Rp 150.000", bg: "rgba(167,139,250,.15)", border: "rgba(167,139,250,.3)", priceColor: "#c4b5fd" },
                                { icon: "🥈", from: "Epic", to: "Legend", toColor: "#fbbf24", price: "Rp 250.000", bg: "rgba(251,191,36,.1)", border: "rgba(251,191,36,.25)", priceColor: "#fde68a" },
                                { icon: "🏆", from: "Legend", to: "Mythic", toColor: "#00d9ff", price: "Rp 450.000", bg: "rgba(0,217,255,.1)", border: "rgba(0,217,255,.25)", priceColor: "#67e8f9" },
                            ].map(r => (
                                <div key={r.from} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14, padding: "20px 24px", display: "flex", alignItems: "center", gap: 14 }}>
                                    <span style={{ fontSize: 28 }}>{r.icon}</span>
                                    <div>
                                        <div style={{ fontSize: 12, color: "rgba(255,255,255,.4)" }}>Dari</div>
                                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, color: "rgba(255,255,255,.75)" }}>{r.from}</div>
                                    </div>
                                    <span style={{ color: "rgba(255,255,255,.3)", fontSize: 18, margin: "0 4px" }}>→</span>
                                    <div>
                                        <div style={{ fontSize: 12, color: "rgba(255,255,255,.4)" }}>Jadi</div>
                                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, color: r.toColor }}>{r.to}</div>
                                    </div>
                                    <div style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 99, background: r.bg, border: `1px solid ${r.border}`, fontSize: 13, fontWeight: 700, color: r.priceColor }}>{r.price}</div>
                                </div>
                            ))}
                            <div style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 14, padding: "20px 22px", display: "flex", gap: 24 }}>
                                {[["100%", "Akun Aman"], ["1–3", "Hari Estimasi"], ["24/7", "Support CS"]].map(([val, lbl], i) => (
                                    <div key={lbl} style={{ textAlign: "center", flex: 1, borderRight: i < 2 ? "1px solid rgba(255,255,255,.08)" : "none", paddingRight: i < 2 ? 24 : 0 }}>
                                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: "#fff" }}>{val}</div>
                                        <div style={{ fontSize: 12, color: "rgba(255,255,255,.4)", marginTop: 4 }}>{lbl}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PROMO ── */}
            <section id="promo" style={{ background: "#f8fafc", padding: "96px 32px" }}>
                <div style={{ maxWidth: 1120, margin: "0 auto" }}>
                    <div className="lp-reveal" style={{ textAlign: "center", marginBottom: 48 }}>
                        <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#2a6de8", background: "#eff6ff", border: "1px solid #bfdbfe", padding: "5px 14px", borderRadius: 99, marginBottom: 16 }}>Promo &amp; Voucher</div>
                        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1, color: "#04122e", marginBottom: 10 }}>Hemat Lebih Banyak <span style={{ background: "linear-gradient(135deg,#1a54c8,#0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Setiap Hari</span></h2>
                        <p style={{ fontSize: 16, color: "#475569" }}>Salin kode promo & pakai langsung saat checkout.</p>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 16, background: "#fff", border: "1px solid #fecaca", borderRadius: 12, padding: "10px 18px" }}>
                            <span style={{ fontSize: 14, color: "#ef4444", animation: "lpPulse 1s infinite" }}>⚡</span>
                            <span style={{ fontSize: 13, fontWeight: 600, color: "#ef4444" }}>Flash Sale berakhir:</span>
                            {[h, m, s].map((v, i) => (
                                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                                    <span style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 6, padding: "4px 9px", fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 800, color: "#ef4444" }}>{v}</span>
                                    {i < 2 && <span style={{ color: "#ef4444", fontWeight: 900 }}>:</span>}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="lp-grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
                        {PROMOS.map((p, i) => (
                            <div key={p.code} className={`lp-promo-card lp-reveal lp-d${(i % 2) + 1}`}>
                                <div style={{ width: 8, flexShrink: 0, background: `linear-gradient(180deg,${p.color1},${p.color2})` }} />
                                <div style={{ padding: "24px 26px", flex: 1 }}>
                                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 44, fontWeight: 800, lineHeight: 1, color: p.pctColor, letterSpacing: -2 }}>{p.pct}<span style={{ fontSize: 22 }}>%</span></div>
                                    <div style={{ fontSize: 14, color: "#475569", margin: "6px 0 14px", lineHeight: 1.5 }}>{p.desc}</div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 800, color: "#0c2660", background: "#eff6ff", border: "1.5px dashed #93c5fd", borderRadius: 8, padding: "8px 16px", letterSpacing: 1.5 }}>{p.code}</div>
                                        <button className="lp-copy-btn" style={{ background: `linear-gradient(135deg,${p.color1},${p.color2})` }} onClick={() => copyCode(p.code)}>
                                            {copied === p.code ? "✓ Disalin!" : "Salin"}
                                        </button>
                                    </div>
                                    <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 8 }}>{p.expiry}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── REVIEWS ── */}
            <section id="ulasan" style={{ background: "#fff", padding: "96px 32px" }}>
                <div style={{ maxWidth: 1120, margin: "0 auto" }}>
                    <div className="lp-reveal" style={{ textAlign: "center", marginBottom: 48 }}>
                        <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#2a6de8", background: "#eff6ff", border: "1px solid #bfdbfe", padding: "5px 14px", borderRadius: 99, marginBottom: 16 }}>Ulasan Pelanggan</div>
                        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1, color: "#04122e", marginBottom: 10 }}>Ribuan Gamer <span style={{ background: "linear-gradient(135deg,#1a54c8,#0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Sudah Percaya</span></h2>
                        <p style={{ fontSize: 16, color: "#475569" }}>Bukan cuma ngomong — ini kata mereka yang sudah pakai layanan kami.</p>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 20, marginTop: 20, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 16, padding: "16px 28px", flexWrap: "wrap", justifyContent: "center" }}>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 40, fontWeight: 800, color: "#04122e", lineHeight: 1 }}>4.9</div>
                                <div style={{ color: "#f59e0b", fontSize: 18, marginTop: 4 }}>★★★★★</div>
                                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Rata-rata rating</div>
                            </div>
                            <div style={{ width: 1, height: 56, background: "#e2e8f0" }} />
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 40, fontWeight: 800, color: "#04122e", lineHeight: 1 }}>4.8K+</div>
                                <div style={{ fontSize: 13, color: "#475569", marginTop: 4, fontWeight: 500 }}>Total Ulasan</div>
                                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>dari berbagai platform</div>
                            </div>
                            <div style={{ width: 1, height: 56, background: "#e2e8f0" }} />
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 40, fontWeight: 800, color: "#04122e", lineHeight: 1 }}>97%</div>
                                <div style={{ fontSize: 13, color: "#475569", marginTop: 4, fontWeight: 500 }}>Pelanggan Puas</div>
                                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>berdasarkan survei internal</div>
                            </div>
                        </div>
                    </div>
                    <div className="lp-grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
                        {REVIEWS.map((r, i) => (
                            <div key={r.name} className={`lp-review-card lp-reveal lp-d${(i % 2) + 1}`}>
                                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 18 }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                        <div style={{ width: 44, height: 44, borderRadius: "50%", background: r.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 800, color: "#fff", flexShrink: 0 }}>{r.initial}</div>
                                        <div>
                                            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, color: "#071a42" }}>{r.name}</div>
                                            <div style={{ fontSize: 12, color: "#2a6de8", marginTop: 2, fontWeight: 600 }}>{r.game}</div>
                                        </div>
                                    </div>
                                    <div style={{ color: "#f59e0b", fontSize: 15, letterSpacing: 1 }}>{"★".repeat(r.rating)}<span style={{ color: "#e2e8f0" }}>{"★".repeat(5 - r.rating)}</span></div>
                                </div>
                                <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.72, fontStyle: "italic" }}>
                                    <span style={{ fontSize: 40, color: "#dbeafe", fontFamily: "Georgia,serif", lineHeight: .6, float: "left", marginRight: 6, marginTop: 10 }}>"</span>
                                    {r.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section style={{ background: "linear-gradient(135deg,#0c2660 0%,#04122e 50%,#061428 100%)", padding: "96px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(42,109,232,.18) 0%,transparent 65%)", pointerEvents: "none" }} />
                <div className="lp-reveal" style={{ position: "relative", zIndex: 1 }}>
                    <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#93c5fd", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", padding: "5px 14px", borderRadius: 99, marginBottom: 16 }}>Mulai Sekarang</div>
                    <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1, color: "#fff", marginBottom: 16 }}>Siap Jadi Gamer <span style={{ color: "#93c5fd" }}>Lebih Keren?</span></h2>
                    <p style={{ fontSize: 18, color: "rgba(255,255,255,.6)", maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.7 }}>
                        Daftar gratis & dapatkan diskon 10% untuk transaksi pertamamu dengan kode <strong style={{ color: "#fff" }}>NEWUSER</strong>
                    </p>
                    <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                        <button style={{ padding: "14px 30px", borderRadius: 14, background: "#fff", color: "#0c2660", fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 6px 24px rgba(0,0,0,.25)", transition: "transform .2s" }} onClick={goApp} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>⚡ Top Up Sekarang</button>
                        <button style={{ padding: "14px 30px", borderRadius: 14, background: "transparent", color: "#fff", fontSize: 15, fontWeight: 600, border: "2px solid rgba(255,255,255,.3)", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, transition: "all .2s" }} onClick={goApp} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.6)"; e.currentTarget.style.background = "rgba(255,255,255,.06)"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.3)"; e.currentTarget.style.background = "transparent"; }}>🎮 Lihat Paket Joki</button>
                    </div>
                    <p style={{ marginTop: 28, fontSize: 13, color: "rgba(255,255,255,.3)" }}>✓ Gratis daftar &nbsp;·&nbsp; ✓ Proses 1–5 menit &nbsp;·&nbsp; ✓ 100% terpercaya</p>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer style={{ background: "#04122e", padding: "64px 32px 36px" }}>
                <div className="lp-footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.4fr", gap: 48, maxWidth: 1120, margin: "0 auto" }}>
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, cursor: "pointer" }} onClick={goApp}>
                            <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#1a54c8,#0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
                            <div>
                                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 800, color: "#fff", lineHeight: 1 }}>TopUp</div>
                                <div style={{ fontSize: 10, fontWeight: 600, color: "#4d8df5", letterSpacing: 2, textTransform: "uppercase" }}>&amp; Joki ID</div>
                            </div>
                        </div>
                        <p style={{ fontSize: 14, color: "rgba(255,255,255,.4)", lineHeight: 1.75, maxWidth: 260 }}>Platform Top Up &amp; Joki Game Terpercaya #1 Indonesia. Proses cepat, aman, dan terjangkau.</p>
                        <div style={{ marginTop: 20, fontSize: 12, color: "rgba(255,255,255,.2)" }}>💬 CS Online 24/7 · 📧 support@topupjoki.id</div>
                    </div>
                    <div>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.7)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>Navigasi</div>
                        {["Game", "Cara Kerja", "Joki Rank", "Promo", "Ulasan"].map(l => <button key={l} className="lp-footer-link" onClick={goApp}>{l}</button>)}
                    </div>
                    <div>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.7)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>Game</div>
                        {["Mobile Legends", "Free Fire", "PUBG Mobile", "Valorant", "Genshin Impact", "Honkai Star Rail"].map(l => <button key={l} className="lp-footer-link" onClick={goApp}>{l}</button>)}
                    </div>
                    <div>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.7)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>Pembayaran</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                            {[["📱", "QRIS"], ["🏦", "BCA"], ["🏦", "Mandiri"], ["💚", "GoPay"], ["💜", "OVO"], ["💙", "DANA"]].map(([ico, lbl]) => (
                                <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.10)", borderRadius: 8, padding: "6px 10px", fontSize: 12, color: "rgba(255,255,255,.5)" }}>
                                    {ico} {lbl}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div style={{ maxWidth: 1120, margin: "48px auto 0", paddingTop: 24, borderTop: "1px solid rgba(255,255,255,.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,.25)" }}>© 2026 TopUp &amp; Joki ID. All rights reserved.</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,.2)" }}>Dibuat oleh <span style={{ color: "#4d8df5" }}>Kodok Terpelintir</span> · Kelas 10 PPLG 2</div>
                </div>
            </footer>

        </div>
    );
}