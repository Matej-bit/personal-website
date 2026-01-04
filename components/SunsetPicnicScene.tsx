'use client';

export default function SunsetPicnicScene() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Animated Sky Background */}
      <div className="absolute inset-0 animate-sky-transition bg-gradient-to-b from-sky-400 via-orange-300 via-60% to-rose-400" />

      {/* Stars (appear as sky darkens) */}
      <div className="absolute inset-0 animate-stars-appear">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 40}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Sun */}
      <div className="absolute animate-sun-set" style={{ left: '50%', transform: 'translateX(-50%)' }}>
        <div className="relative">
          {/* Sun glow */}
          <div className="absolute -inset-4 bg-yellow-300/50 rounded-full blur-xl animate-pulse-slow" />
          {/* Sun body */}
          <div className="w-24 h-24 bg-gradient-to-b from-yellow-300 to-orange-400 rounded-full shadow-lg">
            {/* Cute sun face */}
            <div className="relative w-full h-full">
              {/* Eyes */}
              <div className="absolute top-8 left-6 w-3 h-3 bg-orange-600 rounded-full" />
              <div className="absolute top-8 right-6 w-3 h-3 bg-orange-600 rounded-full" />
              {/* Smile */}
              <div className="absolute top-14 left-1/2 -translate-x-1/2 w-8 h-4 border-b-4 border-orange-600 rounded-b-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Clouds */}
      <Cloud className="animate-cloud-1" style={{ top: '10%' }} />
      <Cloud className="animate-cloud-2" style={{ top: '20%' }} />
      <Cloud className="animate-cloud-3" style={{ top: '5%' }} />

      {/* Birds */}
      <div className="absolute top-[15%] animate-bird-fly">
        <Bird />
      </div>
      <div className="absolute top-[25%] animate-bird-fly-2">
        <Bird />
      </div>

      {/* Background Hills */}
      <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
        {/* Far hill */}
        <path
          d="M0,400 L0,250 Q360,150 720,200 Q1080,250 1440,180 L1440,400 Z"
          fill="#4ade80"
          className="opacity-60"
        />
        {/* Middle hill */}
        <path
          d="M0,400 L0,280 Q200,200 500,250 Q800,300 1100,220 Q1300,180 1440,240 L1440,400 Z"
          fill="#22c55e"
          className="opacity-80"
        />
        {/* Front hill */}
        <path
          d="M0,400 L0,320 Q300,260 600,300 Q900,340 1200,280 Q1350,260 1440,300 L1440,400 Z"
          fill="#16a34a"
        />
      </svg>

      {/* Trees */}
      <Tree style={{ left: '5%', bottom: '18%' }} size="large" />
      <Tree style={{ left: '15%', bottom: '20%' }} size="medium" />
      <Tree style={{ right: '10%', bottom: '22%' }} size="large" />
      <Tree style={{ right: '20%', bottom: '19%' }} size="small" />

      {/* Grass Foreground */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-green-700 to-green-600" />

      {/* Picnic Scene */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2">
        {/* Picnic Blanket */}
        <div className="relative">
          <svg width="300" height="120" viewBox="0 0 300 120">
            {/* Blanket with checkered pattern */}
            <ellipse cx="150" cy="100" rx="140" ry="20" fill="#dc2626" />
            <defs>
              <pattern id="checkers" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect width="10" height="10" fill="#dc2626"/>
                <rect x="10" width="10" height="10" fill="#fecaca"/>
                <rect y="10" width="10" height="10" fill="#fecaca"/>
                <rect x="10" y="10" width="10" height="10" fill="#dc2626"/>
              </pattern>
            </defs>
            <ellipse cx="150" cy="90" rx="130" ry="35" fill="url(#checkers)" />
          </svg>

          {/* Family Members */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 flex items-end gap-4">
            {/* Dad */}
            <Person color="#3b82f6" height={60} />
            {/* Mom */}
            <Person color="#ec4899" height={55} />
            {/* Kid */}
            <Person color="#f59e0b" height={40} isKid />
          </div>

          {/* Picnic Basket */}
          <div className="absolute -top-16 left-16">
            <svg width="50" height="45" viewBox="0 0 50 45">
              {/* Basket body */}
              <path d="M5,20 L10,45 L40,45 L45,20 Z" fill="#92400e" />
              {/* Basket weave pattern */}
              <path d="M8,25 L42,25 M8,32 L42,32 M8,39 L42,39" stroke="#78350f" strokeWidth="2" />
              <path d="M15,20 L13,45 M25,20 L25,45 M35,20 L37,45" stroke="#78350f" strokeWidth="2" />
              {/* Lid */}
              <ellipse cx="25" cy="20" rx="22" ry="8" fill="#a16207" />
              {/* Handle */}
              <path d="M15,15 Q25,0 35,15" stroke="#78350f" strokeWidth="4" fill="none" />
            </svg>
          </div>

          {/* Food Items */}
          <div className="absolute -top-10 right-20">
            {/* Apple */}
            <svg width="20" height="24" viewBox="0 0 20 24">
              <circle cx="10" cy="14" r="9" fill="#ef4444" />
              <path d="M10,5 Q12,2 14,4" stroke="#22c55e" strokeWidth="2" fill="none" />
              <ellipse cx="10" cy="5" rx="2" ry="3" fill="#22c55e" />
            </svg>
          </div>

          <div className="absolute -top-8 right-8">
            {/* Sandwich */}
            <svg width="30" height="20" viewBox="0 0 30 20">
              <path d="M2,15 L5,5 L25,5 L28,15 Z" fill="#fbbf24" />
              <path d="M4,12 L26,12" stroke="#22c55e" strokeWidth="3" />
              <path d="M4,9 L26,9" stroke="#f87171" strokeWidth="2" />
            </svg>
          </div>

          {/* Dog */}
          <div className="absolute -top-20 -right-16 animate-tail-wag">
            <Dog />
          </div>
        </div>
      </div>

      {/* Butterflies */}
      <Butterfly className="animate-butterfly-1" style={{ bottom: '40%', left: '20%' }} />
      <Butterfly className="animate-butterfly-2" style={{ bottom: '50%', right: '25%' }} />

      {/* Flowers in foreground */}
      <div className="absolute bottom-8 left-[10%]">
        <Flower color="#ec4899" />
      </div>
      <div className="absolute bottom-10 left-[25%]">
        <Flower color="#f59e0b" />
      </div>
      <div className="absolute bottom-6 right-[15%]">
        <Flower color="#8b5cf6" />
      </div>
      <div className="absolute bottom-12 right-[30%]">
        <Flower color="#ec4899" />
      </div>
    </div>
  );
}

// Cloud Component
function Cloud({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <svg width="120" height="50" viewBox="0 0 120 50">
        <ellipse cx="30" cy="35" rx="25" ry="15" fill="white" opacity="0.9" />
        <ellipse cx="55" cy="25" rx="30" ry="20" fill="white" opacity="0.9" />
        <ellipse cx="85" cy="35" rx="25" ry="15" fill="white" opacity="0.9" />
      </svg>
    </div>
  );
}

// Tree Component
function Tree({ style, size }: { style?: React.CSSProperties; size: 'small' | 'medium' | 'large' }) {
  const scale = size === 'large' ? 1 : size === 'medium' ? 0.7 : 0.5;
  return (
    <div className="absolute animate-tree-sway" style={{ ...style, transform: `scale(${scale})` }}>
      <svg width="80" height="120" viewBox="0 0 80 120">
        {/* Trunk */}
        <rect x="32" y="70" width="16" height="50" fill="#92400e" rx="2" />
        {/* Foliage */}
        <ellipse cx="40" cy="50" rx="35" ry="45" fill="#15803d" />
        <ellipse cx="25" cy="40" rx="20" ry="25" fill="#16a34a" />
        <ellipse cx="55" cy="45" rx="22" ry="28" fill="#16a34a" />
      </svg>
    </div>
  );
}

// Person Component
function Person({ color, height, isKid }: { color: string; height: number; isKid?: boolean }) {
  return (
    <div className={isKid ? 'animate-kid-bounce' : ''}>
      <svg width="40" height={height + 20} viewBox={`0 0 40 ${height + 20}`}>
        {/* Head */}
        <circle cx="20" cy="12" r="10" fill="#fcd34d" />
        {/* Hair */}
        <ellipse cx="20" cy="8" rx="9" ry="5" fill={color === '#ec4899' ? '#78350f' : '#1c1917'} />
        {/* Eyes */}
        <circle cx="16" cy="12" r="2" fill="#1c1917" />
        <circle cx="24" cy="12" r="2" fill="#1c1917" />
        {/* Smile */}
        <path d="M16,17 Q20,21 24,17" stroke="#1c1917" strokeWidth="1.5" fill="none" />
        {/* Body */}
        <ellipse cx="20" cy={height - 5} rx="12" ry={height / 3} fill={color} />
        {/* Arms */}
        <ellipse cx="6" cy={height - 10} rx="5" ry="8" fill={color} />
        <ellipse cx="34" cy={height - 10} rx="5" ry="8" fill={color} />
      </svg>
    </div>
  );
}

// Dog Component
function Dog() {
  return (
    <svg width="50" height="35" viewBox="0 0 50 35">
      {/* Body */}
      <ellipse cx="25" cy="25" rx="18" ry="10" fill="#d97706" />
      {/* Head */}
      <circle cx="42" cy="18" r="8" fill="#d97706" />
      {/* Ear */}
      <ellipse cx="46" cy="12" rx="4" ry="6" fill="#92400e" />
      {/* Eye */}
      <circle cx="44" cy="17" r="2" fill="#1c1917" />
      {/* Nose */}
      <circle cx="48" cy="20" r="2" fill="#1c1917" />
      {/* Tail */}
      <path d="M5,20 Q-5,10 0,5" stroke="#d97706" strokeWidth="4" fill="none" strokeLinecap="round" className="origin-[5px_20px] animate-wag" />
      {/* Legs */}
      <rect x="15" y="30" width="4" height="8" fill="#d97706" rx="2" />
      <rect x="30" y="30" width="4" height="8" fill="#d97706" rx="2" />
    </svg>
  );
}

// Butterfly Component
function Butterfly({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <svg width="30" height="25" viewBox="0 0 30 25" className="animate-flutter">
        {/* Wings */}
        <ellipse cx="8" cy="10" rx="7" ry="10" fill="#f472b6" className="origin-[15px_12px] animate-wing-left" />
        <ellipse cx="22" cy="10" rx="7" ry="10" fill="#f472b6" className="origin-[15px_12px] animate-wing-right" />
        {/* Wing details */}
        <circle cx="8" cy="8" r="3" fill="#ec4899" />
        <circle cx="22" cy="8" r="3" fill="#ec4899" />
        {/* Body */}
        <ellipse cx="15" cy="12" rx="2" ry="8" fill="#1c1917" />
        {/* Antennae */}
        <path d="M14,4 Q10,0 8,2" stroke="#1c1917" strokeWidth="1" fill="none" />
        <path d="M16,4 Q20,0 22,2" stroke="#1c1917" strokeWidth="1" fill="none" />
      </svg>
    </div>
  );
}

// Flower Component
function Flower({ color }: { color: string }) {
  return (
    <svg width="30" height="40" viewBox="0 0 30 40" className="animate-flower-sway">
      {/* Stem */}
      <path d="M15,40 Q15,25 15,20" stroke="#22c55e" strokeWidth="2" fill="none" />
      {/* Leaf */}
      <ellipse cx="18" cy="30" rx="5" ry="3" fill="#22c55e" transform="rotate(30, 18, 30)" />
      {/* Petals */}
      <circle cx="15" cy="10" r="5" fill={color} />
      <circle cx="10" cy="15" r="5" fill={color} />
      <circle cx="20" cy="15" r="5" fill={color} />
      <circle cx="10" cy="8" r="5" fill={color} />
      <circle cx="20" cy="8" r="5" fill={color} />
      {/* Center */}
      <circle cx="15" cy="12" r="4" fill="#fbbf24" />
    </svg>
  );
}

// Bird Component
function Bird() {
  return (
    <svg width="20" height="10" viewBox="0 0 20 10">
      <path d="M0,5 Q5,0 10,5 Q15,0 20,5" stroke="#1c1917" strokeWidth="2" fill="none" />
    </svg>
  );
}