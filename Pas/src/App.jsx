import { useState, useEffect, useRef } from "react";
import LandingPage from "./LandingPage"
import mlLogo from "./assets/ml.jpg"
import ffLogo from "./assets/ff.jpg"
import pubgLogo from "./assets/pubg.jpg"
import genshinLogo from "./assets/genshin.jpg"
import valorantLogo from "./assets/valo.jpg"
import hsrLogo from "./assets/honkai.jpg"

const GAMES = [
    {
        id: "ml", name: "Mobile Legends", img: mlLogo, color: "#ff6b35", tag: "POPULER", packages: [
            { id: 1, label: "86 Diamonds", price: 19000 }, { id: 2, label: "172 Diamonds", price: 38000 },
            { id: 3, label: "257 Diamonds", price: 56000 }, { id: 4, label: "514 Diamonds", price: 110000 },
            { id: 5, label: "1028 Diamonds", price: 218000 }, { id: 6, label: "2195 Diamonds", price: 450000 },
        ]
    },
    {
        id: "ff", name: "Free Fire", img: ffLogo, color: "#f5a623", tag: "HOT", packages: [
            { id: 1, label: "70 Diamonds", price: 15000 }, { id: 2, label: "140 Diamonds", price: 28000 },
            { id: 3, label: "355 Diamonds", price: 65000 }, { id: 4, label: "720 Diamonds", price: 130000 },
            { id: 5, label: "1450 Diamonds", price: 255000 }, { id: 6, label: "2195 Diamonds", price: 380000 },
        ]
    },
    {
        id: "pubg", name: "PUBG Mobile", img: pubgLogo, color: "#f0c040", tag: "", packages: [
            { id: 1, label: "60 UC", price: 15000 }, { id: 2, label: "325 UC", price: 75000 },
            { id: 3, label: "660 UC", price: 150000 }, { id: 4, label: "1800 UC", price: 385000 },
            { id: 5, label: "3850 UC", price: 780000 }, { id: 6, label: "8100 UC", price: 1560000 },
        ]
    },
    {
        id: "genshin", name: "Genshin Impact", img: genshinLogo, color: "#7c3aed", tag: "", packages: [
            { id: 1, label: "60 Genesis", price: 15000 }, { id: 2, label: "300 Genesis", price: 73000 },
            { id: 3, label: "980 Genesis", price: 235000 }, { id: 4, label: "1980 Genesis", price: 470000 },
            { id: 5, label: "3280 Genesis", price: 760000 }, { id: 6, label: "6480 Genesis", price: 1500000 },
        ]
    },
    {
        id: "valorant", name: "Valorant", img: valorantLogo, color: "#ff4655", tag: "BARU", packages: [
            { id: 1, label: "475 VP", price: 50000 }, { id: 2, label: "1000 VP", price: 100000 },
            { id: 3, label: "2050 VP", price: 200000 }, { id: 4, label: "3650 VP", price: 350000 },
            { id: 5, label: "5350 VP", price: 500000 }, { id: 6, label: "11000 VP", price: 1000000 },
        ]
    },
    {
        id: "honkai", name: "Honkai Star Rail", img: hsrLogo, color: "#00c8ff", tag: "", packages: [
            { id: 1, label: "60 Oneiric", price: 15000 }, { id: 2, label: "330 Oneiric", price: 80000 },
            { id: 3, label: "1090 Oneiric", price: 260000 }, { id: 4, label: "2240 Oneiric", price: 520000 },
            { id: 5, label: "3880 Oneiric", price: 880000 }, { id: 6, label: "8080 Oneiric", price: 1750000 },
        ]
    },
];

const JOKI_SERVICES = [
    { game: "Mobile Legends", img: mlLogo, color: "#ff6b35", ranks: ["Warrior → Elite", "Elite → Master", "Master → Grandmaster", "Grandmaster → Epic", "Epic → Legend", "Legend → Mythic"], prices: [25000, 45000, 80000, 150000, 250000, 450000] },
    { game: "PUBG Mobile", img: pubgLogo, color: "#f0c040", ranks: ["Bronze → Silver", "Silver → Gold", "Gold → Platinum", "Platinum → Diamond", "Diamond → Crown", "Crown → Ace"], prices: [30000, 50000, 90000, 160000, 270000, 500000] },
    { game: "Free Fire", img: ffLogo, color: "#f5a623", ranks: ["Bronze → Silver", "Silver → Gold", "Gold → Platinum", "Platinum → Diamond", "Diamond → Heroic", "Heroic → Grandmaster"], prices: [20000, 40000, 75000, 140000, 230000, 420000] },
    { game: "Valorant", img: valorantLogo, color: "#ff4655", ranks: ["Iron → Bronze", "Bronze → Silver", "Silver → Gold", "Gold → Platinum", "Platinum → Diamond", "Diamond → Radiant"], prices: [50000, 80000, 120000, 200000, 350000, 600000] },
];

const PAYMENT_METHODS = [
    { id: "qris", label: "QRIS", icon: "📱" }, { id: "bca", label: "BCA Transfer", icon: "🏦" },
    { id: "mandiri", label: "Mandiri", icon: "🏦" }, { id: "gopay", label: "GoPay", icon: "💚" },
    { id: "ovo", label: "OVO", icon: "💜" }, { id: "dana", label: "DANA", icon: "💙" },
];

const PROMOS = [
    { code: "NEWUSER", disc: 10, desc: "Diskon 10% untuk pengguna baru", expiry: "30 Jun 2026" },
    { code: "MLBB25", disc: 25, desc: "Diskon 25% untuk top up Mobile Legends", expiry: "15 Jun 2026" },
    { code: "WEEKEND15", disc: 15, desc: "Diskon 15% setiap weekend", expiry: "Setiap Minggu" },
    { code: "FLASH50", disc: 50, desc: "Flash sale! Diskon 50% — terbatas!", expiry: "3 Jun 2026" },
];

const MOCK_TRANSACTIONS = [
    { id: "TRX-001", type: "Top Up", game: "Mobile Legends", item: "514 Diamonds", amount: 110000, status: "Sukses", date: "2026-05-28 14:32" },
    { id: "TRX-002", type: "Joki", game: "PUBG Mobile", item: "Gold → Platinum", amount: 90000, status: "Proses", date: "2026-05-29 09:15" },
    { id: "TRX-003", type: "Top Up", game: "Free Fire", item: "140 Diamonds", amount: 28000, status: "Sukses", date: "2026-05-30 20:45" },
    { id: "TRX-004", type: "Joki", game: "Mobile Legends", item: "Epic → Legend", amount: 250000, status: "Selesai", date: "2026-06-01 11:00" },
    { id: "TRX-005", type: "Top Up", game: "Valorant", item: "1000 VP", amount: 100000, status: "Gagal", date: "2026-06-01 16:20" },
];

const REVIEWS = [
    { name: "RizkyGamer_", game: "Mobile Legends", rating: 5, text: "Cepet banget prosesnya, diamond langsung masuk dalam 2 menit! Recommended!", avatar: "R" },
    { name: "ViperValorant", game: "Valorant", rating: 5, text: "Joki ranknya profesional banget, naik dari Gold ke Platinum dalam sehari.", avatar: "V" },
    { name: "FFBossku", game: "Free Fire", rating: 4, text: "Harga murah, proses cepat. Akan order lagi pasti!", avatar: "F" },
    { name: "PUBGKing99", game: "PUBG Mobile", rating: 5, text: "Sudah 5x order di sini, selalu memuaskan. CS juga ramah!", avatar: "P" },
];

const BANNERS = [
    {
        id: 1,
        title: "FLASH SALE 50%",
        sub: "Semua top up Diamond & UC",
        desc: "Hari ini saja! Gunakan kode FLASH50",
        cta: "Klaim Sekarang",
        page: "topup",
        gradient: "linear-gradient(135deg, #ff6b35 0%, #ff4655 50%, #7c3aed 100%)",
        badge: "⚡ LIMITED",
        img: mlLogo,
    },
    {
        id: 2,
        title: "JOKI RANK",
        sub: "Booster Profesional Bersertifikat",
        desc: "Naik rank dijamin aman & cepat. Estimasi 1-3 hari.",
        cta: "Order Joki",
        page: "joki",
        gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        badge: "🏆 PROMO",
        img: valorantLogo,
    },
    {
        id: 3,
        title: "MEMBER BARU?",
        sub: "Daftar & Dapatkan Diskon 10%",
        desc: "Pakai kode NEWUSER di checkout pertamamu!",
        cta: "Daftar Gratis",
        page: "home",
        gradient: "linear-gradient(135deg, #134e5e 0%, #71b280 100%)",
        badge: "🎁 GRATIS",
        img: genshinLogo,
    },
];

