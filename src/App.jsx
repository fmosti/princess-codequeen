import { useState, useEffect, useCallback, useRef } from "react";

const GAME_WIDTH = 400;
const GAME_HEIGHT = 600;

// Color palette - warm, vibrant, Indian-inspired with Irish green accents
const COLORS = {
  saffron: "#FF6F00",
  deepPurple: "#4A148C",
  emerald: "#00C853",
  gold: "#FFD600",
  pink: "#FF4081",
  skyBlue: "#40C4FF",
  cream: "#FFF8E1",
  darkBg: "#1A0533",
  white: "#FFFFFF",
  coral: "#FF6B6B",
  mint: "#A8E6CF",
  lavender: "#C5B3E6",
};

// Yuki SVG - fluffy black & white Shih Tzu
const YukiSprite = ({ size = 40, happy = false, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" style={style}>
    {/* Body */}
    <ellipse cx="25" cy="35" rx="14" ry="12" fill="#f5f0e8" />
    <ellipse cx="25" cy="35" rx="14" ry="12" fill="#e8e0d0" opacity="0.3" />
    {/* Dark back fur */}
    <ellipse cx="25" cy="28" rx="12" ry="8" fill="#2d2d2d" />
    {/* Head */}
    <circle cx="25" cy="18" r="13" fill="#2d2d2d" />
    {/* Face fur - white muzzle */}
    <ellipse cx="25" cy="22" rx="8" ry="7" fill="#f5f0e8" />
    {/* Eyes */}
    <circle cx="20" cy="17" r="2.5" fill="#1a1a1a" />
    <circle cx="30" cy="17" r="2.5" fill="#1a1a1a" />
    <circle cx="20.8" cy="16.3" r="0.8" fill="white" />
    <circle cx="30.8" cy="16.3" r="0.8" fill="white" />
    {/* Nose */}
    <ellipse cx="25" cy="21" rx="2" ry="1.5" fill="#1a1a1a" />
    {/* Mouth */}
    {happy ? (
      <path d="M22 23 Q25 27 28 23" stroke="#1a1a1a" strokeWidth="1" fill="none" />
    ) : (
      <path d="M23 24 Q25 25 27 24" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
    )}
    {/* Fluffy ears */}
    <ellipse cx="13" cy="14" rx="5" ry="7" fill="#2d2d2d" />
    <ellipse cx="37" cy="14" rx="5" ry="7" fill="#2d2d2d" />
    {/* Tail - wagging if happy */}
    <path
      d={happy ? "M38 32 Q48 20 44 28" : "M38 32 Q44 26 42 30"}
      stroke="#2d2d2d"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    >
      {happy && (
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="-10 38 32;10 38 32;-10 38 32"
          dur="0.3s"
          repeatCount="indefinite"
        />
      )}
    </path>
    {/* Paws */}
    <ellipse cx="17" cy="44" rx="4" ry="3" fill="#f5f0e8" />
    <ellipse cx="33" cy="44" rx="4" ry="3" fill="#f5f0e8" />
  </svg>
);

// Neha character sprite
const NehaSprite = ({ size = 50, style = {}, holdingYuki = false }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 50 60" style={style}>
    {/* Hair */}
    <ellipse cx="25" cy="14" rx="13" ry="14" fill="#1a1a1a" />
    {/* Face */}
    <ellipse cx="25" cy="16" rx="10" ry="11" fill="#C68642" />
    {/* Eyes */}
    <ellipse cx="21" cy="15" rx="1.8" ry="2" fill="#1a1a1a" />
    <ellipse cx="29" cy="15" rx="1.8" ry="2" fill="#1a1a1a" />
    <circle cx="21.5" cy="14.5" r="0.6" fill="white" />
    <circle cx="29.5" cy="14.5" r="0.6" fill="white" />
    {/* Smile */}
    <path d="M20 20 Q25 25 30 20" stroke="#8B4513" strokeWidth="1.2" fill="none" />
    {/* Nose ring */}
    <circle cx="24" cy="18" r="0.8" fill={COLORS.gold} />
    {/* Crown / tiara */}
    <path d="M15 8 L19 3 L22 7 L25 1 L28 7 L31 3 L35 8" fill={COLORS.gold} stroke={COLORS.saffron} strokeWidth="0.5" />
    <circle cx="25" cy="4" r="1.5" fill={COLORS.pink} />
    {/* Hair flowing down */}
    <path d="M12 14 Q10 30 14 45" stroke="#1a1a1a" strokeWidth="3" fill="none" />
    <path d="M38 14 Q40 30 36 45" stroke="#1a1a1a" strokeWidth="3" fill="none" />
    {/* Lavender puffer jacket */}
    <rect x="14" y="26" rx="4" width="22" height="20" fill={COLORS.lavender} />
    <ellipse cx="25" cy="27" rx="11" ry="4" fill={COLORS.lavender} />
    {/* Jacket puff lines */}
    <line x1="14" y1="32" x2="36" y2="32" stroke="#b8a4d6" strokeWidth="0.5" />
    <line x1="14" y1="37" x2="36" y2="37" stroke="#b8a4d6" strokeWidth="0.5" />
    <line x1="14" y1="42" x2="36" y2="42" stroke="#b8a4d6" strokeWidth="0.5" />
    {/* Laptop bag strap */}
    <line x1="18" y1="27" x2="14" y2="46" stroke="#2d3748" strokeWidth="2" />
    {/* Legs */}
    <rect x="18" y="46" width="5" height="10" rx="2" fill="#4A6FA5" />
    <rect x="27" y="46" width="5" height="10" rx="2" fill="#4A6FA5" />
    {/* Shoes */}
    <ellipse cx="20" cy="57" rx="4" ry="2" fill="#333" />
    <ellipse cx="30" cy="57" rx="4" ry="2" fill="#333" />
    {holdingYuki && (
      <g transform="translate(28, 30) scale(0.5)">
        <YukiSprite size={30} happy={true} />
      </g>
    )}
  </svg>
);

// Collectible items
const CodeSnippet = ({ type, x, y }) => {
  const snippets = {
    git: { text: "git", color: COLORS.saffron },
    terraform: { text: "TF", color: COLORS.emerald },
    curly: { text: "{ }", color: COLORS.pink },
    semicolon: { text: ";", color: COLORS.skyBlue },
    treat: { text: "🦴", color: COLORS.gold },
    samosa: { text: "🥟", color: COLORS.saffron },
  };
  const s = snippets[type] || snippets.git;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 32,
        height: 32,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${s.color}44, ${s.color}22)`,
        border: `2px solid ${s.color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: type === "treat" || type === "samosa" ? 16 : 11,
        fontWeight: "bold",
        color: s.color,
        fontFamily: "'Fira Code', monospace",
        animation: "float 2s ease-in-out infinite",
        boxShadow: `0 0 10px ${s.color}44`,
      }}
    >
      {s.text}
    </div>
  );
};

// Bug obstacle
const BugObstacle = ({ type, x, y }) => {
  const bugs = {
    "404": "404: Dog Not Found",
    "503": "503 Timeout",
    null: "NullPointer",
    bug: "🐛 BUG",
  };
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        padding: "4px 10px",
        background: "rgba(255,0,0,0.15)",
        border: "1.5px solid #ff4444",
        borderRadius: 6,
        color: "#ff6666",
        fontSize: 10,
        fontFamily: "'Fira Code', monospace",
        fontWeight: "bold",
        whiteSpace: "nowrap",
      }}
    >
      {bugs[type] || bugs.bug}
    </div>
  );
};

// Ganesh blessing animation component
const GaneshBlessing = ({ visible }) => {
  if (!visible) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        textAlign: "center",
        animation: "fadeInUp 1s ease-out",
        zIndex: 100,
      }}
    >
      <div style={{ fontSize: 60 }}>🙏</div>
      <div
        style={{
          color: COLORS.gold,
          fontFamily: "'Playfair Display', serif",
          fontSize: 18,
          marginTop: 8,
          textShadow: `0 0 20px ${COLORS.gold}66`,
        }}
      >
        Om Gan Ganapataye Namaha
      </div>
      <div style={{ color: COLORS.cream, fontSize: 13, marginTop: 4, opacity: 0.8 }}>
        Safe travels, Princess
      </div>
    </div>
  );
};

// Paw print for level 3
const PawPrint = ({ x, y, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      fontSize: 20,
      opacity,
      transform: `rotate(${Math.random() * 30 - 15}deg)`,
    }}
  >
    🐾
  </div>
);

// Airplane SVG
const PlaneSprite = ({ size = 120, style = {} }) => (
  <svg width={size} height={size * 0.45} viewBox="0 0 120 54" style={style}>
    {/* Fuselage */}
    <ellipse cx="60" cy="30" rx="50" ry="12" fill="#e8e8e8" />
    <ellipse cx="60" cy="28" rx="48" ry="8" fill="#f5f5f5" />
    {/* Nose */}
    <path d="M110 30 Q120 28 118 32 Q116 34 110 32 Z" fill="#ccc" />
    {/* Tail */}
    <path d="M10 30 L4 10 L18 24 Z" fill="#2196F3" />
    <path d="M10 30 L6 40 L16 34 Z" fill="#1976D2" />
    {/* Wings */}
    <path d="M50 30 L40 48 L80 48 L70 30 Z" fill="#bbb" opacity="0.7" />
    <path d="M50 28 L42 8 L78 8 L70 28 Z" fill="#ccc" opacity="0.5" />
    {/* Windows */}
    {[30, 40, 50, 60, 70, 80, 90].map((wx, i) => (
      <circle key={i} cx={wx} cy="27" r="2" fill="#40C4FF" opacity="0.8" />
    ))}
    {/* Engine */}
    <ellipse cx="55" cy="44" rx="6" ry="4" fill="#999" />
    <ellipse cx="75" cy="44" rx="6" ry="4" fill="#999" />
    {/* Airline stripe */}
    <line x1="15" y1="30" x2="110" y2="30" stroke="#2196F3" strokeWidth="1.5" />
  </svg>
);