const FLASH_DEALS = [
    { game: "Mobile Legends", pkg: "514 Diamonds", orig: 110000, disc: 77000, pct: 30, img: mlLogo },
    { game: "Free Fire", pkg: "720 Diamonds", orig: 130000, disc: 91000, pct: 30, img: ffLogo },
    { game: "PUBG Mobile", pkg: "325 UC", orig: 75000, disc: 52500, pct: 30, img: pubgLogo },
];

function formatRupiah(n) {
    return "Rp " + n.toLocaleString("id-ID");
}

// ── COUNTDOWN HOOK ──
function useCountdown(target) {
    const [left, setLeft] = useState(0);
    useEffect(() => {
        const tick = () => {
            const diff = target - Date.now();
            setLeft(Math.max(0, diff));
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, [target]);
    const h = Math.floor(left / 3600000);
    const m = Math.floor((left % 3600000) / 60000);
    const s = Math.floor((left % 60000) / 1000);
    return { h, m, s, done: left === 0 };
}

export default function App() {
    const [page, setPage] = useState("landing")
    const [authModal, setAuthModal] = useState(null);
    const [user, setUser] = useState(null);
    const [notification, setNotification] = useState(null);
    const [chatOpen, setChatOpen] = useState(false);
    const [chatMessages, setChatMessages] = useState([{ from: "cs", text: "Halo! Ada yang bisa kami bantu? 😊" }]);
    const [chatInput, setChatInput] = useState("");
    const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const [paymentModal, setPaymentModal] = useState(null);

    const showNotif = (msg, type = "success") => {
        setNotification({ msg, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleLogin = (u) => { setUser(u); setAuthModal(null); showNotif(`Selamat datang, ${u.name}! 🎮`); };
    const handleLogout = () => { setUser(null); showNotif("Berhasil logout.", "info"); };

    const handleOrder = (orderData) => {
    const newTx = {
        id: `TRX-${String(transactions.length + 1).padStart(3, "0")}`,
        ...orderData, status: "Proses",
        date: new Date().toLocaleString("id-ID"),
    };
    setTransactions(prev => [newTx, ...prev]);
    setPaymentModal(newTx); // ← buka modal
    };

    const sendChat = () => {
        if (!chatInput.trim()) return;
        const msg = chatInput;
        setChatMessages(prev => [...prev, { from: "user", text: msg }]);
        setChatInput("");
        setTimeout(() => {
            const replies = [
                "Terima kasih! Tim kami siap membantu 🚀",
                "Silakan tunggu ya, pesanan sedang diproses!",
                "Untuk top up, pastikan ID game kamu benar ya 😊",
                "Ada pertanyaan lain yang bisa kami bantu?",
                "Proses top up biasanya 1-5 menit ⚡",
            ];
            setChatMessages(prev => [...prev, { from: "cs", text: replies[Math.floor(Math.random() * replies.length)] }]);
        }, 1000);
    };

    const searchResults = searchQuery.length > 1
        ? GAMES.filter(g => g.name.toLowerCase().includes(searchQuery.toLowerCase()))
        : [];

    return (
        <div style={{ fontFamily: "'Orbitron','Rajdhani',sans-serif", background: "#080b14", minHeight: "100vh", color: "#e2e8f0" }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@300;400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-track{background:#0d1117;}::-webkit-scrollbar-thumb{background:#00f5ff44;border-radius:3px;}
        @keyframes glow{0%,100%{box-shadow:0 0 8px #00f5ff55;}50%{box-shadow:0 0 24px #00f5ffbb,0 0 40px #00f5ff44;}}
        @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
        @keyframes slideIn{from{transform:translateY(-20px);opacity:0;}to{transform:translateY(0);opacity:1;}}
        @keyframes slideUp{from{transform:translateY(30px);opacity:0;}to{transform:translateY(0);opacity:1;}}
        @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
        @keyframes ticker{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}
        @keyframes shimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}
        @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.5;}}
        @keyframes bannerSlide{from{opacity:0;transform:scale(1.02);}to{opacity:1;transform:scale(1);}}
        .nav-btn{background:transparent;border:none;color:#94a3b8;cursor:pointer;font-family:'Rajdhani',sans-serif;font-size:14px;font-weight:600;padding:8px 14px;border-radius:6px;transition:all .2s;letter-spacing:1px;text-transform:uppercase;}
        .nav-btn:hover,.nav-btn.active{color:#00f5ff;text-shadow:0 0 10px #00f5ff;}
        .neon-btn{background:linear-gradient(135deg,#00f5ff22,#00f5ff11);border:1px solid #00f5ff;color:#00f5ff;cursor:pointer;font-family:'Orbitron',sans-serif;font-size:11px;font-weight:700;padding:10px 22px;border-radius:6px;transition:all .2s;letter-spacing:2px;text-transform:uppercase;}
        .neon-btn:hover{background:#00f5ff;color:#080b14;box-shadow:0 0 20px #00f5ff88;}
        .purple-btn{background:linear-gradient(135deg,#7c3aed,#9f56ff);border:none;color:#fff;cursor:pointer;font-family:'Orbitron',sans-serif;font-size:11px;font-weight:700;padding:10px 22px;border-radius:6px;transition:all .2s;letter-spacing:2px;}
        .purple-btn:hover{transform:translateY(-2px);box-shadow:0 8px 24px #7c3aed88;}
        .card{background:linear-gradient(135deg,#0f1623,#111827);border:1px solid #1e2d3d;border-radius:12px;transition:all .3s;}
        .card:hover{border-color:#00f5ff44;transform:translateY(-2px);}
        .input-field{background:#0f1623;border:1px solid #1e2d3d;border-radius:8px;color:#e2e8f0;font-family:'Rajdhani',sans-serif;font-size:15px;padding:12px 16px;width:100%;outline:none;transition:border-color .2s;}
        .input-field:focus{border-color:#00f5ff;box-shadow:0 0 10px #00f5ff22;}
        .badge{display:inline-block;border-radius:20px;font-size:10px;font-weight:700;padding:3px 9px;letter-spacing:1px;text-transform:uppercase;}
        .badge-success{background:#065f4622;color:#34d399;border:1px solid #34d39944;}
        .badge-proses{background:#f5a62322;color:#f5a623;border:1px solid #f5a62344;}
        .badge-selesai{background:#7c3aed22;color:#a78bfa;border:1px solid #7c3aed44;}
        .badge-gagal{background:#ff455522;color:#ff4655;border:1px solid #ff455544;}
        .pkg-card{background:#0f1623;border:1px solid #1e2d3d;border-radius:10px;cursor:pointer;padding:12px;text-align:center;transition:all .2s;}
        .pkg-card:hover{border-color:#00f5ff66;}
        .pkg-card.selected{border-color:#00f5ff;background:#00f5ff11;box-shadow:0 0 16px #00f5ff33;}
        .pay-card{background:#0f1623;border:1px solid #1e2d3d;border-radius:10px;cursor:pointer;padding:10px 14px;display:flex;align-items:center;gap:8px;transition:all .2s;}
        .pay-card:hover{border-color:#7c3aed66;}
        .pay-card.selected{border-color:#7c3aed;background:#7c3aed11;}
        .ticker-wrap{overflow:hidden;white-space:nowrap;}
        .ticker-inner{display:inline-block;animation:ticker 20s linear infinite;}
        .flash-card{background:linear-gradient(135deg,#0f1623,#111827);border:1px solid #ff6b3533;border-radius:12px;transition:all .3s;overflow:hidden;}
        .flash-card:hover{border-color:#ff6b35aa;transform:translateY(-3px);}
        .shimmer{background:linear-gradient(90deg,transparent 0%,#ffffff08 50%,transparent 100%);background-size:200% 100%;animation:shimmer 2s infinite;}
        .countdown-box{background:#ffffff0a;border:1px solid #ffffff15;border-radius:8px;padding:8px 12px;text-align:center;min-width:52px;}
        @media(max-width:768px){
          .hide-mobile{display:none!important;}
          .show-mobile{display:flex!important;}
          .mobile-full{width:100%!important;}
          .grid-2col{grid-template-columns:1fr!important;}
          .nav-desktop{display:none!important;}
          .page-pad{padding:20px 16px!important;}
          .hero-title{font-size:32px!important;}
          .stats-grid{grid-template-columns:repeat(2,1fr)!important;}
          .games-grid{grid-template-columns:repeat(2,1fr)!important;}
          .banner-title{font-size:24px!important;}
        }
        @media(min-width:769px){.show-mobile{display:none!important;}}
      `}</style>

            {/* ── NOTIFICATION ── */}
            {notification && (
                <div style={{ position: "fixed", top: 80, right: 16, zIndex: 9999, animation: "slideIn .3s ease", background: notification.type === "success" ? "linear-gradient(135deg,#065f46,#047857)" : "#1e293b", border: `1px solid ${notification.type === "success" ? "#34d399" : "#00f5ff"}`, borderRadius: 10, padding: "12px 20px", color: "#fff", fontFamily: "'Rajdhani',sans-serif", fontSize: 15, fontWeight: 600, boxShadow: "0 8px 32px #00000066", maxWidth: 320 }}>
                    {notification.msg}
                </div>
            )}

            {/* ── AUTH MODAL ── */}
            {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} onLogin={handleLogin} />}
            {/* ── PAYMENT MODAL ── */}
            {paymentModal && (
            <PaymentModal
            tx={paymentModal}
        onClose={() => { setPaymentModal(null); setPage("riwayat"); }}
    />
)}

            {/* ── CHAT WIDGET ── */}
            <div style={{ position: "fixed", bottom: 24, right: 16, zIndex: 999 }}>
                {chatOpen && (
                    <div style={{ width: 300, height: 380, background: "#0f1623", border: "1px solid #00f5ff44", borderRadius: 16, display: "flex", flexDirection: "column", marginBottom: 12, boxShadow: "0 16px 48px #00000088", animation: "slideUp .3s ease" }}>
                        <div style={{ background: "linear-gradient(135deg,#00f5ff22,#7c3aed22)", borderBottom: "1px solid #1e2d3d", padding: "12px 16px", borderRadius: "16px 16px 0 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div>
                                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, color: "#00f5ff", fontWeight: 700 }}>LIVE SUPPORT</div>
                                <div style={{ fontSize: 11, color: "#34d399", fontFamily: "'Rajdhani',sans-serif", animation: "pulse 2s infinite" }}>● Online sekarang</div>
                            </div>
                            <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 18 }}>×</button>
                        </div>
                        <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                            {chatMessages.map((m, i) => (
                                <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                                    <div style={{ maxWidth: "82%", background: m.from === "user" ? "linear-gradient(135deg,#7c3aed,#6d28d9)" : "#1e2d3d", borderRadius: m.from === "user" ? "12px 12px 4px 12px" : "12px 12px 12px 4px", padding: "8px 12px", fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#e2e8f0" }}>{m.text}</div>
                                </div>
                            ))}
                        </div>
                        <div style={{ padding: 10, borderTop: "1px solid #1e2d3d", display: "flex", gap: 8 }}>
                            <input className="input-field" style={{ fontSize: 13, padding: "8px 12px" }} placeholder="Ketik pesan..." value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} />
                            <button className="neon-btn" style={{ padding: "8px 12px", fontSize: 13 }} onClick={sendChat}>➤</button>
                        </div>
                    </div>
                )}
                <button onClick={() => setChatOpen(!chatOpen)} style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg,#00f5ff,#7c3aed)", border: "none", cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 20px #00f5ff66", animation: "glow 2s infinite", position: "relative" }}>
                    💬
                    <span style={{ position: "absolute", top: 0, right: 0, width: 13, height: 13, background: "#34d399", borderRadius: "50%", border: "2px solid #080b14" }}></span>
                </button>
            </div>

            {/* ── TICKER ── */}
            <div style={{ background: "linear-gradient(90deg,#00f5ff15,#7c3aed15)", borderBottom: "1px solid #1e2d3d22", padding: "6px 0", overflow: "hidden" }}>
                <div className="ticker-wrap">
                    <div className="ticker-inner">
                        {[...Array(2)].map((_, ri) => (
                            <span key={ri} style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", letterSpacing: 1 }}>
                                &nbsp;⚡ FLASH SALE 50% • Kode: FLASH50 &nbsp;|&nbsp; 🎮 Top Up ML, FF, PUBG, Valorant &nbsp;|&nbsp; 🏆 Joki Rank Profesional &nbsp;|&nbsp; ✅ Proses Otomatis 1-5 Menit &nbsp;|&nbsp; 💬 CS Online 24/7 &nbsp;|&nbsp; 🎁 Daftar Gratis Dapat Diskon 10% &nbsp;&nbsp;
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── NAVBAR ── */}
            <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "#080b14ee", backdropFilter: "blur(20px)", borderBottom: "1px solid #1e2d3d", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
                {/* Logo */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", flexShrink: 0 }} onClick={() => setPage("home")}>
                    <div style={{ fontSize: 22 }}>⚡</div>
                    <div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, color: "#00f5ff", letterSpacing: 2, lineHeight: 1 }}>TOPUP</div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 8, fontWeight: 400, color: "#7c3aed", letterSpacing: 3, lineHeight: 1 }}>& JOKI ID</div>
                    </div>
                </div>

                {/* Desktop Nav */}
                <div className="nav-desktop" style={{ display: "flex", gap: 2 }}>
                    {[["home", "Beranda"], ["topup", "Top Up"], ["joki", "Joki"], ["promo", "Promo"], ["riwayat", "Riwayat"]].map(([k, v]) => (
                        <button key={k} className={`nav-btn${page === k ? " active" : ""}`} onClick={() => setPage(k)}>{v}</button>
                    ))}
                </div>

                {/* Right side */}
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {/* Search */}
                    <div style={{ position: "relative" }}>
                        <button onClick={() => setSearchOpen(!searchOpen)} style={{ background: "#0f1623", border: "1px solid #1e2d3d", borderRadius: 8, color: "#64748b", cursor: "pointer", padding: "7px 10px", fontSize: 14, transition: "all .2s" }} title="Cari game">🔍</button>
                        {searchOpen && (
                            <div style={{ position: "absolute", right: 0, top: 44, background: "#0f1623", border: "1px solid #1e2d3d", borderRadius: 12, padding: 12, width: 240, zIndex: 200, animation: "slideIn .2s ease" }}>
                                <input className="input-field" style={{ fontSize: 13, padding: "8px 12px", marginBottom: 8 }} placeholder="Cari game..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} autoFocus />
                                {searchResults.map(g => (
                                    <div key={g.id} onClick={() => { setPage("topup"); setSearchOpen(false); setSearchQuery(""); }} style={{ padding: "8px 10px", cursor: "pointer", borderRadius: 8, fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#94a3b8", display: "flex", alignItems: "center", gap: 8, transition: "background .15s" }} onMouseEnter={e => e.currentTarget.style.background = "#1e2d3d"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                                        <span>{g.img}</span> {g.name}
                                    </div>
                                ))}
                                {searchQuery.length > 1 && searchResults.length === 0 && (
                                    <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#475569", padding: "4px 8px" }}>Game tidak ditemukan</div>
                                )}
                            </div>
                        )}
                    </div>

                    {user ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div style={{ background: "#00f5ff15", border: "1px solid #00f5ff33", borderRadius: 8, padding: "6px 12px", fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#00f5ff", display: "flex", alignItems: "center", gap: 6 }}>
                                <span style={{ fontSize: 16 }}>👾</span>
                                <span className="hide-mobile">{user.name}</span>
                            </div>
                            <button className="neon-btn" style={{ padding: "6px 12px", fontSize: 10 }} onClick={handleLogout}>Logout</button>
                        </div>
                    ) : (
                        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                            <button className="nav-btn hide-mobile" onClick={() => setAuthModal("login")}>Login</button>
                            <button className="neon-btn" style={{ padding: "7px 14px" }} onClick={() => setAuthModal("register")}>Daftar</button>
                        </div>
                    )}

                    {/* Mobile hamburger */}
                    <button className="show-mobile" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ background: "#0f1623", border: "1px solid #1e2d3d", borderRadius: 8, color: "#94a3b8", cursor: "pointer", padding: "7px 10px", fontSize: 16, alignItems: "center", justifyContent: "center" }}>
                        {mobileMenuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </nav>

            {/* ── MOBILE MENU ── */}
            {mobileMenuOpen && (
                <div style={{ background: "#0a0d18", borderBottom: "1px solid #1e2d3d", padding: "12px 20px", animation: "slideIn .2s ease", zIndex: 99 }}>
                    {[["home", "🏠 Beranda"], ["topup", "⚡ Top Up"], ["joki", "🎮 Joki"], ["promo", "🎁 Promo"], ["riwayat", "📋 Riwayat"]].map(([k, v]) => (
                        <button key={k} onClick={() => { setPage(k); setMobileMenuOpen(false); }} style={{ width: "100%", background: page === k ? "#00f5ff11" : "transparent", border: page === k ? "1px solid #00f5ff33" : "1px solid transparent", borderRadius: 8, color: page === k ? "#00f5ff" : "#64748b", cursor: "pointer", padding: "10px 14px", fontFamily: "'Rajdhani',sans-serif", fontSize: 15, fontWeight: 600, textAlign: "left", marginBottom: 4, transition: "all .2s" }}>
                            {v}
                        </button>
                    ))}
                    {!user && (
                        <button className="neon-btn" style={{ width: "100%", marginTop: 8 }} onClick={() => { setAuthModal("login"); setMobileMenuOpen(false); }}>Login / Daftar</button>
                    )}
                </div>
            )}

            {/* ── PAGES ── */}
            <div style={{ minHeight: "calc(100vh - 90px)" }}>

                {page === "landing" && (
                    <LandingPage setPage={setPage} />
                )}

                {page === "home" && (
                    <HomePage setPage={setPage} />
                )}

                {page === "topup" && (
                    <TopUpPage
                        onOrder={handleOrder}
                        user={user}
                        setAuthModal={setAuthModal}
                        showNotif={showNotif}
                    />
                )}

                {page === "joki" && (
                    <JokiPage
                        onOrder={handleOrder}
                        user={user}
                        setAuthModal={setAuthModal}
                    />
                )}

                {page === "promo" && (
                    <PromoPage showNotif={showNotif} />
                )}

                {page === "riwayat" && (
                    <RiwayatPage
                        transactions={transactions}
                        user={user}
                        setAuthModal={setAuthModal}
                    />
                )}

            </div>

            {/* ── FOOTER ── */}
            <footer style={{ borderTop: "1px solid #1e2d3d", padding: "32px 20px", background: "#0a0d18" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32 }}>
                    <div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 14, color: "#00f5ff", fontWeight: 700, marginBottom: 8 }}>⚡ TopUp & Joki ID</div>
                        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#475569", lineHeight: 1.7 }}>Platform Top Up & Joki Game Terpercaya #1 Indonesia. Proses cepat, aman, dan terjangkau.</div>
                    </div>
                    <div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, color: "#64748b", letterSpacing: 2, marginBottom: 12 }}>NAVIGASI</div>
                        {["Beranda", "Top Up", "Joki", "Promo", "Riwayat"].map(v => (
                            <div key={v} style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#475569", marginBottom: 6, cursor: "pointer" }} onMouseEnter={e => e.currentTarget.style.color = "#00f5ff"} onMouseLeave={e => e.currentTarget.style.color = "#475569"}>{v}</div>
                        ))}
                    </div>
                    <div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, color: "#64748b", letterSpacing: 2, marginBottom: 12 }}>PEMBAYARAN</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                            {PAYMENT_METHODS.map(pm => (
                                <div key={pm.id} style={{ background: "#0f1623", border: "1px solid #1e2d3d", borderRadius: 8, padding: "4px 10px", fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", display: "flex", alignItems: "center", gap: 4 }}>
                                    <span>{pm.icon}</span>{pm.label}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, color: "#64748b", letterSpacing: 2, marginBottom: 12 }}>KONTAK</div>
                        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#475569", lineHeight: 1.8 }}>
                            <div>💬 CS Online 24/7</div>
                            <div>📧 support@topupjoki.id</div>
                            <div>📱 WhatsApp: 0812-XXXX-XXXX</div>
                        </div>
                        <div style={{ marginTop: 16, fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#334155" }}>
                            <div>© 2026 Kodok Terpelintir Group</div>
                            <div style={{ color: "#00f5ff44" }}>Kelas 10 PPLG 2 • SMKN</div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

// ══ BANNER CAROUSEL ══
function BannerCarousel({ setPage }) {
    const [active, setActive] = useState(0);
    const timerRef = useRef(null);

    useEffect(() => {
        timerRef.current = setInterval(() => setActive(p => (p + 1) % BANNERS.length), 4000);
        return () => clearInterval(timerRef.current);
    }, []);

    const b = BANNERS[active];

    return (
        <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", marginBottom: 32, height: 220, cursor: "pointer" }} onClick={() => setPage(b.page)}>
            <div key={active} style={{ position: "absolute", inset: 0, background: b.gradient, animation: "bannerSlide .5s ease", display: "flex", alignItems: "center", padding: "0 40px", justifyContent: "space-between" }}>
                {/* Decorative bg circles */}
                <div style={{ position: "absolute", right: "15%", top: "50%", transform: "translateY(-50%)", fontSize: 100, opacity: .12, animation: "float 4s ease-in-out infinite" }}>{b.emoji}</div>
                <div style={{ position: "absolute", right: "5%", top: "-20%", width: 180, height: 180, borderRadius: "50%", background: "#ffffff08", pointerEvents: "none" }}></div>

                <div style={{ position: "relative", zIndex: 2 }}>
                    <div style={{ display: "inline-block", background: "#ffffff20", backdropFilter: "blur(4px)", borderRadius: 20, padding: "4px 12px", fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#fff", fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>{b.badge}</div>
                    <h2 className="banner-title" style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 32, fontWeight: 900, color: "#fff", lineHeight: 1.1, marginBottom: 8, textShadow: "0 2px 20px #00000066" }}>{b.title}</h2>
                    <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 16, color: "#ffffffcc", fontWeight: 600, marginBottom: 4 }}>{b.sub}</div>
                    <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#ffffff88", marginBottom: 20 }}>{b.desc}</div>
                    <div style={{ display: "inline-block", background: "#fff", color: "#080b14", borderRadius: 8, padding: "10px 24px", fontFamily: "'Orbitron',sans-serif", fontSize: 11, fontWeight: 900, letterSpacing: 1, cursor: "pointer", transition: "transform .2s" }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
                        {b.cta} →
                    </div>
                </div>
            </div>

            {/* Dots */}
            <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6, zIndex: 3 }}>
                {BANNERS.map((_, i) => (
                    <div key={i} onClick={e => { e.stopPropagation(); setActive(i); clearInterval(timerRef.current); }} style={{ width: i === active ? 24 : 8, height: 8, borderRadius: 4, background: i === active ? "#fff" : "#ffffff44", transition: "all .3s", cursor: "pointer" }}></div>
                ))}
            </div>
        </div>
    );
}

// ══ FLASH DEAL SECTION ══
function FlashDeals({ setPage }) {
    const [flashTarget] = useState(() => Date.now() + 6 * 3600 * 1000);
    const { h, m, s } = useCountdown(flashTarget);
    const pad = n => String(n).padStart(2, "0");

    return (
        <section style={{ padding: "0 20px 48px", maxWidth: 1100, margin: "0 auto" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ fontSize: 28 }}>⚡</div>
                    <div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 16, fontWeight: 900, color: "#ff4655", letterSpacing: 2 }}>FLASH DEAL</div>
                        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b" }}>Penawaran terbatas hari ini!</div>
                    </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", marginRight: 4 }}>Berakhir dalam:</div>
                    {[pad(h), pad(m), pad(s)].map((v, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <div className="countdown-box">
                                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 18, fontWeight: 900, color: "#ff4655" }}>{v}</div>
                                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 9, color: "#64748b" }}>{["JAM", "MNT", "DTK"][i]}</div>
                            </div>
                            {i < 2 && <span style={{ color: "#ff4655", fontWeight: 900, fontSize: 16 }}>:</span>}
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
                {FLASH_DEALS.map((d, i) => (
                    <div key={i} className="flash-card" onClick={() => setPage("topup")} style={{ cursor: "pointer", padding: 0, overflow: "hidden" }}>
                        <div style={{ height: 4, background: `linear-gradient(90deg,#ff6b35,#ff4655)` }}></div>
                        <div style={{ padding: 20 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                                <div style={{ fontSize: 32 }}>{d.emoji}</div>
                                <div style={{ background: "#ff455522", border: "1px solid #ff455566", borderRadius: 20, padding: "3px 10px", fontFamily: "'Orbitron',sans-serif", fontSize: 11, color: "#ff4655", fontWeight: 900 }}>-{d.pct}%</div>
                            </div>
                            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#64748b", marginBottom: 2 }}>{d.game}</div>
                            <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 700, color: "#e2e8f0", marginBottom: 10 }}>{d.pkg}</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 16, fontWeight: 900, color: "#00f5ff" }}>{formatRupiah(d.disc)}</div>
                                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#334155", textDecoration: "line-through" }}>{formatRupiah(d.orig)}</div>
                            </div>
                            {/* Progress bar */}
                            <div style={{ marginTop: 12, background: "#1e2d3d", borderRadius: 4, height: 6, overflow: "hidden" }}>
                                <div style={{ height: "100%", background: "linear-gradient(90deg,#ff6b35,#ff4655)", borderRadius: 4, width: `${40 + i * 15}%`, transition: "width 1s ease" }}></div>
                            </div>
                            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 11, color: "#475569", marginTop: 4 }}>{[68, 52, 81][i]}% terjual</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// ══ HOME PAGE ══
function HomePage({ setPage }) {
    const stats = [
        { label: "Transaksi", value: "50K+", icon: "⚡" },
        { label: "Pengguna", value: "12K+", icon: "👾" },
        { label: "Game", value: "20+", icon: "🎮" },
        { label: "Rating", value: "4.9★", icon: "⭐" },
    ];

    return (
        <div>
            {/* Hero */}
            <section style={{ position: "relative", overflow: "hidden", padding: "60px 20px 40px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 0%,#00f5ff0d 0%,transparent 60%),radial-gradient(ellipse 50% 40% at 80% 80%,#7c3aed0d 0%,transparent 60%)", pointerEvents: "none" }}></div>
                <div style={{ position: "relative", animation: "slideUp .6s ease" }}>
                    <div style={{ display: "inline-block", background: "#00f5ff15", border: "1px solid #00f5ff33", borderRadius: 20, padding: "5px 14px", fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#00f5ff", letterSpacing: 2, marginBottom: 18 }}>⚡ PLATFORM GAMING TERPERCAYA</div>
                    <h1 className="hero-title" style={{ fontFamily: "'Orbitron',sans-serif", fontSize: "clamp(32px,5vw,64px)", fontWeight: 900, lineHeight: 1.1, marginBottom: 16 }}>
                        <span style={{ color: "#fff" }}>TOP UP & </span>
                        <span style={{ background: "linear-gradient(135deg,#00f5ff,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>JOKI</span>
                        <br />
                        <span style={{ color: "#fff" }}>GAME </span>
                        <span style={{ color: "#00f5ff", textShadow: "0 0 30px #00f5ff" }}>TERBAIK</span>
                    </h1>
                    <p style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 16, color: "#64748b", maxWidth: 500, margin: "0 auto 28px", lineHeight: 1.7 }}>Top up diamond, UC, dan item game favoritmu. Atau boost rank dengan joki profesional — cepat, aman, dan terpercaya!</p>
                    <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                        <button className="neon-btn" style={{ padding: "12px 28px", fontSize: 12 }} onClick={() => setPage("topup")}>⚡ TOP UP SEKARANG</button>
                        <button className="purple-btn" style={{ padding: "12px 28px", fontSize: 12 }} onClick={() => setPage("joki")}>🎮 PAKET JOKI</button>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ padding: "0 20px 36px", maxWidth: 900, margin: "0 auto" }}>
                <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                    {stats.map(s => (
                        <div key={s.label} className="card" style={{ padding: "20px 16px", textAlign: "center" }}>
                            <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
                            <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 22, fontWeight: 900, color: "#00f5ff" }}>{s.value}</div>
                            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", letterSpacing: 1 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Banner Carousel */}
            <section style={{ padding: "0 20px 16px", maxWidth: 1100, margin: "0 auto" }}>
                <BannerCarousel setPage={setPage} />
            </section>

            {/* Flash Deals */}
            <FlashDeals setPage={setPage} />

            {/* Games */}
            <section style={{ padding: "0 20px 48px", maxWidth: 1100, margin: "0 auto" }}>
                <SectionTitle title="GAME TERSEDIA" sub="Top up 20+ game populer dengan harga terbaik" />
                <div className="games-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: 14 }}>
                    {GAMES.map(g => (
                        <div key={g.id} className="card" style={{ padding: "20px 14px", textAlign: "center", cursor: "pointer", position: "relative", overflow: "hidden" }} onClick={() => { }}>
                            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${g.color},transparent)` }}></div>
                            {g.tag && <div style={{ position: "absolute", top: 10, right: 10, background: g.tag === "HOT" ? "#ff455522" : g.tag === "BARU" ? "#7c3aed22" : "#00f5ff22", border: `1px solid ${g.tag === "HOT" ? "#ff455566" : g.tag === "BARU" ? "#7c3aed66" : "#00f5ff66"}`, borderRadius: 10, padding: "2px 7px", fontSize: 9, fontFamily: "'Orbitron',sans-serif", color: g.tag === "HOT" ? "#ff4655" : g.tag === "BARU" ? "#a78bfa" : "#00f5ff", fontWeight: 700 }}>{g.tag}</div>}
                            <img
                                src={g.img}
                                alt={g.name}
                                style={{
                                    width: "70px",
                                    height: "70px",
                                    objectFit: "cover",
                                    borderRadius: "12px",
                                    marginBottom: "8px",
                                    animation: "float 3s ease-in-out infinite"
                                }}
                            />
                            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, fontWeight: 700, color: "#e2e8f0" }}>{g.name}</div>
                            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 11, color: "#475569", marginTop: 3 }}>ab {formatRupiah(g.packages[0].price)}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Reviews */}
            <section style={{ padding: "0 20px 48px", maxWidth: 1100, margin: "0 auto" }}>
                <SectionTitle title="ULASAN PELANGGAN" sub="Ribuan pelanggan puas dengan layanan kami" />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 14 }}>
                    {REVIEWS.map((r, i) => (
                        <div key={i} className="card" style={{ padding: 20 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, alignItems: "flex-start" }}>
                                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#00f5ff,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 900, color: "#080b14", flexShrink: 0 }}>{r.avatar}</div>
                                    <div>
                                        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, color: "#e2e8f0", fontSize: 14 }}>{r.name}</div>
                                        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 11, color: "#7c3aed" }}>{r.game}</div>
                                    </div>
                                </div>
                                <div style={{ color: "#f5a623", fontSize: 13 }}>{"★".repeat(r.rating)}<span style={{ color: "#1e2d3d" }}>{"★".repeat(5 - r.rating)}</span></div>
                            </div>
                            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>"{r.text}"</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

// ══ TOP UP PAGE ══
function TopUpPage({ onOrder, user, setAuthModal, showNotif }) {
    const [selectedGame, setSelectedGame] = useState(null);
    const [userId, setUserId] = useState("");
    const [serverId, setServerId] = useState("");
    const [selectedPkg, setSelectedPkg] = useState(null);
    const [selectedPay, setSelectedPay] = useState(null);
    const [voucher, setVoucher] = useState("");
    const [discount, setDiscount] = useState(0);
    const [step, setStep] = useState(1);

    const game = GAMES.find(g => g.id === selectedGame);
    const pkg = game?.packages.find(p => p.id === selectedPkg);
    const finalPrice = pkg ? Math.round(pkg.price * (1 - discount / 100)) : 0;

    const applyVoucher = () => {
        const promo = PROMOS.find(p => p.code === voucher.toUpperCase());
        if (promo) { setDiscount(promo.disc); showNotif(`Voucher berhasil! Diskon ${promo.disc}% 🎉`); }
        else showNotif("Kode voucher tidak valid!", "error");
    };

    const handleCheckout = () => {
        if (!user) { setAuthModal("login"); return; }
        if (!userId) { showNotif("Masukkan ID game kamu!", "error"); return; }
        if (!selectedPay) { showNotif("Pilih metode pembayaran!", "error"); return; }
        onOrder({ type: "Top Up", game: game.name, item: pkg.label, amount: finalPrice });
    };

    return (
        <div className="page-pad" style={{ padding: "32px 20px", maxWidth: 1100, margin: "0 auto" }}>
            <SectionTitle title="TOP UP GAME" sub="Pilih game dan paket yang kamu inginkan" />

            <StepCard n={1} title="Pilih Game" active={step >= 1}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 10 }}>
                    {GAMES.map(g => (
                        <div key={g.id} className={`pkg-card${selectedGame === g.id ? " selected" : ""}`} onClick={() => { setSelectedGame(g.id); setSelectedPkg(null); setStep(2); }}>
                            <img
                                src={g.img}
                                alt={g.name}
                                style={{
                                    width: "50px",
                                    height: "50px",
                                    objectFit: "cover",
                                    borderRadius: "10px",
                                    marginBottom: "5px"
                                }}
                            />
                            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, fontWeight: 700, color: selectedGame === g.id ? "#00f5ff" : "#94a3b8" }}>{g.name}</div>
                        </div>
                    ))}
                </div>
            </StepCard>

            {selectedGame && (
                <>
                    <StepCard n={2} title="Masukkan ID Game" active={step >= 2}>
                        <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, maxWidth: 500 }}>
                            <div>
                                <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>USER ID *</label>
                                <input className="input-field" placeholder="Masukkan User ID" value={userId} onChange={e => { setUserId(e.target.value); setStep(3); }} />
                            </div>
                            <div>
                                <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>SERVER ID (jika ada)</label>
                                <input className="input-field" placeholder="Server ID" value={serverId} onChange={e => setServerId(e.target.value)} />
                            </div>
                        </div>
                    </StepCard>

                    <StepCard n={3} title="Pilih Nominal" active={step >= 3}>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 10 }}>
                            {game.packages.map(p => (
                                <div key={p.id} className={`pkg-card${selectedPkg === p.id ? " selected" : ""}`} onClick={() => { setSelectedPkg(p.id); setStep(4); }}>
                                    <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 700, color: selectedPkg === p.id ? "#00f5ff" : "#94a3b8", marginBottom: 6 }}>{p.label}</div>
                                    <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#e2e8f0", fontWeight: 700 }}>{formatRupiah(p.price)}</div>
                                </div>
                            ))}
                        </div>
                    </StepCard>

                    {selectedPkg && (
                        <>
                            <StepCard n={4} title="Pembayaran" active={step >= 4}>
                                <div style={{ marginBottom: 18 }}>
                                    <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", display: "block", marginBottom: 8 }}>KODE VOUCHER</label>
                                    <div style={{ display: "flex", gap: 10, maxWidth: 340 }}>
                                        <input className="input-field" placeholder="Masukkan kode promo" value={voucher} onChange={e => setVoucher(e.target.value)} />
                                        <button className="neon-btn" onClick={applyVoucher}>Pakai</button>
                                    </div>
                                    {discount > 0 && <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#34d399", marginTop: 6 }}>✓ Diskon {discount}% berhasil!</div>}
                                </div>
                                <div>
                                    <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", display: "block", marginBottom: 8 }}>METODE PEMBAYARAN</label>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 8, maxWidth: 500 }}>
                                        {PAYMENT_METHODS.map(pm => (
                                            <div key={pm.id} className={`pay-card${selectedPay === pm.id ? " selected" : ""}`} onClick={() => setSelectedPay(pm.id)}>
                                                <span>{pm.icon}</span>
                                                <span style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, fontWeight: 600, color: selectedPay === pm.id ? "#a78bfa" : "#94a3b8" }}>{pm.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </StepCard>

                            <div className="card" style={{ padding: 22, borderColor: "#00f5ff22", marginTop: 16 }}>
                                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, color: "#00f5ff", marginBottom: 14, letterSpacing: 2 }}>RINGKASAN PESANAN</div>
                                {[["Game", game.name], ["Paket", pkg.label], ["User ID", userId || "-"]].map(([k, v]) => (
                                    <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Rajdhani',sans-serif", fontSize: 14, marginBottom: 8 }}>
                                        <span style={{ color: "#64748b" }}>{k}</span><span style={{ color: k === "User ID" ? "#00f5ff" : "#e2e8f0" }}>{v}</span>
                                    </div>
                                ))}
                                {discount > 0 && (
                                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Rajdhani',sans-serif", fontSize: 14, marginBottom: 8 }}>
                                        <span style={{ color: "#64748b" }}>Diskon</span><span style={{ color: "#34d399" }}>-{discount}%</span>
                                    </div>
                                )}
                                <div style={{ borderTop: "1px solid #1e2d3d", paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, color: "#94a3b8" }}>TOTAL</span>
                                    <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#00f5ff" }}>{formatRupiah(finalPrice)}</span>
                                </div>
                                <button className="neon-btn" style={{ width: "100%", marginTop: 14, padding: 13, fontSize: 12 }} onClick={handleCheckout}>⚡ BAYAR SEKARANG</button>
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
}

// ══ JOKI PAGE ══
function JokiPage({ onOrder, user, setAuthModal }) {
    const [selectedService, setSelectedService] = useState(null);
    const [selectedRank, setSelectedRank] = useState(null);
    const [selectedPay, setSelectedPay] = useState(null);
    const [gameId, setGameId] = useState("");
    const [gamePass, setGamePass] = useState("");
    const [note, setNote] = useState("");

    const svc = JOKI_SERVICES.find((_, i) => i === selectedService);
    const price = svc && selectedRank !== null ? svc.prices[selectedRank] : null;

    const handleOrder = () => {
        if (!user) { setAuthModal("login"); return; }
        onOrder({ type: "Joki", game: svc.game, item: svc.ranks[selectedRank], amount: price });
    };

    return (
        <div className="page-pad" style={{ padding: "32px 20px", maxWidth: 1100, margin: "0 auto" }}>
            <SectionTitle title="JASA JOKI" sub="Boost rank akunmu dengan booster profesional berpengalaman" />

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 14, marginBottom: 36 }}>
                {JOKI_SERVICES.map((s, i) => (
                    <div key={i} className="card" onClick={() => { setSelectedService(i); setSelectedRank(null); }} style={{ padding: 22, cursor: "pointer", borderColor: selectedService === i ? s.color + "88" : "", background: selectedService === i ? s.color + "08" : "", position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${s.color},transparent)` }}></div>
                        <div style={{ fontSize: 32, marginBottom: 10 }}>{s.emoji}</div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 700, color: selectedService === i ? s.color : "#e2e8f0", marginBottom: 4 }}>{s.game}</div>
                        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#475569" }}>ab {formatRupiah(s.prices[0])} / rank</div>
                    </div>
                ))}
            </div>

            {selectedService !== null && (
                <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
                    <div>
                        <StepCard n={1} title="Pilih Rank Tujuan" active>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: 10 }}>
                                {svc.ranks.map((r, i) => (
                                    <div key={i} className={`pkg-card${selectedRank === i ? " selected" : ""}`} onClick={() => setSelectedRank(i)} style={{ textAlign: "left", padding: 12 }}>
                                        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, fontWeight: 600, color: selectedRank === i ? "#00f5ff" : "#94a3b8", marginBottom: 4 }}>{r}</div>
                                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 13, color: "#e2e8f0", fontWeight: 700 }}>{formatRupiah(svc.prices[i])}</div>
                                    </div>
                                ))}
                            </div>
                        </StepCard>
                        <StepCard n={2} title="Info Akun Game" active={selectedRank !== null}>
                            <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                                <div>
                                    <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>ID GAME / EMAIL *</label>
                                    <input className="input-field" placeholder="User ID / Email" value={gameId} onChange={e => setGameId(e.target.value)} />
                                </div>
                                <div>
                                    <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>PASSWORD GAME *</label>
                                    <input className="input-field" type="password" placeholder="Password akun" value={gamePass} onChange={e => setGamePass(e.target.value)} />
                                </div>
                            </div>
                            <div style={{ marginTop: 12 }}>
                                <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>CATATAN (opsional)</label>
                                <textarea className="input-field" placeholder="Catatan untuk booster..." value={note} onChange={e => setNote(e.target.value)} rows={3} style={{ resize: "none" }} />
                            </div>
                            <div style={{ marginTop: 10, background: "#ff465511", border: "1px solid #ff455544", borderRadius: 8, padding: "10px 14px" }}>
                                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#ff4655" }}>⚠️ Data akun aman & dijamin kerahasiaannya!</div>
                            </div>
                        </StepCard>
                        <StepCard n={3} title="Metode Pembayaran" active={selectedRank !== null}>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 8 }}>
                                {PAYMENT_METHODS.map(pm => (
                                    <div key={pm.id} className={`pay-card${selectedPay === pm.id ? " selected" : ""}`} onClick={() => setSelectedPay(pm.id)}>
                                        <span>{pm.icon}</span>
                                        <span style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, fontWeight: 600, color: selectedPay === pm.id ? "#a78bfa" : "#94a3b8" }}>{pm.label}</span>
                                    </div>
                                ))}
                            </div>
                        </StepCard>
                    </div>

                    <div>
                        <div className="card" style={{ padding: 22, borderColor: "#7c3aed44", position: "sticky", top: 80 }}>
                            <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, color: "#7c3aed", marginBottom: 14, letterSpacing: 2 }}>RINGKASAN JOKI</div>
                            <div style={{ background: svc.color + "11", border: `1px solid ${svc.color}33`, borderRadius: 10, padding: 14, textAlign: "center", marginBottom: 14 }}>
                                <div style={{ fontSize: 28 }}>{svc.emoji}</div>
                                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, color: svc.color, marginTop: 6 }}>{svc.game}</div>
                                {selectedRank !== null && <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#94a3b8", marginTop: 3 }}>{svc.ranks[selectedRank]}</div>}
                            </div>
                            {[["Game", svc.game], ["Layanan", selectedRank !== null ? svc.ranks[selectedRank] : "-"], ["Estimasi", "1–3 Hari"], ["Garansi", "100% Aman"]].map(([k, v]) => (
                                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Rajdhani',sans-serif", fontSize: 13, marginBottom: 8 }}>
                                    <span style={{ color: "#475569" }}>{k}</span><span style={{ color: k === "Garansi" ? "#34d399" : "#e2e8f0" }}>{v}</span>
                                </div>
                            ))}
                            <div style={{ borderTop: "1px solid #1e2d3d", paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                                <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, color: "#64748b" }}>TOTAL</span>
                                <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#a78bfa" }}>{price ? formatRupiah(price) : "—"}</span>
                            </div>
                            <button className="purple-btn" style={{ width: "100%", padding: 12, fontSize: 11, opacity: selectedRank === null ? .5 : 1 }} onClick={handleOrder} disabled={selectedRank === null}>🚀 PESAN JOKI SEKARANG</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ══ PROMO PAGE ══
function PromoPage({ showNotif }) {
    const [copied, setCopied] = useState(null);
    const copy = (code) => { setCopied(code); showNotif(`Kode ${code} disalin! 🎉`); setTimeout(() => setCopied(null), 2000); };
    const [flashTarget] = useState(() => Date.now() + 6 * 3600 * 1000);
    const { h, m, s } = useCountdown(flashTarget);
    const pad = n => String(n).padStart(2, "0");

    return (
        <div className="page-pad" style={{ padding: "32px 20px", maxWidth: 900, margin: "0 auto" }}>
            <SectionTitle title="PROMO & VOUCHER" sub="Dapatkan diskon spesial untuk setiap transaksi" />

            {/* Flash Alert */}
            <div style={{ background: "linear-gradient(135deg,#ff455511,#ff6b3511)", border: "1px solid #ff455544", borderRadius: 12, padding: "16px 20px", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 24, animation: "pulse 1s infinite" }}>⚡</span>
                    <div>
                        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 13, color: "#ff4655", fontWeight: 700 }}>FLASH SALE AKTIF!</div>
                        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#64748b" }}>Gunakan kode FLASH50 untuk diskon 50%</div>
                    </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b", marginRight: 4 }}>Berakhir:</div>
                    {[pad(h), pad(m), pad(s)].map((v, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <div style={{ background: "#ff455522", border: "1px solid #ff455544", borderRadius: 6, padding: "4px 8px", fontFamily: "'Orbitron',sans-serif", fontSize: 15, fontWeight: 900, color: "#ff4655" }}>{v}</div>
                            {i < 2 && <span style={{ color: "#ff4655", fontWeight: 900 }}>:</span>}
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
                {PROMOS.map((p, i) => (
                    <div key={i} className="card" style={{ padding: "20px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", borderColor: "#00f5ff22", flexWrap: "wrap", gap: 12 }}>
                        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                            <div style={{ background: "linear-gradient(135deg,#00f5ff15,#7c3aed15)", border: "1px solid #00f5ff33", borderRadius: 10, padding: "10px 16px", textAlign: "center", minWidth: 70 }}>
                                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 24, fontWeight: 900, color: "#00f5ff" }}>{p.disc}%</div>
                                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 10, color: "#475569" }}>DISKON</div>
                            </div>
                            <div>
                                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 15, fontWeight: 700, color: "#00f5ff", letterSpacing: 2, marginBottom: 3 }}>{p.code}</div>
                                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#64748b", marginBottom: 3 }}>{p.desc}</div>
                                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 11, color: "#334155" }}>📅 Berlaku hingga: {p.expiry}</div>
                            </div>
                        </div>
                        <button className="neon-btn" onClick={() => copy(p.code)} style={{ minWidth: 110, whiteSpace: "nowrap" }}>{copied === p.code ? "✓ Disalin!" : "Salin Kode"}</button>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: 36, background: "linear-gradient(135deg,#7c3aed15,#00f5ff08)", border: "1px solid #7c3aed33", borderRadius: 16, padding: "28px 24px", textAlign: "center" }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>🎰</div>
                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 16, color: "#a78bfa", marginBottom: 8 }}>PROMO SPESIAL WEEKEND</div>
                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#64748b" }}>Setiap Sabtu & Minggu, semua top up dapat diskon 15%</div>
                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#64748b", marginTop: 4 }}>Gunakan kode: <span style={{ color: "#00f5ff", fontFamily: "'Orbitron',sans-serif", fontWeight: 700 }}>WEEKEND15</span></div>
            </div>
        </div>
    );
}

// ══ RIWAYAT PAGE ══
function RiwayatPage({ transactions, user, setAuthModal }) {
    const [filter, setFilter] = useState("Semua");
    const filters = ["Semua", "Top Up", "Joki", "Sukses", "Proses", "Gagal"];

    if (!user) return (
        <div style={{ padding: "60px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>🔒</div>
            <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 18, color: "#00f5ff", marginBottom: 10 }}>LOGIN DIPERLUKAN</div>
            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#64748b", marginBottom: 22 }}>Masuk untuk melihat riwayat transaksi kamu</div>
            <button className="neon-btn" onClick={() => setAuthModal("login")}>LOGIN SEKARANG</button>
        </div>
    );

    const statusBadge = (s) => {
        const map = { Sukses: "success", Proses: "proses", Selesai: "selesai", Gagal: "gagal" };
        return <span className={`badge badge-${map[s] || "proses"}`}>{s}</span>;
    };

    const filtered = filter === "Semua" ? transactions
        : transactions.filter(t => t.type === filter || t.status === filter);

    return (
        <div className="page-pad" style={{ padding: "32px 20px", maxWidth: 1100, margin: "0 auto" }}>
            <SectionTitle title="RIWAYAT TRANSAKSI" sub="Semua riwayat top up dan joki akunmu" />

            {/* Filter Tabs */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                {filters.map(f => (
                    <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? "linear-gradient(135deg,#00f5ff22,#00f5ff11)" : "transparent", border: `1px solid ${filter === f ? "#00f5ff" : "#1e2d3d"}`, borderRadius: 8, color: filter === f ? "#00f5ff" : "#64748b", cursor: "pointer", padding: "7px 14px", fontFamily: "'Rajdhani',sans-serif", fontSize: 13, fontWeight: 600, transition: "all .2s" }}>
                        {f}
                    </button>
                ))}
                <div style={{ marginLeft: "auto", fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#475569", alignSelf: "center" }}>
                    {filtered.length} transaksi
                </div>
            </div>

            {/* Desktop Table */}
            <div className="card hide-mobile" style={{ overflow: "hidden" }}>
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid #1e2d3d", background: "#0a0d18" }}>
                                {["ID Transaksi", "Tipe", "Game", "Item", "Total", "Status", "Tanggal"].map(h => (
                                    <th key={h} style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 9, color: "#475569", letterSpacing: 2, padding: "12px 14px", textAlign: "left", textTransform: "uppercase" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((t, i) => (
                                <tr key={i} style={{ borderBottom: "1px solid #0f1623", transition: "background .15s" }} onMouseEnter={e => e.currentTarget.style.background = "#0f1623"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                                    <td style={{ padding: "12px 14px", fontFamily: "'Orbitron',sans-serif", fontSize: 10, color: "#00f5ff" }}>{t.id}</td>
                                    <td style={{ padding: "12px 14px" }}><span style={{ background: t.type === "Top Up" ? "#00f5ff11" : "#7c3aed11", border: `1px solid ${t.type === "Top Up" ? "#00f5ff33" : "#7c3aed33"}`, borderRadius: 6, padding: "3px 8px", fontFamily: "'Rajdhani',sans-serif", fontSize: 11, color: t.type === "Top Up" ? "#00f5ff" : "#a78bfa" }}>{t.type}</span></td>
                                    <td style={{ padding: "12px 14px", fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#e2e8f0" }}>{t.game}</td>
                                    <td style={{ padding: "12px 14px", fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#94a3b8" }}>{t.item}</td>
                                    <td style={{ padding: "12px 14px", fontFamily: "'Orbitron',sans-serif", fontSize: 12, color: "#e2e8f0", fontWeight: 700 }}>{formatRupiah(t.amount)}</td>
                                    <td style={{ padding: "12px 14px" }}>{statusBadge(t.status)}</td>
                                    <td style={{ padding: "12px 14px", fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#475569" }}>{t.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && <div style={{ textAlign: "center", padding: 48, fontFamily: "'Rajdhani',sans-serif", color: "#475569" }}>Tidak ada transaksi</div>}
            </div>

            {/* Mobile Cards */}
            <div className="show-mobile" style={{ flexDirection: "column", gap: 12 }}>
                {filtered.map((t, i) => (
                    <div key={i} className="card" style={{ padding: 16 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                            <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 10, color: "#00f5ff" }}>{t.id}</span>
                            {statusBadge(t.status)}
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                            <span style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#e2e8f0", fontWeight: 600 }}>{t.game}</span>
                            <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 900, color: "#00f5ff" }}>{formatRupiah(t.amount)}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#64748b" }}>{t.item}</span>
                            <span style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#334155" }}>{t.date}</span>
                        </div>
                    </div>
                ))}
                {filtered.length === 0 && <div style={{ textAlign: "center", padding: 40, fontFamily: "'Rajdhani',sans-serif", color: "#475569" }}>Tidak ada transaksi</div>}
            </div>
        </div>
    );
}

// ══ AUTH MODAL ══
function AuthModal({ mode, onClose, onLogin }) {
    const [isLogin, setIsLogin] = useState(mode === "login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const handleSubmit = () => {
        if (!email || !pass) return;
        onLogin({ name: name || email.split("@")[0], email });
    };

    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 9998, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)", padding: 16 }} onClick={onClose}>
            <div style={{ background: "#0f1623", border: "1px solid #00f5ff33", borderRadius: 16, padding: "36px 32px", width: "100%", maxWidth: 380, animation: "slideIn .3s ease", position: "relative" }} onClick={e => e.stopPropagation()}>
                <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: 18 }}>×</button>
                <div style={{ textAlign: "center", marginBottom: 28 }}>
                    <div style={{ fontSize: 32, marginBottom: 10 }}>⚡</div>
                    <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 18, fontWeight: 900, color: "#00f5ff" }}>{isLogin ? "LOGIN" : "DAFTAR"}</div>
                    <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#475569", marginTop: 3 }}>TopUp & Joki ID</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {!isLogin && <input className="input-field" placeholder="Nama Lengkap" value={name} onChange={e => setName(e.target.value)} />}
                    <input className="input-field" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                    <input className="input-field" placeholder="Password" type="password" value={pass} onChange={e => setPass(e.target.value)} />
                    <button className="neon-btn" style={{ width: "100%", padding: 13, marginTop: 4 }} onClick={handleSubmit}>{isLogin ? "⚡ MASUK" : "🚀 DAFTAR SEKARANG"}</button>
                </div>
                <div style={{ textAlign: "center", marginTop: 14, fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#475569" }}>
                    {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
                    <span style={{ color: "#00f5ff", cursor: "pointer" }} onClick={() => setIsLogin(!isLogin)}>{isLogin ? "Daftar" : "Login"}</span>
                </div>
            </div>
        </div>
    );
}

// ══ PAYMENT MODAL ══
function PaymentModal({ tx, onClose }) {
    return (
        <div onClick={onClose} style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "#000000cc", display: "flex",
            alignItems: "center", justifyContent: "center",
            backdropFilter: "blur(10px)", padding: 16,
            animation: "fadeIn .25s ease"
        }}>
            <div onClick={e => e.stopPropagation()} style={{
                background: "#0f1623", border: "1px solid #00f5ff44",
                borderRadius: 20, padding: "36px 32px 28px",
                width: "100%", maxWidth: 420, position: "relative",
                animation: "slideIn .38s cubic-bezier(.22,1,.36,1)",
                textAlign: "center"
            }}>
                <div style={{
                    width: 72, height: 72, borderRadius: "50%",
                    background: "linear-gradient(135deg,#00f5ff22,#34d39922)",
                    border: "2px solid #34d399",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 18px", fontSize: 32
                }}>✅</div>

                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#00f5ff", letterSpacing: 2, marginBottom: 4 }}>
                    PEMBAYARAN BERHASIL!
                </div>
                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#64748b", marginBottom: 24 }}>
                    Pesananmu sedang diproses
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, color: "#00f5ff" }}>{tx.id}</span>
                    <span className="badge badge-proses">● PROSES</span>
                </div>

                <div style={{ background: "#00f5ff08", border: "1px solid #00f5ff22", borderRadius: 12, padding: "16px 18px", marginBottom: 16, textAlign: "left" }}>
                    {[
                        ["Tipe", tx.type],
                        ["Game", tx.game],
                        ["Paket", tx.item],
                        ["Tanggal", tx.date],
                    ].map(([k, v]) => (
                        <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                            <span style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#64748b" }}>{k}</span>
                            <span style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 13, color: "#e2e8f0", fontWeight: 600 }}>{v}</span>
                        </div>
                    ))}
                </div>

                <div style={{ borderTop: "1px solid #1e2d3d", paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, color: "#94a3b8", letterSpacing: 2 }}>TOTAL BAYAR</span>
                    <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 24, fontWeight: 900, color: "#00f5ff" }}>{formatRupiah(tx.amount)}</span>
                </div>

                <div style={{ marginTop: 14, background: "#f5a62311", border: "1px solid #f5a62333", borderRadius: 8, padding: "10px 14px", fontFamily: "'Rajdhani',sans-serif", fontSize: 12, color: "#f5a623" }}>
                    ⚡ {tx.type === "Top Up" ? "Item akan masuk ke akunmu dalam 1–5 menit" : "Booster akan menghubungimu segera"}
                </div>

                <button className="neon-btn" style={{ width: "100%", marginTop: 20, padding: 13 }} onClick={onClose}>
                    ✓ LIHAT RIWAYAT TRANSAKSI
                </button>
            </div>
        </div>
    );
}

// ══ UI HELPERS ══
function SectionTitle({ title, sub }) {
    return (
        <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: "clamp(18px,3.5vw,28px)", fontWeight: 900, color: "#fff", letterSpacing: 3 }}>{title}</h2>
            {sub && <p style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 14, color: "#475569", marginTop: 6 }}>{sub}</p>}
            <div style={{ width: 50, height: 3, background: "linear-gradient(90deg,transparent,#00f5ff,transparent)", margin: "12px auto 0" }}></div>
        </div>
    );
}

function StepCard({ n, title, children, active }) {
    return (
        <div className="card" style={{ padding: 22, marginBottom: 16, opacity: active ? 1 : .5, transition: "opacity .3s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#00f5ff,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 900, color: "#080b14", flexShrink: 0 }}>{n}</div>
                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 700, color: "#e2e8f0", letterSpacing: 2 }}>{title}</div>
            </div>
            {children}
        </div>
    );
}