// Airport sign component
const AirportSign = ({ code, name, position, flag, active, onClick }) => (
  <div
    onClick={active ? onClick : undefined}
    style={{
      position: "absolute",
      ...position,
      background: active ? "rgba(0,200,80,0.25)" : "rgba(0,0,0,0.6)",
      borderRadius: 8,
      padding: "6px 12px",
      border: active ? `2px solid ${COLORS.emerald}` : "1px solid rgba(255,255,255,0.2)",
      backdropFilter: "blur(4px)",
      zIndex: 25,
      cursor: active ? "pointer" : "default",
      boxShadow: active ? `0 0 20px ${COLORS.emerald}66, 0 0 40px ${COLORS.emerald}22` : "none",
      animation: active ? "float 1.5s ease-in-out infinite" : "none",
      transition: "all 0.5s ease",
    }}
  >
    <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 14, color: active ? COLORS.emerald : COLORS.gold, fontWeight: "bold", letterSpacing: 2 }}>
      {flag} {code}
    </div>
    <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 8, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>
      {name}
    </div>
    {active && (
      <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 9, color: COLORS.emerald, marginTop: 4, textAlign: "center", animation: "blink 1.5s infinite" }}>
        ▶ TAP TO FLY
      </div>
    )}
  </div>
);

// Terminal typing effect
const TerminalLine = ({ text, delay = 0, color = COLORS.emerald }) => {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let timeout;
    timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i <= text.length) {
          setDisplayed(text.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 500);
        }
      }, 50);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color, marginBottom: 4 }}>
      <span style={{ color: COLORS.pink }}>$ </span>
      {displayed}
      {showCursor && <span style={{ animation: "blink 0.8s infinite" }}>▋</span>}
    </div>
  );
};

// Stars / particles background
const ParticleField = ({ count = 30, color = "white" }) => {
  const particles = useRef(
    Array.from({ length: count }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 2,
    }))
  ).current;

  return (
    <>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: color,
            opacity: 0.6,
            animation: `twinkle ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </>
  );
};

// Main Game Component
export default function PrincessCodeQueenGame() {
  const [screen, setScreen] = useState("title"); // title, intro, level1, level2, level3, level4, ending
  const [score, setScore] = useState(0);
  const [collected, setCollected] = useState([]);
  const [playerX, setPlayerX] = useState(180);
  const [playerY, setPlayerY] = useState(450);
  const [items, setItems] = useState([]);
  const [obstacles, setObstacles] = useState([]);
  const [showBlessing, setShowBlessing] = useState(false);
  const [levelComplete, setLevelComplete] = useState(false);
  const [pawPrints, setPawPrints] = useState([]);
  const [yukiFound, setYukiFound] = useState(false);
  const [messagePhase, setMessagePhase] = useState(0);
  const [collectPopups, setCollectPopups] = useState([]);
  const [allCollected, setAllCollected] = useState(false);
  const gameRef = useRef(null);
  const animRef = useRef(null);
  const touchStartRef = useRef(null);

  // Friendly names for collected items
  const itemFriendlyNames = {
    git: { name: "Git Commit", emoji: "💻" },
    terraform: { name: "Terraform", emoji: "🏗️" },
    curly: { name: "Code Block", emoji: "👩‍💻" },
    semicolon: { name: "Semicolon", emoji: "✨" },
    treat: { name: "Yuki's Treat", emoji: "🦴" },
    samosa: { name: "Samosa", emoji: "🥟" },
  };

  // Add a collect popup
  const triggerCollectPopup = useCallback((type, x, y) => {
    const id = Date.now() + Math.random();
    const info = itemFriendlyNames[type] || { name: type, emoji: "✨" };
    setCollectPopups((prev) => [...prev, { id, name: info.name, emoji: info.emoji, x, y }]);
    setTimeout(() => {
      setCollectPopups((prev) => prev.filter((p) => p.id !== id));
    }, 3000);
  }, []);

  // Generate items for each level
  const generateLevel = useCallback((level) => {
    setCollected([]);
    setLevelComplete(false);
    setAllCollected(false);
    setPlayerX(180);
    setPlayerY(450);
    setYukiFound(false);

    if (level === 1) {
      setItems([
        { id: 1, type: "git", x: 50, y: 150, collected: false },
        { id: 2, type: "samosa", x: 200, y: 100, collected: false },
        { id: 3, type: "curly", x: 300, y: 200, collected: false },
        { id: 4, type: "treat", x: 120, y: 300, collected: false },
        { id: 5, type: "terraform", x: 280, y: 350, collected: false },
      ]);
      setObstacles([]);
    } else if (level === 2) {
      setItems([
        { id: 1, type: "terraform", x: 60, y: 120, collected: false },
        { id: 2, type: "treat", x: 180, y: 80, collected: false },
        { id: 3, type: "semicolon", x: 300, y: 180, collected: false },
        { id: 4, type: "samosa", x: 100, y: 280, collected: false },
        { id: 5, type: "git", x: 250, y: 350, collected: false },
        { id: 6, type: "treat", x: 330, y: 300, collected: false },
      ]);
      setObstacles([
        { id: 1, type: "404", x: 140, y: 160 },
        { id: 2, type: "503", x: 220, y: 260 },
        { id: 3, type: "null", x: 60, y: 380 },
      ]);
    } else if (level === 3) {
      setPawPrints([
        { x: 40, y: 480 },
        { x: 90, y: 440 },
        { x: 160, y: 450 },
        { x: 220, y: 410 },
        { x: 180, y: 360 },
        { x: 110, y: 330 },
        { x: 60, y: 280 },
        { x: 100, y: 230 },
        { x: 180, y: 210 },
        { x: 260, y: 240 },
        { x: 310, y: 190 },
        { x: 280, y: 140 },
        { x: 320, y: 100 },
      ]);
      setItems([
        { id: 1, type: "treat", x: 40, y: 470, collected: false },
        { id: 2, type: "treat", x: 160, y: 440, collected: false },
        { id: 3, type: "treat", x: 180, y: 350, collected: false },
        { id: 4, type: "treat", x: 60, y: 270, collected: false },
        { id: 5, type: "treat", x: 180, y: 200, collected: false },
        { id: 6, type: "treat", x: 310, y: 180, collected: false },
        { id: 7, type: "treat", x: 320, y: 90, collected: false },
      ]);
      setObstacles([]);
    } else if (level === 4) {
      setItems([
        { id: 1, type: "treat", x: 100, y: 200, collected: false },
        { id: 2, type: "treat", x: 200, y: 150, collected: false },
        { id: 3, type: "treat", x: 300, y: 250, collected: false },
        { id: 4, type: "samosa", x: 150, y: 350, collected: false },
      ]);
      setObstacles([
        { id: 1, type: "bug", x: 80, y: 300 },
        { id: 2, type: "503", x: 250, y: 180 },
      ]);
    }
  }, []);

  // Touch / click movement
  const handleGameClick = useCallback(
    (e) => {
      if (levelComplete) return;
      const rect = gameRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
      const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;

      // Scale to game coordinates
      const scaleX = GAME_WIDTH / rect.width;
      const scaleY = GAME_HEIGHT / rect.height;
      const targetX = Math.max(0, Math.min(GAME_WIDTH - 50, x * scaleX - 25));
      const targetY = Math.max(0, Math.min(GAME_HEIGHT - 60, y * scaleY - 30));

      setPlayerX(targetX);
      setPlayerY(targetY);
    },
    [levelComplete]
  );

  // Collision detection
  useEffect(() => {
    if (screen.startsWith("level")) {
      const checkCollisions = () => {
        setItems((prev) => {
          let newScore = 0;
          const newlyCollected = [];
          const updated = prev.map((item) => {
            if (item.collected) return item;
            const dx = playerX + 25 - (item.x + 16);
            const dy = playerY + 30 - (item.y + 16);
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 35) {
              newScore++;
              newlyCollected.push(item);
              return { ...item, collected: true };
            }
            return item;
          });
          if (newScore > 0) {
            setScore((s) => s + newScore * 10);
            setCollected((c) => [...c, ...newlyCollected.map((i) => i.type)]);
            newlyCollected.forEach((item) => {
              triggerCollectPopup(item.type, item.x, item.y);
            });
          }

          // Check if all collected
          if (updated.every((i) => i.collected) && !allCollected && !levelComplete) {
            if (screen === "level3") {
              // Level 3: finding Yuki completes the level directly
              setAllCollected(true);
              setLevelComplete(true);
              setYukiFound(true);
            } else {
              // Levels 1, 2, 4: all collected, now click destination
              setAllCollected(true);
            }
          }

          return updated;
        });
      };
      const interval = setInterval(checkCollisions, 100);
      return () => clearInterval(interval);
    }
  }, [playerX, playerY, screen, levelComplete, allCollected]);

  // Level backgrounds
  const getLevelBg = (level) => {
    switch (level) {
      case "level1":
        return `linear-gradient(180deg, #1a237e 0%, #283593 40%, #3949ab 70%, ${COLORS.deepPurple} 100%)`;
      case "level2":
        return `linear-gradient(180deg, #0d47a1 0%, #1565c0 30%, #42a5f5 60%, #90caf9 100%)`;
      case "level3":
        return `linear-gradient(180deg, #ff8f00 0%, #ffa726 30%, #ffcc02 60%, #fff8e1 100%)`;
      case "level4":
        return `linear-gradient(180deg, #1b5e20 0%, #2e7d32 30%, #43a047 60%, #a5d6a7 100%)`;
      default:
        return COLORS.darkBg;
    }
  };

  const renderTitleScreen = () => (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: `radial-gradient(ellipse at 50% 30%, ${COLORS.deepPurple}, ${COLORS.darkBg})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={() => setScreen("intro")}
    >
      <ParticleField count={40} color={COLORS.gold} />
      <div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
        <div
          style={{
            fontSize: 14,
            color: COLORS.gold,
            fontFamily: "'Fira Code', monospace",
            marginBottom: 8,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          A Game For
        </div>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 36,
            color: COLORS.cream,
            margin: "0 0 4px 0",
            textShadow: `0 0 30px ${COLORS.gold}66, 0 0 60px ${COLORS.pink}33`,
            lineHeight: 1.1,
          }}
        >
          Princess
        </h1>
        <h1
          style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: 22,
            color: COLORS.pink,
            margin: "0 0 16px 0",
            textShadow: `0 0 20px ${COLORS.pink}44`,
          }}
        >
          CodeQueen
        </h1>
        <div style={{ margin: "16px 0" }}>
          <NehaSprite size={70} />
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 16,
            color: COLORS.lavender,
            marginTop: 12,
            fontStyle: "italic",
          }}
        >
          Operation: Ship Yuki 🐾
        </div>
        <div
          style={{
            marginTop: 30,
            color: COLORS.gold,
            fontSize: 13,
            fontFamily: "'Fira Code', monospace",
            animation: "blink 1.5s infinite",
          }}
        >
          [ tap to start ]
        </div>
      </div>
    </div>
  );

  const renderIntro = () => (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#0d1117",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 30,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "#161b22",
          borderRadius: 8,
          padding: 20,
          border: `1px solid #30363d`,
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
        </div>
        <TerminalLine text="ssh neha@ireland.prod" delay={200} />
        <TerminalLine text="echo 'Missing someone...'" delay={1200} color={COLORS.cream} />
        <TerminalLine text="curl -X GET india.home/yuki" delay={2400} />
        <TerminalLine text="STATUS: 404 Dog Not Found 😢" delay={3600} color={COLORS.coral} />
        <TerminalLine text='git commit -m "going to get my boy"' delay={4800} />
        <TerminalLine text="deploy --destination=dublin --cargo=yuki" delay={6000} color={COLORS.gold} />
      </div>
      <div
        style={{
          marginTop: 24,
          textAlign: "center",
          color: COLORS.cream,
          fontFamily: "'Playfair Display', serif",
          fontSize: 16,
          opacity: 0,
          animation: "fadeIn 1s ease-out 7.5s forwards",
        }}
      >
        Time to bring Yuki home.
      </div>
      <div
        style={{
          marginTop: 20,
          textAlign: "center",
          opacity: 0,
          animation: "fadeIn 1s ease-out 8.5s forwards",
        }}
      >
        <button
          onClick={() => {
            generateLevel(1);
            setScreen("level1");
          }}
          style={{
            background: `linear-gradient(135deg, ${COLORS.saffron}, ${COLORS.pink})`,
            border: "none",
            color: "white",
            padding: "12px 32px",
            borderRadius: 25,
            fontFamily: "'Fira Code', monospace",
            fontSize: 14,
            cursor: "pointer",
            boxShadow: `0 4px 20px ${COLORS.saffron}44`,
          }}
        >
          Let's Go! 🛫
        </button>
      </div>
    </div>
  );

  const renderLevelHeader = (title, subtitle, levelNum) => (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        padding: "10px 16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "rgba(0,0,0,0.3)",
        backdropFilter: "blur(5px)",
        zIndex: 20,
      }}
    >
      <div>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 10, color: COLORS.gold, letterSpacing: 2 }}>
          LEVEL {levelNum}
        </div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, color: "white" }}>{title}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 18, color: COLORS.gold }}>
          {score}
        </div>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 9, color: "rgba(255,255,255,0.6)" }}>
          {items.filter((i) => i.collected).length}/{items.length} collected
        </div>
      </div>
    </div>
  );

  const renderLevelComplete = (nextLevel, message) => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        animation: "fadeIn 0.5s ease-out",
        backdropFilter: "blur(4px)",
      }}
    >
      <div style={{ fontSize: 40, marginBottom: 8 }}>✨</div>
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 22,
          color: COLORS.gold,
          marginBottom: 8,
        }}
      >
        Level Complete!
      </div>
      <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: COLORS.cream, marginBottom: 20, textAlign: "center", padding: "0 20px" }}>
        {message}
      </div>
      <button
        onClick={() => {
          if (nextLevel === "ending") {
            setScreen("ending");
          } else {
            const num = parseInt(nextLevel.replace("level", ""));
            generateLevel(num);
            setScreen(nextLevel);
          }
        }}
        style={{
          background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.skyBlue})`,
          border: "none",
          color: "white",
          padding: "10px 28px",
          borderRadius: 25,
          fontFamily: "'Fira Code', monospace",
          fontSize: 13,
          cursor: "pointer",
          boxShadow: `0 4px 20px ${COLORS.emerald}44`,
        }}
      >
        Continue →
      </button>
    </div>
  );

  // Render collect popups - reusable across levels
  const renderCollectPopups = () => (
    <>
      {collectPopups.map((popup) => (
        <div
          key={popup.id}
          style={{
            position: "absolute",
            left: popup.x,
            top: popup.y,
            zIndex: 60,
            pointerEvents: "none",
            animation: "collectPop 3s ease-out forwards",
          }}
        >
          <div
            style={{
              background: "rgba(0,0,0,0.75)",
              borderRadius: 12,
              padding: "6px 14px",
              border: `1.5px solid ${COLORS.gold}`,
              backdropFilter: "blur(6px)",
              whiteSpace: "nowrap",
              boxShadow: `0 0 16px ${COLORS.gold}44`,
            }}
          >
            <span style={{ fontSize: 16, marginRight: 4 }}>{popup.emoji}</span>
            <span
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                color: COLORS.gold,
                fontWeight: "bold",
              }}
            >
              {popup.name}
            </span>
            <span
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 11,
                color: COLORS.emerald,
                marginLeft: 6,
              }}
            >
              +10
            </span>
          </div>
        </div>
      ))}
    </>
  );

  const renderLevel1 = () => (
    <div
      ref={gameRef}
      style={{
        width: "100%",
        height: "100%",
        background: getLevelBg("level1"),
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={handleGameClick}
      onTouchStart={handleGameClick}
    >
      <ParticleField count={20} color={COLORS.gold} />
      {renderLevelHeader("Dublin Departure", "Pack your bags, Neha!", 1)}

      {/* Dublin Airport departure sign */}
      <AirportSign
        code="DUB"
        name="Dublin Airport"
        flag="🇮🇪"
        position={{ top: 55, right: 10 }}
        active={allCollected && !levelComplete}
        onClick={(e) => {
          e.stopPropagation();
          setLevelComplete(true);
        }}
      />

      {/* Dublin skyline silhouette */}
      <div style={{ position: "absolute", bottom: 80, left: 0, right: 0 }}>
        <svg width="100%" height="120" viewBox="0 0 400 120" preserveAspectRatio="none">
          <rect x="30" y="40" width="40" height="80" fill="rgba(0,0,0,0.3)" rx="2" />
          <rect x="80" y="60" width="30" height="60" fill="rgba(0,0,0,0.25)" rx="2" />
          <rect x="140" y="20" width="25" height="100" fill="rgba(0,0,0,0.3)" rx="2" />
          <circle cx="152" cy="15" r="8" fill="rgba(0,0,0,0.3)" />
          <rect x="200" y="50" width="50" height="70" fill="rgba(0,0,0,0.25)" rx="2" />
          <rect x="270" y="30" width="35" height="90" fill="rgba(0,0,0,0.3)" rx="2" />
          <rect x="320" y="55" width="45" height="65" fill="rgba(0,0,0,0.25)" rx="2" />
        </svg>
      </div>

      {/* Ground */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background: `linear-gradient(180deg, #1a472a, #0d2818)`,
        }}
      />

      {/* Items */}
      {items.map(
        (item) =>
          !item.collected && <CodeSnippet key={item.id} type={item.type} x={item.x} y={item.y} />
      )}

      {/* Player */}
      <div
        style={{
          position: "absolute",
          left: playerX,
          top: playerY,
          transition: "all 0.3s ease-out",
          zIndex: 10,
        }}
      >
        <NehaSprite size={50} />
      </div>

      {/* Instructions */}
      {!items.some((i) => i.collected) && (
        <div
          style={{
            position: "absolute",
            bottom: 100,
            left: 0,
            right: 0,
            textAlign: "center",
            color: "rgba(255,255,255,0.85)",
            fontFamily: "'Fira Code', monospace",
            fontSize: 11,
            animation: "blink 2s infinite",
            padding: "0 20px",
            lineHeight: 1.6,
          }}
        >
          Collect all items for your trip! ✈️
          <br />
          <span style={{ fontSize: 10, opacity: 0.6 }}>tap anywhere to move</span>
        </div>
      )}

      {/* Collect popups */}
      {renderCollectPopups()}

      {levelComplete &&
        renderLevelComplete(
          "level2",
          "Bags packed! Laptop ✓ Samosas ✓ Yuki treats ✓\nHeading to Dublin Airport! ✈️"
        )}
    </div>
  );

  const renderLevel2 = () => (
    <div
      ref={gameRef}
      style={{
        width: "100%",
        height: "100%",
        background: getLevelBg("level2"),
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={handleGameClick}
      onTouchStart={handleGameClick}
    >
      {renderLevelHeader("Dublin → Bangalore", "Collect items from the plane!", 2)}

      {/* Airport signs */}
      <AirportSign code="BLR" name="Kempegowda Int'l" flag="🇮🇳" position={{ top: 55, right: 10 }}
        active={allCollected && !levelComplete}
        onClick={(e) => {
          e.stopPropagation();
          setLevelComplete(true);
        }}
      />
      <AirportSign code="DUB" name="Dublin Airport" flag="🇮🇪" position={{ bottom: 90, left: 10 }} />

      {/* Flight path dotted line */}
      <svg style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }} viewBox="0 0 400 600">
        <path d="M60 80 Q200 250 350 520" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="8 6" fill="none" />
      </svg>

      {/* Clouds */}
      {[
        { x: "10%", y: "20%", w: 80 },
        { x: "60%", y: "15%", w: 100 },
        { x: "30%", y: "40%", w: 70 },
        { x: "75%", y: "55%", w: 90 },
        { x: "5%", y: "65%", w: 60 },
      ].map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: c.x,
            top: c.y,
            width: c.w,
            height: c.w * 0.5,
            background: "rgba(255,255,255,0.2)",
            borderRadius: "50%",
            filter: "blur(4px)",
          }}
        />
      ))}

      {/* Cloud labels (Azure/AWS joke) */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          right: "15%",
          color: "rgba(255,255,255,0.3)",
          fontFamily: "'Fira Code', monospace",
          fontSize: 9,
        }}
      >
        ☁️ us-east-1
      </div>
      <div
        style={{
          position: "absolute",
          top: "38%",
          left: "20%",
          color: "rgba(255,255,255,0.3)",
          fontFamily: "'Fira Code', monospace",
          fontSize: 9,
        }}
      >
        ☁️ azure-westeurope
      </div>

      {/* Items */}
      {items.map(
        (item) =>
          !item.collected && <CodeSnippet key={item.id} type={item.type} x={item.x} y={item.y} />
      )}

      {/* Obstacles */}
      {obstacles.map((obs) => (
        <BugObstacle key={obs.id} type={obs.type} x={obs.x} y={obs.y} />
      ))}

      {/* Plane + Neha on top */}
      <div
        style={{
          position: "absolute",
          left: playerX - 35,
          top: playerY + 15,
          transition: "all 0.3s ease-out",
          zIndex: 8,
        }}
      >
        <PlaneSprite size={120} />
      </div>
      <div
        style={{
          position: "absolute",
          left: playerX,
          top: playerY - 30,
          transition: "all 0.3s ease-out",
          zIndex: 10,
        }}
      >
        <NehaSprite size={45} />
      </div>

      {/* Collect popups */}
      {renderCollectPopups()}

      {levelComplete &&
        renderLevelComplete(
          "level3",
          "Landed at Bangalore! 🇮🇳\nNow... where's that fluffy boy hiding?"
        )}
    </div>
  );

  const renderLevel3 = () => (
    <div
      ref={gameRef}
      style={{
        width: "100%",
        height: "100%",
        background: getLevelBg("level3"),
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={handleGameClick}
      onTouchStart={handleGameClick}
    >
      {renderLevelHeader("Finding Yuki", "Follow the paw prints!", 3)}

      {/* Decorative elements - Indian street */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "10%",
          fontSize: 30,
          opacity: 0.3,
        }}
      >
        🛕
      </div>
      <div
        style={{
          position: "absolute",
          top: "25%",
          right: "10%",
          fontSize: 24,
          opacity: 0.3,
        }}
      >
        🪔
      </div>
      <div
        style={{
          position: "absolute",
          top: "60%",
          left: "70%",
          fontSize: 20,
          opacity: 0.3,
        }}
      >
        🌺
      </div>

      {/* Paw prints trail */}
      {pawPrints.map((p, i) => (
        <PawPrint key={i} x={p.x} y={p.y} opacity={0.4 + i * 0.12} />
      ))}

      {/* Items (treats along the trail) */}
      {items.map(
        (item) =>
          !item.collected && <CodeSnippet key={item.id} type={item.type} x={item.x} y={item.y} />
      )}

      {/* Yuki waiting at the end! */}
      {!yukiFound && (
        <div
          style={{
            position: "absolute",
            left: 310,
            top: 60,
            animation: "float 2s ease-in-out infinite",
          }}
        >
          <YukiSprite size={45} happy={false} />
          <div
            style={{
              textAlign: "center",
              fontFamily: "'Fira Code', monospace",
              fontSize: 8,
              color: "rgba(0,0,0,0.5)",
              marginTop: 2,
            }}
          >
            *waiting*
          </div>
        </div>
      )}

      {/* Player */}
      <div
        style={{
          position: "absolute",
          left: playerX,
          top: playerY,
          transition: "all 0.3s ease-out",
          zIndex: 10,
        }}
      >
        <NehaSprite size={50} holdingYuki={yukiFound} />
      </div>

      {/* Collect popups */}
      {renderCollectPopups()}

      {levelComplete &&
        renderLevelComplete(
          "level4",
          "YUKI! 🐾💕\nHe's been waiting for you, Princess!\nTime to fly home... together."
        )}
    </div>
  );

  const renderLevel4 = () => (
    <div
      ref={gameRef}
      style={{
        width: "100%",
        height: "100%",
        background: getLevelBg("level4"),
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={handleGameClick}
      onTouchStart={handleGameClick}
    >
      {renderLevelHeader("Bangalore → Dublin", "Fly home together!", 4)}

      {/* Airport signs */}
      <AirportSign code="DUB" name="Dublin Airport" flag="🇮🇪" position={{ top: 55, right: 10 }}
        active={allCollected && !levelComplete}
        onClick={(e) => {
          e.stopPropagation();
          setLevelComplete(true);
        }}
      />
      <AirportSign code="BLR" name="Kempegowda Int'l" flag="🇮🇳" position={{ bottom: 90, left: 10 }} />

      {/* Flight path dotted line */}
      <svg style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }} viewBox="0 0 400 600">
        <path d="M60 80 Q200 250 350 520" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="8 6" fill="none" />
      </svg>

      {/* Irish landscape hint */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120 }}>
        <svg width="100%" height="120" viewBox="0 0 400 120" preserveAspectRatio="none">
          <path d="M0 60 Q50 20 100 50 Q150 80 200 40 Q250 10 300 50 Q350 70 400 30 L400 120 L0 120 Z" fill="#2e7d32" />
          <path d="M0 80 Q80 50 160 75 Q240 100 320 65 Q360 50 400 70 L400 120 L0 120 Z" fill="#1b5e20" />
        </svg>
      </div>

      {/* Cliffs of Moher silhouette */}
      <div style={{ position: "absolute", bottom: 100, right: 20, opacity: 0.3 }}>
        <svg width="80" height="60" viewBox="0 0 80 60">
          <path d="M0 60 L5 20 L15 15 L20 25 L30 10 L40 18 L50 5 L60 12 L70 8 L80 60 Z" fill="#1a472a" />
        </svg>
      </div>

      {/* Clouds */}
      {[
        { x: "15%", y: "25%", w: 70 },
        { x: "55%", y: "18%", w: 90 },
        { x: "80%", y: "45%", w: 60 },
      ].map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: c.x,
            top: c.y,
            width: c.w,
            height: c.w * 0.5,
            background: "rgba(255,255,255,0.15)",
            borderRadius: "50%",
            filter: "blur(4px)",
          }}
        />
      ))}

      {/* Items */}
      {items.map(
        (item) =>
          !item.collected && <CodeSnippet key={item.id} type={item.type} x={item.x} y={item.y} />
      )}

      {/* Obstacles */}
      {obstacles.map((obs) => (
        <BugObstacle key={obs.id} type={obs.type} x={obs.x} y={obs.y} />
      ))}

      {/* Plane + Neha & Yuki on top */}
      <div
        style={{
          position: "absolute",
          left: playerX - 35,
          top: playerY + 15,
          transition: "all 0.3s ease-out",
          zIndex: 8,
        }}
      >
        <PlaneSprite size={130} />
      </div>
      <div
        style={{
          position: "absolute",
          left: playerX,
          top: playerY - 30,
          transition: "all 0.3s ease-out",
          zIndex: 10,
        }}
      >
        <NehaSprite size={42} />
      </div>
      <div
        style={{
          position: "absolute",
          left: playerX + 48,
          top: playerY - 18,
          transition: "all 0.3s ease-out",
          zIndex: 10,
        }}
      >
        <YukiSprite size={30} happy={true} />
      </div>

      {/* Collect popups */}
      {renderCollectPopups()}

      {levelComplete &&
        renderLevelComplete(
          "ending",
          'deploy --status=SUCCESS ✅\n"Welcome Home, Princess & Yuki"\nSuccessfully Shipped to Production 🇮🇪🐾'
        )}
    </div>
  );

  const renderEnding = () => (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: `radial-gradient(ellipse at 50% 40%, ${COLORS.deepPurple}, ${COLORS.darkBg})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ParticleField count={50} color={COLORS.gold} />

      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 30px" }}>
        {/* Neha + Yuki reunion */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            gap: 8,
            marginBottom: 24,
            animation: "fadeInUp 1s ease-out",
          }}
        >
          <NehaSprite size={70} />
          <YukiSprite size={45} happy={true} />
        </div>

        {/* Welcome sign */}
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: 12,
            padding: "16px 24px",
            marginBottom: 24,
            border: `1px solid ${COLORS.gold}33`,
            animation: "fadeIn 1s ease-out 0.5s both",
          }}
        >
          <div
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: 10,
              color: COLORS.emerald,
              marginBottom: 6,
            }}
          >
            deploy --status=SUCCESS ✅
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 18,
              color: COLORS.gold,
            }}
          >
            Welcome Home
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 14,
              color: COLORS.cream,
            }}
          >
            Princess Neha & Yuki 🐾
          </div>
          <div
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: 10,
              color: COLORS.emerald,
              marginTop: 8,
            }}
          >
            Score: {score} | Status: Home 🇮🇪
          </div>
        </div>

        {/* Francesco's heartfelt message */}
        <div
          style={{
            animation: "fadeIn 1.5s ease-out 1.5s both",
          }}
        >
          <div
            style={{
              width: 40,
              height: 1,
              background: `linear-gradient(to right, transparent, ${COLORS.gold}, transparent)`,
              margin: "0 auto 16px",
            }}
          />
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20,
              color: COLORS.cream,
              lineHeight: 1.6,
              fontStyle: "italic",
              textShadow: `0 0 30px ${COLORS.gold}22`,
            }}
          >
            "The secret of Happiness
            <br />
            is receive and gave love…
            <br />
            go and get him!"
          </div>
          <div
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: 12,
              color: COLORS.lavender,
              marginTop: 16,
              opacity: 0.8,
            }}
          >
            — always in your corner, Fabio ❤️
          </div>
        </div>

        {/* Replay */}
        <button
          onClick={() => {
            setScore(0);
            setScreen("title");
          }}
          style={{
            marginTop: 30,
            background: "transparent",
            border: `1px solid ${COLORS.gold}44`,
            color: COLORS.gold,
            padding: "8px 24px",
            borderRadius: 20,
            fontFamily: "'Fira Code', monospace",
            fontSize: 11,
            cursor: "pointer",
            animation: "fadeIn 1s ease-out 3s both",
          }}
        >
          Play Again 🎮
        </button>
      </div>
    </div>
  );

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 420,
        margin: "0 auto",
        aspectRatio: "2/3",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        position: "relative",
        fontFamily: "sans-serif",
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Fira+Code:wght@400;600&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        @keyframes collectPop {
          0% { opacity: 0; transform: translate(-50%, 0) scale(0.5); }
          10% { opacity: 1; transform: translate(-50%, -10px) scale(1.1); }
          20% { transform: translate(-50%, -15px) scale(1); }
          70% { opacity: 1; transform: translate(-50%, -20px) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50px) scale(0.8); }
        }
      `}</style>

      {screen === "title" && renderTitleScreen()}
      {screen === "intro" && renderIntro()}
      {screen === "level1" && renderLevel1()}
      {screen === "level2" && renderLevel2()}
      {screen === "level3" && renderLevel3()}
      {screen === "level4" && renderLevel4()}
      {screen === "ending" && renderEnding()}
    </div>
  );
}
