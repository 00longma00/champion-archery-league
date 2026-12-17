// Shared archer avatar artwork and seasonal theme packs (browser ES module,
// shared by index.html and scoring.html).
//
// Original classic pet avatars are preserved untouched in CLASSIC_PET_AVATARS.
// Seasonal theme packs (such as CHRISTMAS_PET_AVATARS) provide duplicated
// variants keyed by the exact same pet IDs so toggling ACTIVE_AVATAR_THEME in
// archer-avatars.js switches every archer's badge cleanly and reversibly without
// touching Firestore records.

import { ACTIVE_AVATAR_THEME, HOLIDAY_AVATAR_IDS } from './archer-avatars.js?v=20261214';

export const CLASSIC_PET_AVATARS = {
  tabby_cat: {
    id: 'tabby_cat',
    shortLabel: 'Tabby',
    emoji: '🐱',
    title: 'Orange Tabby Recurve',
    traits: 'Red headband • Aiming wink',
    borderClass: 'border-amber-400',
    bgClass: 'bg-amber-500/15',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    textClass: 'text-amber-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#facc15" fill-opacity="0.08"/>
      <path d="M25 78 Q12 68 18 55" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#f59e0b"/>
      <ellipse cx="48" cy="76" rx="9" ry="10" fill="#fef3c7"/>
      <polygon points="28,42 26,18 44,30" fill="#f59e0b"/>
      <polygon points="30,38 29,23 41,31" fill="#fda4af"/>
      <polygon points="48,30 66,18 64,42" fill="#f59e0b"/>
      <polygon points="51,31 63,23 62,38" fill="#fda4af"/>
      <circle cx="46" cy="46" r="20" fill="#fbbf24"/>
      <path d="M42 29 L46 35 L50 29 M46 28 L46 36" stroke="#b45309" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M27 39 Q46 34 65 39" stroke="#ef4444" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M34 45 L42 45 M38 42 L42 45 L38 48" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <circle cx="55" cy="45" r="3.5" fill="#0f172a"/>
      <circle cx="56" cy="43.8" r="1.2" fill="#fff"/>
      <polygon points="47,50 44,47.5 50,47.5" fill="#f43f5e"/>
      <path d="M43 53 Q47 56 51 53" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <line x1="20" y1="48" x2="30" y2="49" stroke="#fef3c7" stroke-width="1.5"/>
      <line x1="20" y1="53" x2="30" y2="52" stroke="#fef3c7" stroke-width="1.5"/>
      <path d="M72 16 C82 28, 82 72, 72 84" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <polyline points="72,16 38,54 72,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <circle cx="38" cy="54" r="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#ef4444"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#facc15" stroke-width="2.2"/>
    </svg>`
  },
  calico_cat: {
    id: 'calico_cat',
    shortLabel: 'Calico',
    emoji: '🐱',
    title: 'Calico Cat Sharp-Shooter',
    traits: 'Pink recurve • Gold arrow',
    borderClass: 'border-pink-400',
    bgClass: 'bg-pink-500/15',
    badgeClass: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    textClass: 'text-pink-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#f472b6" fill-opacity="0.08"/>
      <ellipse cx="46" cy="76" rx="17" ry="13" fill="#f8fafc"/>
      <line x1="34" y1="65" x2="56" y2="85" stroke="#ec4899" stroke-width="4"/>
      <polygon points="28,42 26,18 44,30" fill="#fb923c"/>
      <polygon points="30,38 29,23 41,31" fill="#fda4af"/>
      <polygon points="48,30 66,18 64,42" fill="#334155"/>
      <polygon points="51,31 63,23 62,38" fill="#fda4af"/>
      <circle cx="46" cy="46" r="20" fill="#f8fafc"/>
      <circle cx="37" cy="38" r="8" fill="#fb923c" fill-opacity="0.85"/>
      <circle cx="38" cy="44" r="3.8" fill="#0f172a"/>
      <circle cx="39" cy="42.5" r="1.4" fill="#fff"/>
      <circle cx="55" cy="44" r="3.8" fill="#0f172a"/>
      <circle cx="56" cy="42.5" r="1.4" fill="#fff"/>
      <ellipse cx="32" cy="49" rx="3.5" ry="2" fill="#fda4af"/>
      <ellipse cx="60" cy="49" rx="3.5" ry="2" fill="#fda4af"/>
      <polygon points="46.5,48.5 44,46.5 49,46.5" fill="#f43f5e"/>
      <path d="M42 51 Q44.5 54 46.5 51 Q48.5 54 51 51" stroke="#334155" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M72 16 C82 28, 82 72, 72 84" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
      <polyline points="72,16 38,54 72,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="38" cy="54" r="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#ec4899"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#38bdf8" stroke-width="2.2"/>
    </svg>`
  },
  shiba_dog: {
    id: 'shiba_dog',
    shortLabel: 'Shiba',
    emoji: '🐶',
    title: 'Shiba Inu Bowhunter',
    traits: 'Shiba eyebrows • Gold bow',
    borderClass: 'border-sky-400',
    bgClass: 'bg-sky-500/15',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    textClass: 'text-sky-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#d97706"/>
      <ellipse cx="46" cy="77" rx="10" ry="11" fill="#fef3c7"/>
      <polygon points="26,38 22,15 41,28" fill="#d97706"/>
      <polygon points="28,35 25,20 38,29" fill="#fef3c7"/>
      <polygon points="51,28 70,15 66,38" fill="#d97706"/>
      <polygon points="54,29 67,20 64,35" fill="#fef3c7"/>
      <circle cx="46" cy="45" r="21" fill="#f59e0b"/>
      <path d="M26 48 Q36 38 46 48 Q56 38 66 48 Q64 64 46 65 Q28 64 26 48 Z" fill="#fef3c7"/>
      <ellipse cx="38" cy="36" rx="3.2" ry="2" fill="#fef3c7"/>
      <ellipse cx="54" cy="36" rx="3.2" ry="2" fill="#fef3c7"/>
      <circle cx="38" cy="43" r="3.5" fill="#0f172a"/>
      <circle cx="39" cy="41.8" r="1.2" fill="#fff"/>
      <circle cx="54" cy="43" r="3.5" fill="#0f172a"/>
      <circle cx="55" cy="41.8" r="1.2" fill="#fff"/>
      <ellipse cx="46" cy="49" rx="4" ry="3" fill="#0f172a"/>
      <path d="M41 54 Q46 58 51 54" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M44 56 Q46 62 48 56" fill="#fb7185"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="5" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#38bdf8" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#facc15"/>
    </svg>`
  },
  husky_dog: {
    id: 'husky_dog',
    shortLabel: 'Husky',
    emoji: '🐶',
    title: 'Husky Compound Pro',
    traits: 'Ice-blue eyes • Cam pulleys',
    borderClass: 'border-indigo-400',
    bgClass: 'bg-indigo-500/15',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    textClass: 'text-indigo-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#475569"/>
      <ellipse cx="46" cy="77" rx="10" ry="11" fill="#f8fafc"/>
      <polygon points="27,38 24,14 42,28" fill="#334155"/>
      <polygon points="29,35 27,20 39,29" fill="#cbd5e1"/>
      <polygon points="50,28 68,14 65,38" fill="#334155"/>
      <polygon points="53,29 65,20 63,35" fill="#cbd5e1"/>
      <circle cx="46" cy="45" r="21" fill="#334155"/>
      <path d="M30 38 C30 30, 42 32, 46 42 C50 32, 62 30, 62 38 C66 50, 60 64, 46 64 C32 64, 26 50, 30 38 Z" fill="#f8fafc"/>
      <circle cx="38" cy="43" r="3.6" fill="#0284c7"/>
      <circle cx="38" cy="43" r="1.6" fill="#0f172a"/>
      <circle cx="54" cy="43" r="3.6" fill="#0284c7"/>
      <circle cx="54" cy="43" r="1.6" fill="#0f172a"/>
      <ellipse cx="46" cy="49" rx="4" ry="3" fill="#0f172a"/>
      <path d="M40 54 L52 54" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="73" y1="20" x2="73" y2="80" stroke="#94a3b8" stroke-width="1.5"/>
      <path d="M70 18 L76 42 M76 58 L70 82" stroke="#818cf8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="71" cy="18" r="4" fill="none" stroke="#facc15" stroke-width="2.2"/>
      <circle cx="71" cy="82" r="4" fill="none" stroke="#facc15" stroke-width="2.2"/>
      <polyline points="71,18 38,54 71,82" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#38bdf8"/>
    </svg>`
  },
  golden_dog: {
    id: 'golden_dog',
    shortLabel: 'Golden',
    emoji: '🐶',
    title: 'Golden Retriever Ranger',
    traits: 'Range visor cap • Emerald bow',
    borderClass: 'border-emerald-400',
    bgClass: 'bg-emerald-500/15',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    textClass: 'text-emerald-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#eab308"/>
      <ellipse cx="24" cy="46" rx="7" ry="15" transform="rotate(15 24 46)" fill="#ca8a04"/>
      <ellipse cx="68" cy="46" rx="7" ry="15" transform="rotate(-15 68 46)" fill="#ca8a04"/>
      <circle cx="46" cy="45" r="20" fill="#facc15"/>
      <ellipse cx="46" cy="52" rx="11" ry="8" fill="#fef08a"/>
      <path d="M28 32 Q46 22 64 32 Z" fill="#1d4ed8"/>
      <path d="M26 32 Q46 28 68 34" stroke="#1e3a8a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="42" r="3.4" fill="#0f172a"/>
      <circle cx="54" cy="42" r="3.4" fill="#0f172a"/>
      <ellipse cx="46" cy="49" rx="4.5" ry="3.2" fill="#451a03"/>
      <path d="M40 55 Q46 60 52 55" stroke="#451a03" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M43 57 Q46 65 49 57" fill="#fb7185"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#10b981"/>
    </svg>`
  },
  shadow_cat: {
    id: 'shadow_cat',
    shortLabel: 'Shadow',
    emoji: '🐱',
    title: 'Shadow Cat Night-Archer',
    traits: 'Golden cat eyes • Bell collar',
    borderClass: 'border-purple-400',
    bgClass: 'bg-purple-500/15',
    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    textClass: 'text-purple-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#1e293b"/>
      <polygon points="28,42 25,16 44,30" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
      <polygon points="48,30 67,16 64,42" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
      <circle cx="46" cy="46" r="20" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
      <ellipse cx="38" cy="44" rx="4.2" ry="3.2" fill="#facc15"/>
      <ellipse cx="38" cy="44" rx="1.2" ry="2.8" fill="#0f172a"/>
      <ellipse cx="54" cy="44" rx="4.2" ry="3.2" fill="#facc15"/>
      <ellipse cx="54" cy="44" rx="1.2" ry="2.8" fill="#0f172a"/>
      <path d="M32 63 Q46 68 60 63" stroke="#a855f7" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="46" cy="66" r="3.5" fill="#facc15"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#c084fc"/>
    </svg>`
  },
  corgi_dog: {
    id: 'corgi_dog',
    shortLabel: 'Corgi',
    emoji: '🐶',
    title: 'Welsh Corgi Marksman',
    traits: 'Big corgi ears • Bullseye arrow',
    borderClass: 'border-rose-400',
    bgClass: 'bg-rose-500/15',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    textClass: 'text-rose-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#fb923c"/>
      <ellipse cx="46" cy="77" rx="11" ry="11" fill="#fff"/>
      <ellipse cx="29" cy="26" rx="7" ry="16" transform="rotate(-18 29 26)" fill="#fb923c"/>
      <ellipse cx="29" cy="27" rx="4" ry="11" transform="rotate(-18 29 27)" fill="#fda4af"/>
      <ellipse cx="63" cy="26" rx="7" ry="16" transform="rotate(18 63 26)" fill="#fb923c"/>
      <ellipse cx="63" cy="27" rx="4" ry="11" transform="rotate(18 63 27)" fill="#fda4af"/>
      <circle cx="46" cy="47" r="20" fill="#fb923c"/>
      <path d="M43 28 L49 28 L53 56 Q46 64 39 56 Z" fill="#ffffff"/>
      <circle cx="37" cy="44" r="3.4" fill="#0f172a"/>
      <circle cx="55" cy="44" r="3.4" fill="#0f172a"/>
      <ellipse cx="46" cy="50" rx="4" ry="2.8" fill="#0f172a"/>
      <path d="M41 55 Q46 59 51 55" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#fb7185" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#facc15"/>
    </svg>`
  },
  bengal_cat: {
    id: 'bengal_cat',
    shortLabel: 'Bengal',
    emoji: '🐱',
    title: 'Bengal Leopard Bowhunter',
    traits: 'Leopard rosettes • Jade eyes',
    borderClass: 'border-orange-400',
    bgClass: 'bg-orange-500/15',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    textClass: 'text-orange-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#fb923c" fill-opacity="0.08"/>
      <!-- Spotted Bengal Tail -->
      <path d="M24 78 Q11 66 17 52" fill="none" stroke="#ea580c" stroke-width="6" stroke-linecap="round"/>
      <circle cx="15" cy="60" r="2" fill="#431407"/>
      <circle cx="18" cy="68" r="2" fill="#431407"/>
      <!-- Body with Bengal Rosettes -->
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#ea580c"/>
      <ellipse cx="46" cy="77" rx="9" ry="10" fill="#ffedd5"/>
      <circle cx="34" cy="74" r="3" fill="#9a3412" stroke="#431407" stroke-width="1.2"/>
      <circle cx="58" cy="74" r="3" fill="#9a3412" stroke="#431407" stroke-width="1.2"/>
      <!-- Rounded Wild Bengal Ears -->
      <polygon points="27,41 25,17 43,29" fill="#c2410c"/>
      <polygon points="29,37 28,22 40,30" fill="#fed7aa"/>
      <polygon points="49,29 67,17 65,41" fill="#c2410c"/>
      <polygon points="52,30 64,22 63,37" fill="#fed7aa"/>
      <!-- Golden-Orange Bengal Head -->
      <circle cx="46" cy="46" r="20" fill="#f97316"/>
      <!-- White Whisker Pads -->
      <ellipse cx="41" cy="52" rx="6" ry="4.5" fill="#ffedd5"/>
      <ellipse cx="51" cy="52" rx="6" ry="4.5" fill="#ffedd5"/>
      <!-- Bengal Rosette Spots & M-Marking -->
      <path d="M39 29 L43 35 L46 31 L49 35 L53 29" stroke="#431407" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="31" cy="40" r="2.8" fill="#9a3412" stroke="#431407" stroke-width="1.1"/>
      <circle cx="61" cy="40" r="2.8" fill="#9a3412" stroke="#431407" stroke-width="1.1"/>
      <circle cx="32" cy="48" r="2.2" fill="#431407"/>
      <circle cx="60" cy="48" r="2.2" fill="#431407"/>
      <!-- Striking Jade-Emerald Bengal Eyes -->
      <ellipse cx="38" cy="44" rx="4" ry="3.3" fill="#10b981"/>
      <ellipse cx="38" cy="44" rx="1.3" ry="2.8" fill="#0f172a"/>
      <circle cx="39" cy="42.8" r="1" fill="#fff"/>
      <ellipse cx="54" cy="44" rx="4" ry="3.3" fill="#10b981"/>
      <ellipse cx="54" cy="44" rx="1.3" ry="2.8" fill="#0f172a"/>
      <circle cx="55" cy="42.8" r="1" fill="#fff"/>
      <!-- Nose & Fierce Smile -->
      <polygon points="46,50 43,47.5 49,47.5" fill="#e11d48"/>
      <path d="M41 53 Q46 56 51 53" stroke="#431407" stroke-width="2" fill="none" stroke-linecap="round"/>
      <!-- Carbon-Gold Recurve Bow & Emerald Arrow -->
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#fb923c" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.8" fill="#ffedd5" stroke="#c2410c" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#10b981" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#facc15"/>
    </svg>`
  },
  devon_rex_cat: {
    id: 'devon_rex_cat',
    shortLabel: 'Devon Rex',
    emoji: '🐱',
    title: 'Devon Rex Pixie Marksman',
    traits: 'Yellow-white wavy coat • Giant elf ears',
    borderClass: 'border-yellow-300',
    bgClass: 'bg-yellow-400/15',
    badgeClass: 'bg-yellow-400/20 text-yellow-200 border-yellow-400/30',
    textClass: 'text-yellow-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#fde047" fill-opacity="0.08"/>
      <!-- Slender Wavy-Fur Body (Yellow & White) -->
      <ellipse cx="46" cy="76" rx="16" ry="13" fill="#fef9c3"/>
      <!-- Yellow patch on shoulder + Wavy Rex Coat ripples -->
      <ellipse cx="36" cy="74" rx="7" ry="8" fill="#facc15"/>
      <path d="M39 73 Q43 71 46 73 T53 73" stroke="#eab308" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M39 78 Q43 76 46 78 T53 78" stroke="#eab308" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <!-- Signature Giant Low-Set Bat/Elf Devon Rex Ears! -->
      <path d="M29 45 C10 34, 8 14, 24 16 C32 17, 36 27, 38 34 Z" fill="#facc15" stroke="#eab308" stroke-width="1.2"/>
      <path d="M28 42 C15 33, 14 19, 24 20 C30 21, 33 28, 35 34 Z" fill="#fda4af" fill-opacity="0.75"/>
      <path d="M63 45 C82 34, 84 14, 68 16 C60 17, 56 27, 54 34 Z" fill="#fef08a" stroke="#eab308" stroke-width="1.2"/>
      <path d="M64 42 C77 33, 78 19, 68 20 C62 21, 59 28, 57 34 Z" fill="#fda4af" fill-opacity="0.75"/>
      <!-- Pixie Wedge-Shaped Head (Bi-color Yellow & White) -->
      <path d="M27 43 C27 31, 65 31, 65 43 C65 54, 54 63, 46 63 C38 63, 27 54, 27 43 Z" fill="#ffffff"/>
      <!-- Warm Yellow Crown & Left Cheek Patch -->
      <path d="M27 43 C27 32, 46 31, 48 35 C44 43, 36 48, 28 46 Z" fill="#facc15"/>
      <path d="M48 33 C56 32, 65 36, 65 43 C61 41, 55 38, 48 33 Z" fill="#fde047"/>
      <!-- Wavy Rex Forehead Curls -->
      <path d="M38 35 Q42 33 46 35 T54 35" stroke="#ca8a04" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <!-- Huge Expressive Oval Pixie Eyes -->
      <ellipse cx="37.5" cy="45" rx="4.6" ry="4.2" fill="#fbbf24" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="37.5" cy="45" r="2.6" fill="#0f172a"/>
      <circle cx="39" cy="43.5" r="1.3" fill="#fff"/>
      <ellipse cx="54.5" cy="45" rx="4.6" ry="4.2" fill="#fbbf24" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="54.5" cy="45" r="2.6" fill="#0f172a"/>
      <circle cx="56" cy="43.5" r="1.3" fill="#fff"/>
      <!-- Pink Pixie Nose & Curled Whiskers -->
      <polygon points="46,51.5 43.2,49 48.8,49" fill="#fb7185"/>
      <path d="M42 54.5 Q46 57 50 54.5" stroke="#334155" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M22 50 Q26 47 30 51" stroke="#eab308" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M62 51 Q66 47 70 50" stroke="#eab308" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <!-- Sunburst Gold & White Recurve Bow -->
      <path d="M74 16 C84 28, 84 72, 74 84" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
      <polyline points="74,16 38,54 74,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="75" cy="54" r="4.8" fill="#ffffff" stroke="#eab308" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#facc15"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#fde047" stroke-width="2.2"/>
    </svg>`
  },
  siamese_cat: {
    id: 'siamese_cat',
    shortLabel: 'Siamese',
    emoji: '🐱',
    title: 'Siamese Sapphire Sniper',
    traits: 'Seal-point mask • Sapphire eyes',
    borderClass: 'border-cyan-400',
    bgClass: 'bg-cyan-500/15',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    textClass: 'text-cyan-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#22d3ee" fill-opacity="0.08"/>
      <path d="M25 78 Q12 67 19 52" fill="none" stroke="#451a03" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="46" cy="76" rx="17" ry="13" fill="#fef3c7"/>
      <ellipse cx="46" cy="77" rx="10" ry="9" fill="#fffbeb"/>
      <polygon points="27,42 23,14 43,29" fill="#451a03"/>
      <polygon points="29,38 26,20 40,30" fill="#78350f"/>
      <polygon points="49,29 69,14 65,42" fill="#451a03"/>
      <polygon points="52,30 66,20 63,38" fill="#78350f"/>
      <path d="M27 42 C27 29, 65 29, 65 42 C65 55, 54 64, 46 64 C38 64, 27 55, 27 42 Z" fill="#fef3c7"/>
      <ellipse cx="46" cy="48" rx="14" ry="11" fill="#451a03"/>
      <ellipse cx="38" cy="44" rx="4.2" ry="3.4" fill="#06b6d4"/>
      <ellipse cx="38" cy="44" rx="1.3" ry="2.8" fill="#0f172a"/>
      <circle cx="39" cy="42.8" r="1" fill="#fff"/>
      <ellipse cx="54" cy="44" rx="4.2" ry="3.4" fill="#06b6d4"/>
      <ellipse cx="54" cy="44" rx="1.3" ry="2.8" fill="#0f172a"/>
      <circle cx="55" cy="42.8" r="1" fill="#fff"/>
      <polygon points="46,50.5 43.5,48 48.5,48" fill="#292524"/>
      <path d="M42 53.5 Q46 56.5 50 53.5" stroke="#fef3c7" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#06b6d4" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.8" fill="#451a03" stroke="#22d3ee" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#22d3ee"/>
    </svg>`
  },
  maine_coon_cat: {
    id: 'maine_coon_cat',
    shortLabel: 'Maine Coon',
    emoji: '🐱',
    title: 'Maine Coon Longbowman',
    traits: 'Lynx ear tufts • Fluffy mane',
    borderClass: 'border-teal-400',
    bgClass: 'bg-teal-500/15',
    badgeClass: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    textClass: 'text-teal-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#14b8a6" fill-opacity="0.08"/>
      <path d="M23 78 Q8 65 16 48" fill="none" stroke="#64748b" stroke-width="8" stroke-linecap="round"/>
      <polygon points="24,62 18,74 32,84 46,88 60,84 72,74 66,62" fill="#cbd5e1"/>
      <polygon points="27,40 24,15 43,29" fill="#475569"/>
      <path d="M24 15 L21 9 M24 15 L26 9" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <polygon points="49,29 68,15 65,40" fill="#475569"/>
      <path d="M68 15 L66 9 M68 15 L71 9" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <polygon points="22,48 28,32 64,32 70,48 58,64 34,64" fill="#64748b"/>
      <ellipse cx="46" cy="53" rx="11" ry="7.5" fill="#f8fafc"/>
      <path d="M39 30 L43 36 L46 32 L49 36 L53 30" stroke="#1e293b" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="38" cy="43" rx="4" ry="3.2" fill="#fbbf24"/>
      <ellipse cx="38" cy="43" rx="1.3" ry="2.6" fill="#0f172a"/>
      <ellipse cx="54" cy="43" rx="4" ry="3.2" fill="#fbbf24"/>
      <ellipse cx="54" cy="43" rx="1.3" ry="2.6" fill="#0f172a"/>
      <polygon points="46,50 43,47 49,47" fill="#e11d48"/>
      <path d="M40 54 Q46 57 52 54" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M74 12 C84 26, 84 74, 74 88" fill="none" stroke="#14b8a6" stroke-width="4.5" stroke-linecap="round"/>
      <polyline points="74,12 38,54 74,88" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#14b8a6"/>
    </svg>`
  },
  tuxedo_cat: {
    id: 'tuxedo_cat',
    shortLabel: 'Tuxedo Cat',
    emoji: '🐱',
    title: 'Tuxedo Cat Deadeye',
    traits: 'Crimson bow-tie • White bib',
    borderClass: 'border-red-400',
    bgClass: 'bg-red-500/15',
    badgeClass: 'bg-red-500/20 text-red-300 border-red-500/30',
    textClass: 'text-red-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#ef4444" fill-opacity="0.08"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#0f172a"/>
      <polygon points="36,64 56,64 51,88 41,88" fill="#ffffff"/>
      <polygon points="28,42 25,16 44,30" fill="#0f172a"/>
      <polygon points="30,38 28,22 41,31" fill="#fda4af"/>
      <polygon points="48,30 67,16 64,42" fill="#0f172a"/>
      <polygon points="51,31 64,22 62,38" fill="#fda4af"/>
      <circle cx="46" cy="46" r="20" fill="#0f172a"/>
      <polygon points="46,43 32,59 60,59" fill="#ffffff"/>
      <circle cx="38" cy="43" r="3.8" fill="#4ade80"/>
      <circle cx="38" cy="43" r="1.6" fill="#0f172a"/>
      <circle cx="54" cy="43" r="3.8" fill="#4ade80"/>
      <circle cx="54" cy="43" r="1.6" fill="#0f172a"/>
      <polygon points="46,50 43.5,47.5 48.5,47.5" fill="#fb7185"/>
      <path d="M42 53 Q46 56 50 53" stroke="#0f172a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <!-- Red Bow Tie -->
      <polygon points="38,61 46,65 38,69" fill="#ef4444"/>
      <polygon points="54,61 46,65 54,69" fill="#ef4444"/>
      <circle cx="46" cy="65" r="2.5" fill="#b91c1c"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#facc15"/>
    </svg>`
  },
  scottish_fold_cat: {
    id: 'scottish_fold_cat',
    shortLabel: 'Scottish Fold',
    emoji: '🐱',
    title: 'Scottish Fold Bullseye',
    traits: 'Folded ears • Round owl eyes',
    borderClass: 'border-violet-400',
    bgClass: 'bg-violet-500/15',
    badgeClass: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    textClass: 'text-violet-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#8b5cf6" fill-opacity="0.08"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#94a3b8"/>
      <ellipse cx="46" cy="77" rx="10" ry="10" fill="#e2e8f0"/>
      <!-- Signature Folded-Down Ears -->
      <path d="M25 36 Q20 28 33 27 L37 36 Z" fill="#64748b" stroke="#475569" stroke-width="1.2"/>
      <path d="M67 36 Q72 28 59 27 L55 36 Z" fill="#64748b" stroke="#475569" stroke-width="1.2"/>
      <!-- Ultra-Round Scottish Fold Head -->
      <circle cx="46" cy="46" r="21" fill="#94a3b8"/>
      <ellipse cx="46" cy="52" rx="10" ry="6.5" fill="#f1f5f9"/>
      <!-- Big Round Owl Amber Eyes -->
      <circle cx="37.5" cy="44" r="4.6" fill="#f59e0b"/>
      <circle cx="37.5" cy="44" r="2.6" fill="#0f172a"/>
      <circle cx="39" cy="42.5" r="1.3" fill="#fff"/>
      <circle cx="54.5" cy="44" r="4.6" fill="#f59e0b"/>
      <circle cx="54.5" cy="44" r="2.6" fill="#0f172a"/>
      <circle cx="56" cy="42.5" r="1.3" fill="#fff"/>
      <polygon points="46,50 43.5,47.8 48.5,47.8" fill="#fb7185"/>
      <path d="M42 53 Q46 56 50 53" stroke="#334155" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#8b5cf6" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#a78bfa"/>
    </svg>`
  },
  german_shepherd_dog: {
    id: 'german_shepherd_dog',
    shortLabel: 'Shepherd',
    emoji: '🐶',
    title: 'German Shepherd Scout',
    traits: 'Pointed radar ears • Tactical bow',
    borderClass: 'border-amber-400',
    bgClass: 'bg-amber-500/15',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    textClass: 'text-amber-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#b45309"/>
      <ellipse cx="46" cy="74" rx="11" ry="9" fill="#1e293b"/>
      <!-- Tall Upright Radar Ears -->
      <polygon points="27,37 23,10 41,28" fill="#1e293b"/>
      <polygon points="29,34 26,16 38,29" fill="#d97706"/>
      <polygon points="51,28 69,10 65,37" fill="#1e293b"/>
      <polygon points="54,29 66,16 63,34" fill="#d97706"/>
      <!-- Tan Head & Black Saddle Mask -->
      <circle cx="46" cy="46" r="20" fill="#d97706"/>
      <path d="M32 30 Q46 25 60 30 L55 44 Q46 40 37 44 Z" fill="#1e293b"/>
      <ellipse cx="46" cy="52" rx="9" ry="7" fill="#1e293b"/>
      <circle cx="38" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="39" cy="41.8" r="1.1" fill="#fff"/>
      <circle cx="54" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="55" cy="41.8" r="1.1" fill="#fff"/>
      <ellipse cx="46" cy="49" rx="4.2" ry="3" fill="#0f172a"/>
      <path d="M41 55 Q46 58 51 55" stroke="#fef3c7" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#f59e0b" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#ef4444"/>
    </svg>`
  },
  border_collie_dog: {
    id: 'border_collie_dog',
    shortLabel: 'Border Collie',
    emoji: '🐶',
    title: 'Border Collie Ace',
    traits: 'Blaze mask • Agile olympic recurve',
    borderClass: 'border-blue-400',
    bgClass: 'bg-blue-500/15',
    badgeClass: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    textClass: 'text-blue-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#1e293b"/>
      <ellipse cx="46" cy="77" rx="11" ry="11" fill="#ffffff"/>
      <!-- Semi-erect Tipped Collie Ears -->
      <polygon points="26,38 20,18 39,28" fill="#0f172a"/>
      <polygon points="20,18 16,25 25,24" fill="#1e293b"/>
      <polygon points="53,28 72,18 66,38" fill="#0f172a"/>
      <polygon points="72,18 76,25 67,24" fill="#1e293b"/>
      <circle cx="46" cy="46" r="20" fill="#0f172a"/>
      <!-- White Collie Blaze & Muzzle -->
      <path d="M43 26 L49 26 L54 54 Q46 64 38 54 Z" fill="#ffffff"/>
      <circle cx="37" cy="43" r="3.4" fill="#f59e0b"/>
      <circle cx="37" cy="43" r="1.8" fill="#0f172a"/>
      <circle cx="55" cy="43" r="3.4" fill="#f59e0b"/>
      <circle cx="55" cy="43" r="1.8" fill="#0f172a"/>
      <ellipse cx="46" cy="50" rx="4" ry="2.8" fill="#0f172a"/>
      <path d="M41 55 Q46 59 51 55" stroke="#0f172a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M44 57 Q46 63 48 57" fill="#fb7185"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#3b82f6"/>
    </svg>`
  },
  samoyed_dog: {
    id: 'samoyed_dog',
    shortLabel: 'Samoyed',
    emoji: '🐶',
    title: 'Samoyed Cloud Archer',
    traits: 'Fluffy Sammy smile • Ice-blue bow',
    borderClass: 'border-sky-400',
    bgClass: 'bg-sky-500/15',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    textClass: 'text-sky-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="19" ry="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <polygon points="28,38 25,16 42,28" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <polygon points="30,35 28,21 39,29" fill="#fda4af"/>
      <polygon points="50,28 67,16 64,38" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <polygon points="53,29 64,21 62,35" fill="#fda4af"/>
      <!-- Fluffy Cloud Cheeks & Head -->
      <circle cx="31" cy="48" r="10" fill="#ffffff"/>
      <circle cx="61" cy="48" r="10" fill="#ffffff"/>
      <circle cx="46" cy="46" r="21" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      <circle cx="38" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="39" cy="41.8" r="1.2" fill="#fff"/>
      <circle cx="54" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="55" cy="41.8" r="1.2" fill="#fff"/>
      <ellipse cx="46" cy="49" rx="4" ry="2.8" fill="#0f172a"/>
      <!-- Famous Sammy Smile -->
      <path d="M39 54 Q46 60 53 54" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M44 56 Q46 63 48 56" fill="#fb7185"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#0284c7" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#38bdf8"/>
    </svg>`
  },
  dachshund_dog: {
    id: 'dachshund_dog',
    shortLabel: 'Dachshund',
    emoji: '🐶',
    title: 'Dachshund Longbow',
    traits: 'Floppy velvet ears • Longbow pro',
    borderClass: 'border-lime-400',
    bgClass: 'bg-lime-500/15',
    badgeClass: 'bg-lime-500/20 text-lime-300 border-lime-500/30',
    textClass: 'text-lime-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#78350f"/>
      <ellipse cx="46" cy="77" rx="10" ry="10" fill="#d97706"/>
      <!-- Long Floppy Dachshund Ears -->
      <ellipse cx="23" cy="50" rx="7.5" ry="17" transform="rotate(12 23 50)" fill="#451a03"/>
      <ellipse cx="69" cy="50" rx="7.5" ry="17" transform="rotate(-12 69 50)" fill="#451a03"/>
      <circle cx="46" cy="46" r="19" fill="#78350f"/>
      <ellipse cx="38" cy="37" rx="3" ry="2" fill="#f59e0b"/>
      <ellipse cx="54" cy="37" rx="3" ry="2" fill="#f59e0b"/>
      <ellipse cx="46" cy="52" rx="11" ry="7.5" fill="#d97706"/>
      <circle cx="38" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="39" cy="41.8" r="1.2" fill="#fff"/>
      <circle cx="54" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="55" cy="41.8" r="1.2" fill="#fff"/>
      <ellipse cx="46" cy="49" rx="4.2" ry="3" fill="#0f172a"/>
      <path d="M41 55 Q46 58 51 55" stroke="#451a03" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M74 12 C84 26, 84 74, 74 88" fill="none" stroke="#84cc16" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="74,12 38,54 74,88" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#84cc16"/>
    </svg>`
  },
  poodle_dog: {
    id: 'poodle_dog',
    shortLabel: 'Poodle',
    emoji: '🐩',
    title: 'Apricot Poodle Olympian',
    traits: 'Curly crown • Precision sight',
    borderClass: 'border-fuchsia-400',
    bgClass: 'bg-fuchsia-500/15',
    badgeClass: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30',
    textClass: 'text-fuchsia-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <ellipse cx="46" cy="76" rx="17" ry="14" fill="#fb923c"/>
      <!-- Fluffy Curly Ears -->
      <circle cx="24" cy="45" r="7" fill="#ea580c"/>
      <circle cx="23" cy="54" r="6.5" fill="#ea580c"/>
      <circle cx="68" cy="45" r="7" fill="#ea580c"/>
      <circle cx="69" cy="54" r="6.5" fill="#ea580c"/>
      <circle cx="46" cy="47" r="19" fill="#fb923c"/>
      <!-- Curly Topknot Crown Puff -->
      <circle cx="38" cy="27" r="7" fill="#fed7aa"/>
      <circle cx="46" cy="24" r="8" fill="#fed7aa"/>
      <circle cx="54" cy="27" r="7" fill="#fed7aa"/>
      <circle cx="38" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="39" cy="41.8" r="1.2" fill="#fff"/>
      <circle cx="54" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="55" cy="41.8" r="1.2" fill="#fff"/>
      <ellipse cx="46" cy="49" rx="3.8" ry="2.8" fill="#431407"/>
      <path d="M41 54 Q46 58 51 54" stroke="#431407" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#e879f9" stroke-width="4" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#e879f9"/>
    </svg>`
  }
};

// Tailored Christmas SVG overlays fitted to each pet's silhouette.
const XMAS_OVERLAYS = {
  snow: `
      <circle cx="15" cy="24" r="2.2" fill="#bae6fd" fill-opacity="0.85"/>
      <circle cx="84" cy="24" r="1.8" fill="#e0f2fe" fill-opacity="0.85"/>
      <circle cx="13" cy="52" r="1.5" fill="#bae6fd" fill-opacity="0.8"/>
      <circle cx="88" cy="74" r="2" fill="#e0f2fe" fill-opacity="0.8"/>`,
  santaBetweenEars: `
      <path d="M33 28 Q42 8 60 15 Q63 17 61 23 L58 28 Z" fill="#dc2626"/>
      <rect x="31" y="24.5" width="30" height="5.5" rx="2.7" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.6"/>
      <circle cx="62" cy="18" r="3.8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.6"/>`,
  miniSantaBetweenBigEars: `
      <path d="M36 28 Q45 10 57 17 L55 28 Z" fill="#dc2626"/>
      <rect x="34.5" y="25" width="23" height="5" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.6"/>
      <circle cx="58" cy="18" r="3.4" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.6"/>`,
  fullSantaHat: `
      <path d="M26 34 Q36 10 62 17 Q68 20 67 27 L63 34 Z" fill="#dc2626"/>
      <rect x="23" y="30" width="46" height="6.5" rx="3.2" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.6"/>
      <circle cx="68" cy="25" r="4.4" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.6"/>`,
  topknotSanta: `
      <path d="M34 22 Q44 5 61 13 L57 22 Z" fill="#dc2626"/>
      <rect x="32.5" y="19" width="27" height="5" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.6"/>
      <circle cx="61" cy="14" r="3.5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.6"/>`,
  elfHat: `
      <path d="M32 32 Q44 9 62 16 L58 32 Z" fill="#dc2626"/>
      <polygon points="31,32 37,27 42,32 47,27 52,32 59,27 59,33 31,33" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.5"/>
      <circle cx="63" cy="17" r="3.8" fill="#facc15" stroke="#b45309" stroke-width="0.8"/>`,
  antlers: `
      <path d="M38 26 L33 11 M35 17 L28 15 M37 21 L42 14" stroke="#78350f" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <path d="M54 26 L59 11 M57 17 L64 15 M55 21 L50 14" stroke="#78350f" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <path d="M34 27 Q46 23 58 27" stroke="#dc2626" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="46" cy="25" r="2.2" fill="#facc15"/>
      <circle cx="46" cy="25" r="1.1" fill="#ef4444"/>`,
  redScarf: `
      <path d="M31 63 Q46 69 61 63" stroke="#dc2626" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <path d="M31 63 Q46 69 61 63" stroke="#f8fafc" stroke-width="5.5" stroke-dasharray="4 5" stroke-linecap="round" fill="none"/>
      <path d="M36 66 L33 78" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="46" cy="67" r="2.8" fill="#facc15" stroke="#b45309" stroke-width="0.7"/>`,
  greenScarf: `
      <path d="M31 63 Q46 69 61 63" stroke="#16a34a" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <path d="M31 63 Q46 69 61 63" stroke="#dc2626" stroke-width="5.5" stroke-dasharray="4 5" stroke-linecap="round" fill="none"/>
      <path d="M36 66 L33 78" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="46" cy="67" r="2.6" fill="#facc15" stroke="#b45309" stroke-width="0.7"/>`,
  hollyCollar: `
      <path d="M32 63 Q46 68 60 63" stroke="#dc2626" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="42" cy="66" rx="3.2" ry="1.8" transform="rotate(-20 42 66)" fill="#22c55e"/>
      <ellipse cx="50" cy="66" rx="3.2" ry="1.8" transform="rotate(20 50 66)" fill="#22c55e"/>
      <circle cx="46" cy="66.5" r="3" fill="#facc15" stroke="#b45309" stroke-width="0.7"/>`,
  hollyBowtie: `
      <ellipse cx="42" cy="65" rx="3" ry="1.7" transform="rotate(-25 42 65)" fill="#22c55e"/>
      <ellipse cx="50" cy="65" rx="3" ry="1.7" transform="rotate(25 50 65)" fill="#22c55e"/>
      <circle cx="46" cy="65" r="2.6" fill="#facc15"/>`
};

const CHRISTMAS_PET_SPECS = {
  tabby_cat: {
    title: 'Santa Tabby Recurve',
    traits: 'Santa hat • Festive scarf',
    overlays: ['santaBetweenEars', 'redScarf']
  },
  calico_cat: {
    title: 'Holiday Calico Sharp-Shooter',
    traits: 'Santa hat • Holly scarf',
    overlays: ['santaBetweenEars', 'greenScarf']
  },
  shiba_dog: {
    title: 'Reindeer Shiba Bowhunter',
    traits: 'Antler headband • Red scarf',
    overlays: ['antlers', 'redScarf']
  },
  husky_dog: {
    title: 'Winter Husky Compound Pro',
    traits: 'Santa hat • Snowy scarf',
    overlays: ['snow', 'santaBetweenEars', 'redScarf']
  },
  golden_dog: {
    title: 'Santa Golden Ranger',
    traits: 'Santa cap • Holly scarf',
    overlays: ['fullSantaHat', 'greenScarf']
  },
  shadow_cat: {
    title: 'Jingle Shadow Night-Archer',
    traits: 'Santa hat • Holly bell collar',
    overlays: ['snow', 'santaBetweenEars', 'hollyCollar']
  },
  corgi_dog: {
    title: 'Santa Corgi Marksman',
    traits: 'Mini Santa hat • Striped scarf',
    overlays: ['miniSantaBetweenBigEars', 'redScarf']
  },
  bengal_cat: {
    title: 'Festive Bengal Bowhunter',
    traits: 'Santa hat • Holly scarf',
    overlays: ['santaBetweenEars', 'greenScarf']
  },
  devon_rex_cat: {
    title: 'Elf Devon Rex Marksman',
    traits: 'Jingle-bell elf hat • Red scarf',
    overlays: ['elfHat', 'redScarf']
  },
  siamese_cat: {
    title: 'Snowflake Siamese Sniper',
    traits: 'Santa hat • Red bell scarf',
    overlays: ['snow', 'santaBetweenEars', 'redScarf']
  },
  maine_coon_cat: {
    title: 'Winter Maine Coon Longbowman',
    traits: 'Santa hat • Cozy holiday scarf',
    overlays: ['santaBetweenEars', 'redScarf']
  },
  tuxedo_cat: {
    title: 'Holiday Tuxedo Deadeye',
    traits: 'Santa hat • Holly bow-tie',
    overlays: ['snow', 'santaBetweenEars', 'hollyBowtie']
  },
  scottish_fold_cat: {
    title: 'Cozy Scottish Fold Bullseye',
    traits: 'Santa hat • Festive scarf',
    overlays: ['fullSantaHat', 'greenScarf']
  },
  german_shepherd_dog: {
    title: 'Santa Shepherd Scout',
    traits: 'Santa hat • Gold bell scarf',
    overlays: ['santaBetweenEars', 'redScarf']
  },
  border_collie_dog: {
    title: 'Reindeer Border Collie Ace',
    traits: 'Holiday antlers • Red scarf',
    overlays: ['antlers', 'redScarf']
  },
  samoyed_dog: {
    title: 'Snowy Samoyed Cloud Archer',
    traits: 'Santa hat • Knit holiday scarf',
    overlays: ['snow', 'santaBetweenEars', 'redScarf']
  },
  dachshund_dog: {
    title: 'Festive Dachshund Longbow',
    traits: 'Santa hat • Green holiday scarf',
    overlays: ['fullSantaHat', 'greenScarf']
  },
  poodle_dog: {
    title: 'Holiday Poodle Olympian',
    traits: 'Topknot Santa hat • Holly scarf',
    overlays: ['topknotSanta', 'redScarf']
  }
};

function dressPetAvatar(baseAvatar, spec) {
  const overlayMarkup = spec.overlays.map(key => XMAS_OVERLAYS[key] || '').join('');
  return {
    ...baseAvatar,
    title: spec.title,
    traits: spec.traits,
    svg: baseAvatar.svg.replace(/<\/svg>\s*$/, `${overlayMarkup}\n    </svg>`)
  };
}

// Duplicated Christmas variants of all 18 classic pet badges (originals in CLASSIC_PET_AVATARS remain untouched).
export const CHRISTMAS_PET_AVATARS = Object.fromEntries(
  Object.entries(CLASSIC_PET_AVATARS).map(([id, base]) => [
    id,
    dressPetAvatar(base, CHRISTMAS_PET_SPECS[id])
  ])
);

// 9 standalone Christmas theme icon badges (optional picks in the Holiday tab).
export const HOLIDAY_ICON_AVATARS = {
  santa_claus: {
    id: 'santa_claus',
    shortLabel: 'Santa',
    emoji: '🎅',
    title: 'Santa Claus Recurve',
    traits: 'Santa hat • Candy-cane bow',
    borderClass: 'border-red-400',
    bgClass: 'bg-red-500/15',
    badgeClass: 'bg-red-500/20 text-red-300 border-red-500/30',
    textClass: 'text-red-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#ef4444" fill-opacity="0.08"/>
      <ellipse cx="46" cy="77" rx="19" ry="14" fill="#dc2626"/>
      <rect x="29" y="75" width="34" height="5" rx="2" fill="#1e293b"/>
      <rect x="42" y="74" width="8" height="7" rx="1.5" fill="none" stroke="#facc15" stroke-width="2"/>
      <line x1="46" y1="64" x2="46" y2="89" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
      <circle cx="46" cy="46" r="19" fill="#fed7aa"/>
      <path d="M27 48 Q27 68 46 70 Q65 68 65 48 Q56 54 46 53 Q36 54 27 48 Z" fill="#f8fafc"/>
      <ellipse cx="34" cy="49" rx="3.8" ry="2.4" fill="#fb7185" fill-opacity="0.7"/>
      <ellipse cx="58" cy="49" rx="3.8" ry="2.4" fill="#fb7185" fill-opacity="0.7"/>
      <path d="M46 52 Q38 48 33 53 Q39 57 46 54 Q53 57 59 53 Q54 48 46 52 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8"/>
      <circle cx="38" cy="43" r="3.2" fill="#0f172a"/>
      <circle cx="39" cy="41.8" r="1.1" fill="#fff"/>
      <circle cx="54" cy="43" r="3.2" fill="#0f172a"/>
      <circle cx="55" cy="41.8" r="1.1" fill="#fff"/>
      <circle cx="46" cy="48.5" r="3.2" fill="#f43f5e"/>
      <path d="M26 36 Q32 14 54 16 Q66 18 70 29 L64 36 Z" fill="#dc2626"/>
      <rect x="24" y="32" width="44" height="7" rx="3.5" fill="#f8fafc"/>
      <circle cx="71" cy="29" r="5" fill="#f8fafc"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#f8fafc" stroke-width="4.5" stroke-dasharray="5 5" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.8" fill="#f8fafc" stroke="#dc2626" stroke-width="1.5"/>
      <circle cx="38" cy="54" r="4.8" fill="#f8fafc" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#ef4444"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#22c55e" stroke-width="2.2"/>
    </svg>`
  },
  rudolph_reindeer: {
    id: 'rudolph_reindeer',
    shortLabel: 'Rudolph',
    emoji: '🦌',
    title: 'Rudolph Antler Bowhunter',
    traits: 'Glowing red nose • Cozy scarf',
    borderClass: 'border-amber-400',
    bgClass: 'bg-amber-500/15',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    textClass: 'text-amber-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#f59e0b" fill-opacity="0.08"/>
      <path d="M36 30 L28 14 M31 20 L23 19 M34 25 L39 17" stroke="#78350f" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M56 30 L64 14 M61 20 L69 19 M58 25 L53 17" stroke="#78350f" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <ellipse cx="26" cy="36" rx="7" ry="4" transform="rotate(-25 26 36)" fill="#b45309"/>
      <ellipse cx="26" cy="36" rx="4" ry="2" transform="rotate(-25 26 36)" fill="#fde68a"/>
      <ellipse cx="66" cy="36" rx="7" ry="4" transform="rotate(25 66 36)" fill="#b45309"/>
      <ellipse cx="66" cy="36" rx="4" ry="2" transform="rotate(25 66 36)" fill="#fde68a"/>
      <ellipse cx="46" cy="77" rx="18" ry="14" fill="#b45309"/>
      <ellipse cx="46" cy="78" rx="10" ry="10" fill="#fef3c7"/>
      <path d="M30 62 Q46 68 62 62" stroke="#16a34a" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M35 65 L32 78" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
      <path d="M35 65 L32 78" stroke="#dc2626" stroke-width="5" stroke-dasharray="3 4" stroke-linecap="round"/>
      <circle cx="46" cy="46" r="19" fill="#d97706"/>
      <ellipse cx="46" cy="53" rx="12" ry="9" fill="#fef3c7"/>
      <circle cx="38" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="39" cy="41.8" r="1.2" fill="#fff"/>
      <circle cx="54" cy="43" r="3.4" fill="#0f172a"/>
      <circle cx="55" cy="41.8" r="1.2" fill="#fff"/>
      <circle cx="46" cy="50" r="6.5" fill="#ef4444" fill-opacity="0.28"/>
      <circle cx="46" cy="50" r="4.5" fill="#ef4444"/>
      <circle cx="44.5" cy="48.5" r="1.4" fill="#fecaca"/>
      <path d="M41 57 Q46 61 51 57" stroke="#451a03" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#16a34a" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.6" fill="#d97706" stroke="#fef3c7" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#ef4444"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#ef4444" stroke-width="2.2"/>
    </svg>`
  },
  frosty_snowman: {
    id: 'frosty_snowman',
    shortLabel: 'Snowman',
    emoji: '⛄',
    title: 'Frosty Snowman Marksman',
    traits: 'Top hat & carrot nose • Ice bow',
    borderClass: 'border-sky-400',
    bgClass: 'bg-sky-500/15',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    textClass: 'text-sky-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#38bdf8" fill-opacity="0.1"/>
      <circle cx="46" cy="75" r="17" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="46" cy="72" r="2.3" fill="#1e293b"/>
      <circle cx="46" cy="80" r="2.3" fill="#1e293b"/>
      <path d="M31 60 Q46 66 61 60" stroke="#ef4444" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M36 63 L33 76" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
      <path d="M36 63 L33 76" stroke="#f8fafc" stroke-width="5" stroke-dasharray="3 4" stroke-linecap="round"/>
      <circle cx="46" cy="46" r="17" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="39" cy="43" r="2.8" fill="#0f172a"/>
      <circle cx="53" cy="43" r="2.8" fill="#0f172a"/>
      <ellipse cx="34" cy="48" rx="3" ry="1.8" fill="#fda4af"/>
      <ellipse cx="58" cy="48" rx="3" ry="1.8" fill="#fda4af"/>
      <polygon points="46,46 58,49 46,51.5" fill="#f97316"/>
      <circle cx="40" cy="54" r="1.4" fill="#0f172a"/>
      <circle cx="44" cy="56" r="1.4" fill="#0f172a"/>
      <circle cx="48" cy="56" r="1.4" fill="#0f172a"/>
      <circle cx="52" cy="54" r="1.4" fill="#0f172a"/>
      <rect x="28" y="29" width="36" height="4.5" rx="2" fill="#1e293b"/>
      <rect x="34" y="14" width="24" height="16" rx="2.5" fill="#1e293b"/>
      <rect x="34" y="25" width="24" height="4" fill="#ef4444"/>
      <circle cx="54" cy="27" r="2.2" fill="#facc15"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#38bdf8" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#bae6fd" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.5" fill="#f8fafc" stroke="#38bdf8" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#7dd3fc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#0284c7"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#f8fafc" stroke-width="2.2"/>
    </svg>`
  },
  holiday_elf: {
    id: 'holiday_elf',
    shortLabel: 'Elf',
    emoji: '🧝',
    title: 'North Pole Elf Sharp-Shooter',
    traits: 'Red jingle-bell hat • Aiming wink',
    borderClass: 'border-emerald-400',
    bgClass: 'bg-emerald-500/15',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    textClass: 'text-emerald-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#10b981" fill-opacity="0.08"/>
      <ellipse cx="46" cy="77" rx="18" ry="14" fill="#16a34a"/>
      <polygon points="32,64 39,71 46,64 53,71 60,64" fill="#dc2626"/>
      <circle cx="39" cy="71" r="2" fill="#facc15"/>
      <circle cx="53" cy="71" r="2" fill="#facc15"/>
      <polygon points="28,44 15,38 27,52" fill="#fed7aa"/>
      <polygon points="64,44 77,38 65,52" fill="#fed7aa"/>
      <circle cx="46" cy="47" r="18" fill="#fed7aa"/>
      <path d="M35 45 L42 45 M38.5 42.5 L42 45 L38.5 47.5" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <circle cx="54" cy="45" r="3.3" fill="#0f172a"/>
      <circle cx="55" cy="43.8" r="1.1" fill="#fff"/>
      <ellipse cx="34" cy="50" rx="3" ry="1.8" fill="#fda4af"/>
      <ellipse cx="58" cy="50" rx="3" ry="1.8" fill="#fda4af"/>
      <path d="M41 54 Q46 58 51 54" stroke="#9a3412" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M27 36 Q38 10 66 19 L62 36 Z" fill="#dc2626"/>
      <polygon points="26,35 34,30 41,36 48,30 55,36 64,31 64,37 26,37" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.5"/>
      <circle cx="67" cy="20" r="4.5" fill="#facc15" stroke="#b45309" stroke-width="1"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#10b981" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.6" fill="#dc2626" stroke="#facc15" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#ef4444" stroke-width="3" stroke-dasharray="4 4"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#facc15"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#facc15" stroke-width="2.2"/>
    </svg>`
  },
  gingerbread_archer: {
    id: 'gingerbread_archer',
    shortLabel: 'Gingerbread',
    emoji: '🍪',
    title: 'Gingerbread Cookie Ranger',
    traits: 'Icing trim • Gumdrop buttons',
    borderClass: 'border-orange-400',
    bgClass: 'bg-orange-500/15',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    textClass: 'text-orange-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#f97316" fill-opacity="0.08"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#b45309"/>
      <circle cx="46" cy="71" r="3.4" fill="#ef4444"/>
      <circle cx="46" cy="81" r="3.4" fill="#22c55e"/>
      <polygon points="46,63 38,59 38,67" fill="#dc2626"/>
      <polygon points="46,63 54,59 54,67" fill="#dc2626"/>
      <circle cx="46" cy="63" r="2.5" fill="#facc15"/>
      <circle cx="46" cy="44" r="19" fill="#c2651a"/>
      <path d="M30 34 Q34 29 38 34 Q42 29 46 34 Q50 29 54 34 Q58 29 62 34" stroke="#f8fafc" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="44" r="3.6" fill="#f8fafc"/>
      <circle cx="38" cy="44" r="2.2" fill="#1e293b"/>
      <circle cx="54" cy="44" r="3.6" fill="#f8fafc"/>
      <circle cx="54" cy="44" r="2.2" fill="#1e293b"/>
      <ellipse cx="33" cy="49" rx="3.2" ry="2" fill="#fb7185"/>
      <ellipse cx="59" cy="49" rx="3.2" ry="2" fill="#fb7185"/>
      <path d="M39 52 Q46 58 53 52" stroke="#f8fafc" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#f59e0b" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#fef3c7" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.6" fill="#c2651a" stroke="#f8fafc" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#22c55e"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#ef4444" stroke-width="2.2"/>
    </svg>`
  },
  christmas_tree: {
    id: 'christmas_tree',
    shortLabel: 'Tree',
    emoji: '🎄',
    title: 'Evergreen Tree Compound Pro',
    traits: 'Gold star topper • Cam pulleys',
    borderClass: 'border-emerald-400',
    bgClass: 'bg-emerald-500/15',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    textClass: 'text-emerald-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#22c55e" fill-opacity="0.08"/>
      <rect x="40" y="79" width="12" height="11" rx="2" fill="#78350f"/>
      <polygon points="46,44 20,82 72,82" fill="#15803d"/>
      <polygon points="46,30 25,64 67,64" fill="#16a34a"/>
      <polygon points="46,18 30,47 62,47" fill="#22c55e"/>
      <polygon points="46,8 48.5,14 55,14.5 50,18.5 51.5,25 46,21.5 40.5,25 42,18.5 37,14.5 43.5,14" fill="#facc15" stroke="#eab308" stroke-width="0.8"/>
      <circle cx="34" cy="73" r="3.4" fill="#ef4444"/>
      <circle cx="58" cy="74" r="3.4" fill="#38bdf8"/>
      <circle cx="46" cy="76" r="3" fill="#facc15"/>
      <circle cx="33" cy="57" r="3" fill="#facc15"/>
      <circle cx="59" cy="57" r="3" fill="#f43f5e"/>
      <circle cx="39" cy="46" r="3" fill="#0f172a"/>
      <circle cx="40" cy="45" r="1" fill="#fff"/>
      <circle cx="53" cy="46" r="3" fill="#0f172a"/>
      <circle cx="54" cy="45" r="1" fill="#fff"/>
      <ellipse cx="34" cy="50" rx="2.8" ry="1.6" fill="#fda4af"/>
      <ellipse cx="58" cy="50" rx="2.8" ry="1.6" fill="#fda4af"/>
      <path d="M42 51 Q46 55 50 51" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <line x1="73" y1="20" x2="73" y2="80" stroke="#94a3b8" stroke-width="1.5"/>
      <path d="M70 18 L76 42 M76 58 L70 82" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <circle cx="71" cy="18" r="4" fill="none" stroke="#facc15" stroke-width="2.2"/>
      <circle cx="71" cy="82" r="4" fill="none" stroke="#facc15" stroke-width="2.2"/>
      <polyline points="71,18 38,54 71,82" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#ef4444"/>
    </svg>`
  },
  winter_penguin: {
    id: 'winter_penguin',
    shortLabel: 'Penguin',
    emoji: '🐧',
    title: 'Festive Penguin Barebow',
    traits: 'Santa beanie • Green scarf',
    borderClass: 'border-cyan-400',
    bgClass: 'bg-cyan-500/15',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    textClass: 'text-cyan-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#06b6d4" fill-opacity="0.08"/>
      <ellipse cx="46" cy="74" rx="19" ry="16" fill="#1e293b"/>
      <ellipse cx="46" cy="75" rx="13" ry="13" fill="#f8fafc"/>
      <ellipse cx="26" cy="72" rx="5" ry="11" transform="rotate(18 26 72)" fill="#0f172a"/>
      <path d="M30 61 Q46 67 62 61" stroke="#16a34a" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <circle cx="46" cy="46" r="19" fill="#1e293b"/>
      <path d="M30 47 C30 37, 42 37, 46 44 C50 37, 62 37, 62 47 C62 58, 55 63, 46 63 C37 63, 30 58, 30 47 Z" fill="#f8fafc"/>
      <circle cx="38" cy="45" r="3.3" fill="#0f172a"/>
      <circle cx="39" cy="43.8" r="1.1" fill="#fff"/>
      <circle cx="54" cy="45" r="3.3" fill="#0f172a"/>
      <circle cx="55" cy="43.8" r="1.1" fill="#fff"/>
      <ellipse cx="33" cy="50" rx="3" ry="1.8" fill="#fda4af"/>
      <ellipse cx="59" cy="50" rx="3" ry="1.8" fill="#fda4af"/>
      <polygon points="46,54 41,49 51,49" fill="#f97316"/>
      <path d="M28 35 Q46 15 64 35 Z" fill="#dc2626"/>
      <rect x="26" y="32" width="40" height="6" rx="3" fill="#f8fafc"/>
      <circle cx="46" cy="18" r="4.5" fill="#f8fafc"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#22d3ee" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.6" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#ef4444"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#22d3ee" stroke-width="2.2"/>
    </svg>`
  },
  polar_bear: {
    id: 'polar_bear',
    shortLabel: 'Polar Bear',
    emoji: '🐻‍❄️',
    title: 'Polar Bear Frost-Archer',
    traits: 'Holiday earmuffs • Silver bow',
    borderClass: 'border-indigo-400',
    bgClass: 'bg-indigo-500/15',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    textClass: 'text-indigo-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#818cf8" fill-opacity="0.08"/>
      <ellipse cx="46" cy="76" rx="19" ry="14" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
      <path d="M30 62 Q46 68 62 62" stroke="#dc2626" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M30 62 Q46 68 62 62" stroke="#16a34a" stroke-width="6" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
      <circle cx="30" cy="30" r="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="30" cy="30" r="3.5" fill="#fda4af"/>
      <circle cx="62" cy="30" r="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="62" cy="30" r="3.5" fill="#fda4af"/>
      <circle cx="46" cy="46" r="20" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <path d="M26 42 Q46 18 66 42" stroke="#dc2626" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="25" cy="45" rx="4.5" ry="6" fill="#dc2626"/>
      <ellipse cx="67" cy="45" rx="4.5" ry="6" fill="#dc2626"/>
      <ellipse cx="46" cy="53" rx="9" ry="6.5" fill="#e2e8f0"/>
      <circle cx="38" cy="43" r="3.2" fill="#0f172a"/>
      <circle cx="39" cy="41.8" r="1.1" fill="#fff"/>
      <circle cx="54" cy="43" r="3.2" fill="#0f172a"/>
      <circle cx="55" cy="41.8" r="1.1" fill="#fff"/>
      <ellipse cx="46" cy="50" rx="4.2" ry="3" fill="#1e293b"/>
      <path d="M41 55 Q46 59 51 55" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#818cf8" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#38bdf8" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#818cf8"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#facc15" stroke-width="2.2"/>
    </svg>`
  },
  nutcracker_soldier: {
    id: 'nutcracker_soldier',
    shortLabel: 'Nutcracker',
    emoji: '💂',
    title: 'Nutcracker Royal Marksman',
    traits: 'Royal shako hat • Gold bow',
    borderClass: 'border-rose-400',
    bgClass: 'bg-rose-500/15',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    textClass: 'text-rose-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#f43f5e" fill-opacity="0.08"/>
      <ellipse cx="46" cy="77" rx="18" ry="14" fill="#be123c"/>
      <line x1="36" y1="71" x2="56" y2="71" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="36" y1="78" x2="56" y2="78" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="46" cy="71" r="2.2" fill="#fef08a"/>
      <circle cx="46" cy="78" r="2.2" fill="#fef08a"/>
      <ellipse cx="29" cy="69" rx="5" ry="3" fill="#facc15"/>
      <ellipse cx="63" cy="69" rx="5" ry="3" fill="#facc15"/>
      <rect x="29" y="33" width="34" height="31" rx="13" fill="#fed7aa"/>
      <rect x="30" y="12" width="32" height="22" rx="3" fill="#1e293b"/>
      <rect x="27" y="31" width="38" height="4" rx="2" fill="#facc15"/>
      <circle cx="46" cy="22" r="4.5" fill="#facc15"/>
      <circle cx="46" cy="22" r="2" fill="#dc2626"/>
      <circle cx="38" cy="44" r="3.2" fill="#0f172a"/>
      <circle cx="39" cy="42.8" r="1.1" fill="#fff"/>
      <circle cx="54" cy="44" r="3.2" fill="#0f172a"/>
      <circle cx="55" cy="42.8" r="1.1" fill="#fff"/>
      <circle cx="33" cy="49" r="3.2" fill="#fb7185"/>
      <circle cx="59" cy="49" r="3.2" fill="#fb7185"/>
      <path d="M46 52 Q38 48 32 54 Q39 57 46 54 Q53 57 60 54 Q54 48 46 52 Z" fill="#f8fafc"/>
      <polygon points="41,57 51,57 46,66" fill="#f8fafc"/>
      <path d="M73 16 C83 28, 83 72, 73 84" fill="none" stroke="#facc15" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="73,16 38,54 73,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="4.6" fill="#f8fafc" stroke="#be123c" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f43f5e" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#facc15"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#f8fafc" stroke-width="2.2"/>
    </svg>`
  }
};

export const DEFAULT_NEUTRAL_AVATAR = {
  id: 'default_target',
  name: 'Archer Badge',
  species: '',
  title: 'Target Archer',
  emoji: '🎯',
  traits: 'Pick a badge • Ready for Sunday',
  borderClass: 'border-slate-300',
  bgClass: 'bg-amber-50',
  badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
  textClass: 'text-amber-800',
  svg: `<svg viewBox="0 0 100 100" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
    <circle cx="50" cy="50" r="38" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <circle cx="50" cy="50" r="28" fill="#0284c7" stroke="#0369a1" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="18" fill="#e11d48" stroke="#be123c" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="9" fill="#facc15" stroke="#d97706" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="3" fill="#92400e"/>
    <line x1="16" y1="84" x2="84" y2="16" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="88,12 80,14 86,20" fill="#d97706"/>
    <polygon points="12,88 18,82 14,80" fill="#ef4444"/>
  </svg>`
};

export const SECRET_AVATARS = {
  sherwood_fox: {
    id: 'sherwood_fox',
    shortLabel: 'Sherwood Fox',
    species: 'Secret Legend',
    emoji: '🦊',
    title: 'Sherwood Fox Outlaw',
    traits: 'Feathered cap • Gold recurve • Bale 0 Champion',
    borderClass: 'border-amber-400',
    bgClass: 'bg-amber-500/15',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    textClass: 'text-amber-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#f59e0b" fill-opacity="0.12"/>
      <path d="M22 76 Q8 64 16 50 Q24 56 26 68 Z" fill="#ea580c"/>
      <path d="M16 50 Q21 53 23 58 Q17 59 14 55 Z" fill="#fef3c7"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#ea580c"/>
      <ellipse cx="47" cy="76" rx="9" ry="10" fill="#fef3c7"/>
      <polygon points="27,42 23,16 44,29" fill="#ea580c"/>
      <polygon points="29,38 26,21 40,30" fill="#1e293b"/>
      <polygon points="48,29 67,16 64,42" fill="#ea580c"/>
      <polygon points="51,30 64,21 62,38" fill="#1e293b"/>
      <circle cx="46" cy="47" r="20" fill="#f97316"/>
      <path d="M27 50 Q36 58 46 58 Q56 58 65 50 Q58 65 46 66 Q34 65 27 50 Z" fill="#fef3c7"/>
      <path d="M24 34 Q46 18 68 32 L61 21 Q44 12 28 24 Z" fill="#15803d" stroke="#14532d" stroke-width="1.5"/>
      <path d="M58 24 Q70 10 76 14 Q68 22 61 27 Z" fill="#ef4444"/>
      <path d="M34 45 L42 46" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="55" cy="45" r="3.5" fill="#0f172a"/>
      <circle cx="56" cy="43.8" r="1.2" fill="#fff"/>
      <polygon points="46,52 43,49 49,49" fill="#0f172a"/>
      <path d="M42 55 Q46 58 50 55" stroke="#0f172a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M72 16 C83 28, 83 72, 72 84" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      <polyline points="72,16 38,54 72,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#facc15" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#16a34a"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#ef4444" stroke-width="2.2"/>
    </svg>`
  },
  golden_dragon: {
    id: 'golden_dragon',
    shortLabel: 'Golden Dragon',
    species: 'Secret Legend',
    emoji: '🐉',
    title: 'Golden Dragon Archer',
    traits: 'Mythic gold • Flame arrow • Bale 0 Champion',
    borderClass: 'border-yellow-400',
    bgClass: 'bg-yellow-500/15',
    badgeClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
    textClass: 'text-yellow-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#facc15" fill-opacity="0.14"/>
      <path d="M28 58 Q10 42 16 28 Q26 38 34 48 Z" fill="#ca8a04"/>
      <path d="M60 58 Q74 44 68 32 Q60 40 56 48 Z" fill="#ca8a04"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#eab308"/>
      <ellipse cx="47" cy="76" rx="9" ry="10" fill="#fef08a"/>
      <path d="M33 32 Q24 18 30 14 Q36 22 39 30 Z" fill="#fef08a" stroke="#a16207" stroke-width="1"/>
      <path d="M55 30 Q62 18 68 16 Q64 25 58 33 Z" fill="#fef08a" stroke="#a16207" stroke-width="1"/>
      <circle cx="46" cy="46" r="19" fill="#facc15"/>
      <circle cx="38" cy="44" r="3.6" fill="#0f172a"/>
      <circle cx="39" cy="42.8" r="1.2" fill="#fff"/>
      <circle cx="54" cy="44" r="3.6" fill="#0f172a"/>
      <circle cx="55" cy="42.8" r="1.2" fill="#fff"/>
      <path d="M41 53 Q46 57 51 53" stroke="#854d0e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="43" cy="49" r="1.2" fill="#854d0e"/>
      <circle cx="49" cy="49" r="1.2" fill="#854d0e"/>
      <path d="M72 16 C83 28, 83 72, 72 84" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      <polyline points="72,16 38,54 72,84" fill="none" stroke="#fef08a" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="96,54 85,48 88,54 85,60" fill="#f97316"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#facc15" stroke-width="2.2"/>
    </svg>`
  },
  night_owl: {
    id: 'night_owl',
    shortLabel: 'Night Owl',
    species: 'Secret Legend',
    emoji: '🦉',
    title: 'Night Owl Sharpshooter',
    traits: 'Gold monocle • Starlight bow • Bale 0 Champion',
    borderClass: 'border-indigo-400',
    bgClass: 'bg-indigo-500/15',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    textClass: 'text-indigo-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#6366f1" fill-opacity="0.14"/>
      <ellipse cx="46" cy="74" rx="19" ry="16" fill="#4338ca"/>
      <ellipse cx="46" cy="76" rx="11" ry="11" fill="#e0e7ff"/>
      <polygon points="28,36 24,18 40,28" fill="#312e81"/>
      <polygon points="52,28 68,18 64,36" fill="#312e81"/>
      <circle cx="46" cy="46" r="20" fill="#4f46e5"/>
      <circle cx="38" cy="45" r="7" fill="#fef9c3"/>
      <circle cx="38" cy="45" r="3.4" fill="#0f172a"/>
      <circle cx="39" cy="43.8" r="1.2" fill="#fff"/>
      <circle cx="54" cy="45" r="7" fill="#fef9c3" stroke="#facc15" stroke-width="2"/>
      <circle cx="54" cy="45" r="3.4" fill="#0f172a"/>
      <circle cx="55" cy="43.8" r="1.2" fill="#fff"/>
      <polygon points="46,54 42.5,48.5 49.5,48.5" fill="#f59e0b"/>
      <path d="M72 16 C83 28, 83 72, 72 84" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <polyline points="72,16 38,54 72,84" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="36" y1="54" x2="90" y2="54" stroke="#e0f2fe" stroke-width="3"/>
      <polygon points="95,54 86,49 88,54 86,59" fill="#facc15"/>
      <path d="M38 54 L32 50 M38 54 L32 58" stroke="#818cf8" stroke-width="2.2"/>
    </svg>`
  },
  bandit_raccoon: {
    id: 'bandit_raccoon',
    shortLabel: 'Bandit Raccoon',
    species: 'Bale 0 Initiate',
    emoji: '🦝',
    title: 'Bandit Raccoon Rookie',
    traits: 'First Bale 0 shot • Maple twig bow',
    borderClass: 'border-emerald-400',
    bgClass: 'bg-emerald-500/15',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    textClass: 'text-emerald-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="42" fill="#10b981" fill-opacity="0.1"/>
      <path d="M22 76 Q10 66 16 54" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
      <path d="M14 60 L20 62 M16 68 L22 69" stroke="#1e293b" stroke-width="2.5"/>
      <ellipse cx="46" cy="76" rx="17" ry="13" fill="#64748b"/>
      <ellipse cx="47" cy="76" rx="9" ry="9" fill="#e2e8f0"/>
      <circle cx="31" cy="31" r="7" fill="#475569"/>
      <circle cx="31" cy="31" r="3.5" fill="#cbd5e1"/>
      <circle cx="61" cy="31" r="7" fill="#475569"/>
      <circle cx="61" cy="31" r="3.5" fill="#cbd5e1"/>
      <circle cx="46" cy="47" r="19" fill="#94a3b8"/>
      <path d="M29 44 Q37 39 46 44 Q55 39 63 44 Q60 52 52 50 Q46 48 40 50 Q32 52 29 44 Z" fill="#1e293b"/>
      <circle cx="38" cy="45" r="3" fill="#f8fafc"/>
      <circle cx="38.6" cy="44.5" r="1.6" fill="#0f172a"/>
      <circle cx="54" cy="45" r="3" fill="#f8fafc"/>
      <circle cx="54.6" cy="44.5" r="1.6" fill="#0f172a"/>
      <ellipse cx="46" cy="54" rx="7" ry="5" fill="#f1f5f9"/>
      <polygon points="46,53 43.5,50.5 48.5,50.5" fill="#0f172a"/>
      <path d="M72 18 C81 30, 81 70, 72 82" fill="none" stroke="#92400e" stroke-width="3.8" stroke-linecap="round"/>
      <polyline points="72,18 40,54 72,82" fill="none" stroke="#cbd5e1" stroke-width="1.4"/>
      <line x1="38" y1="54" x2="88" y2="54" stroke="#d97706" stroke-width="2.6"/>
      <polygon points="93,54 85,49.5 87,54 85,58.5" fill="#10b981"/>
    </svg>`
  },
  solar_lion: {
    id: 'solar_lion',
    shortLabel: 'Solar Sovereign',
    species: 'Mythic · Lv 5',
    emoji: '🦁',
    title: 'Solar Sovereign Lion',
    traits: 'Sunburst mane • Royal crown • Lv 5 Mythic',
    borderClass: 'border-amber-400',
    bgClass: 'bg-amber-500/20',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/45',
    textClass: 'text-amber-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="43" fill="#f59e0b" fill-opacity="0.18"/>
      <circle cx="50" cy="50" r="39" fill="none" stroke="#facc15" stroke-width="1.2" stroke-dasharray="4 3"/>
      <polygon points="46,16 52,25 62,19 62,30 72,30 66,40 74,48 65,54 69,64 58,64 55,74 46,67 37,74 34,64 23,64 27,54 18,48 26,40 20,30 30,30 30,19 40,25" fill="#c2410c"/>
      <ellipse cx="46" cy="77" rx="17" ry="13" fill="#d97706"/>
      <ellipse cx="46" cy="77" rx="9" ry="9" fill="#fef3c7"/>
      <polygon points="36,24 39,13 46,19 53,13 56,24" fill="#fde047" stroke="#a16207" stroke-width="1"/>
      <circle cx="46" cy="46" r="17" fill="#f59e0b"/>
      <circle cx="39" cy="44" r="3.3" fill="#0f172a"/>
      <circle cx="40" cy="42.8" r="1.2" fill="#fff"/>
      <circle cx="53" cy="44" r="3.3" fill="#0f172a"/>
      <circle cx="54" cy="42.8" r="1.2" fill="#fff"/>
      <ellipse cx="46" cy="52" rx="7" ry="5" fill="#fef3c7"/>
      <polygon points="46,51.5 43,48.5 49,48.5" fill="#7c2d12"/>
      <path d="M42 54 Q46 57 50 54" stroke="#7c2d12" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M72 15 C84 28, 84 72, 72 85" fill="none" stroke="#fde047" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="72,15 39,54 72,85" fill="none" stroke="#fef08a" stroke-width="1.5"/>
      <line x1="37" y1="54" x2="90" y2="54" stroke="#fef08a" stroke-width="3"/>
      <polygon points="96,54 85,48 88,54 85,60" fill="#f97316"/>
      <path d="M39 54 L32 49 M39 54 L32 59" stroke="#ef4444" stroke-width="2.4"/>
    </svg>`
  },
  gilded_griffin: {
    id: 'gilded_griffin',
    shortLabel: 'Gilded Griffin',
    species: 'Mythic · Lv 5',
    emoji: '🦅',
    title: 'Gilded Griffin Archer',
    traits: 'Golden wings • Armor crest • Lv 5 Mythic',
    borderClass: 'border-yellow-400',
    bgClass: 'bg-yellow-500/20',
    badgeClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/45',
    textClass: 'text-yellow-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="43" fill="#eab308" fill-opacity="0.18"/>
      <circle cx="50" cy="50" r="39" fill="none" stroke="#fde047" stroke-width="1.2" stroke-dasharray="4 3"/>
      <path d="M34 62 Q10 46 14 22 Q26 34 34 44 Q26 28 32 22 Q38 34 40 46 Z" fill="#ca8a04"/>
      <path d="M34 60 Q18 48 20 34 Q28 42 36 50 Z" fill="#fef08a"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#b45309"/>
      <ellipse cx="46" cy="76" rx="10" ry="10" fill="#fde047"/>
      <polygon points="31,34 25,18 40,28" fill="#fef08a"/>
      <polygon points="61,34 67,18 52,28" fill="#fef08a"/>
      <circle cx="46" cy="45" r="18" fill="#fef9c3"/>
      <path d="M30 39 Q46 33 62 39" fill="none" stroke="#eab308" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="38.5" cy="44" r="3.4" fill="#0f172a"/>
      <circle cx="39.5" cy="42.8" r="1.2" fill="#38bdf8"/>
      <circle cx="53.5" cy="44" r="3.4" fill="#0f172a"/>
      <circle cx="54.5" cy="42.8" r="1.2" fill="#38bdf8"/>
      <polygon points="46,55 41,47.5 51,47.5" fill="#f59e0b" stroke="#b45309" stroke-width="0.9"/>
      <path d="M72 15 C84 28, 84 72, 72 85" fill="none" stroke="#facc15" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="72,15 39,54 72,85" fill="none" stroke="#e0f2fe" stroke-width="1.5"/>
      <line x1="37" y1="54" x2="90" y2="54" stroke="#38bdf8" stroke-width="3"/>
      <polygon points="96,54 85,48 88,54 85,60" fill="#fde047"/>
      <path d="M39 54 L32 49 M39 54 L32 59" stroke="#f59e0b" stroke-width="2.4"/>
    </svg>`
  },
  imperial_wolf: {
    id: 'imperial_wolf',
    shortLabel: 'Imperial Wolf',
    species: 'Mythic · Lv 5',
    emoji: '🐺',
    title: 'Imperial Gold Wolf',
    traits: 'Gilded armor • Halo sigil • Lv 5 Mythic',
    borderClass: 'border-amber-400',
    bgClass: 'bg-amber-500/20',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/45',
    textClass: 'text-amber-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="43" fill="#facc15" fill-opacity="0.16"/>
      <circle cx="50" cy="50" r="39" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4 3"/>
      <ellipse cx="46" cy="76" rx="19" ry="14" fill="#334155"/>
      <path d="M28 70 Q46 62 64 70 L60 80 Q46 74 32 80 Z" fill="#f59e0b"/>
      <polygon points="28,42 24,14 43,29" fill="#475569"/>
      <polygon points="30,38 27,20 40,30" fill="#fde047"/>
      <polygon points="49,29 68,14 64,42" fill="#475569"/>
      <polygon points="52,30 65,20 62,38" fill="#fde047"/>
      <circle cx="46" cy="47" r="19" fill="#64748b"/>
      <path d="M29 50 Q46 64 63 50 Q58 65 46 66 Q34 65 29 50 Z" fill="#f8fafc"/>
      <polygon points="46,31 49,36 46,41 43,36" fill="#fde047"/>
      <circle cx="38" cy="45" r="3.4" fill="#fde047"/>
      <circle cx="38.5" cy="45" r="1.6" fill="#0f172a"/>
      <circle cx="54" cy="45" r="3.4" fill="#fde047"/>
      <circle cx="54.5" cy="45" r="1.6" fill="#0f172a"/>
      <polygon points="46,53 43,49.5 49,49.5" fill="#0f172a"/>
      <path d="M72 15 C84 28, 84 72, 72 85" fill="none" stroke="#facc15" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="72,15 39,54 72,85" fill="none" stroke="#fef08a" stroke-width="1.5"/>
      <line x1="37" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="96,54 85,48 88,54 85,60" fill="#facc15"/>
      <path d="M39 54 L32 49 M39 54 L32 59" stroke="#f59e0b" stroke-width="2.4"/>
    </svg>`
  },
  ember_phoenix: {
    id: 'ember_phoenix',
    shortLabel: 'Ember Phoenix',
    species: 'Celestial · Lv 10',
    emoji: '🔥',
    title: 'Ember Phoenix Guardian',
    traits: 'Blazing wings • Solar halo • Lv 10 Celestial',
    borderClass: 'border-rose-400',
    bgClass: 'bg-rose-500/20',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/45',
    textClass: 'text-rose-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="44" fill="#f43f5e" fill-opacity="0.16"/>
      <circle cx="46" cy="36" r="24" fill="none" stroke="#fde047" stroke-width="1.8" stroke-opacity="0.85"/>
      <path d="M34 62 Q8 48 12 22 Q24 34 32 42 Q22 24 28 16 Q36 30 40 44 Z" fill="#ef4444"/>
      <path d="M34 62 Q15 50 18 32 Q28 42 36 52 Z" fill="#facc15"/>
      <path d="M40 82 Q24 90 18 82 Q30 78 38 74 Z" fill="#f97316"/>
      <ellipse cx="46" cy="72" rx="15" ry="15" fill="#dc2626"/>
      <ellipse cx="46" cy="72" rx="8" ry="10" fill="#fde047"/>
      <path d="M42 29 Q36 14 44 10 Q47 18 46 28 Z" fill="#facc15"/>
      <path d="M48 29 Q54 14 60 14 Q55 22 51 29 Z" fill="#fb923c"/>
      <circle cx="46" cy="44" r="16" fill="#ef4444"/>
      <circle cx="39" cy="42" r="3.4" fill="#fef08a"/>
      <circle cx="39.5" cy="42" r="1.5" fill="#0f172a"/>
      <circle cx="53" cy="42" r="3.4" fill="#fef08a"/>
      <circle cx="53.5" cy="42" r="1.5" fill="#0f172a"/>
      <polygon points="46,52 42,46 50,46" fill="#facc15"/>
      <path d="M72 14 C85 28, 85 72, 72 86" fill="none" stroke="#fde047" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="72,14 40,54 72,86" fill="none" stroke="#fff7ed" stroke-width="1.6"/>
      <line x1="38" y1="54" x2="90" y2="54" stroke="#fde047" stroke-width="3.2"/>
      <polygon points="97,54 85,47 89,54 85,61" fill="#ef4444"/>
    </svg>`
  },
  lunar_stag: {
    id: 'lunar_stag',
    shortLabel: 'Lunar Stag',
    species: 'Celestial · Lv 10',
    emoji: '🦌',
    title: 'Lunar Stag Guardian',
    traits: 'Moonlit antlers • Aurora bow • Lv 10 Celestial',
    borderClass: 'border-sky-400',
    bgClass: 'bg-indigo-500/20',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/45',
    textClass: 'text-sky-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="44" fill="#312e81" fill-opacity="0.22"/>
      <path d="M48 11 A16 16 0 1 0 60 36 A13 13 0 1 1 48 11 Z" fill="#fde047" fill-opacity="0.85"/>
      <path d="M36 33 Q24 22 22 12 M29 24 L20 24 M33 28 L32 16" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M56 33 Q68 22 70 12 M63 24 L72 24 M59 28 L60 16" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="46" cy="76" rx="17" ry="14" fill="#6366f1"/>
      <ellipse cx="46" cy="76" rx="9" ry="10" fill="#e0f2fe"/>
      <ellipse cx="46" cy="48" rx="16" ry="18" fill="#818cf8"/>
      <circle cx="39" cy="46" r="3.2" fill="#fef08a"/>
      <circle cx="39.5" cy="46" r="1.4" fill="#0f172a"/>
      <circle cx="53" cy="46" r="3.2" fill="#fef08a"/>
      <circle cx="53.5" cy="46" r="1.4" fill="#0f172a"/>
      <polygon points="46,56 42.5,52 49.5,52" fill="#0f172a"/>
      <path d="M72 14 C85 28, 85 72, 72 86" fill="none" stroke="#38bdf8" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="72,14 40,54 72,86" fill="none" stroke="#e0f2fe" stroke-width="1.6"/>
      <line x1="38" y1="54" x2="90" y2="54" stroke="#e0f2fe" stroke-width="3"/>
      <polygon points="97,54 85,47 89,54 85,61" fill="#fde047"/>
      <path d="M40 54 L33 49 M40 54 L33 59" stroke="#a855f7" stroke-width="2.4"/>
    </svg>`
  },
  starlight_pegasus: {
    id: 'starlight_pegasus',
    shortLabel: 'Starlight Pegasus',
    species: 'Celestial · Lv 10',
    emoji: '🦄',
    title: 'Starlight Pegasus Guardian',
    traits: 'Nebula mane • Pearl wings • Lv 10 Celestial',
    borderClass: 'border-pink-400',
    bgClass: 'bg-purple-500/20',
    badgeClass: 'bg-pink-500/20 text-pink-300 border-pink-500/45',
    textClass: 'text-pink-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="44" fill="#a855f7" fill-opacity="0.16"/>
      <path d="M35 64 Q8 50 12 24 Q25 36 35 48 Z" fill="#f8fafc" stroke="#c084fc" stroke-width="1.4"/>
      <path d="M35 64 Q16 54 18 38 Q28 46 36 54 Z" fill="#e0f2fe"/>
      <ellipse cx="46" cy="76" rx="17" ry="14" fill="#f8fafc"/>
      <path d="M30 34 Q20 44 26 60 Q36 56 36 44 Z" fill="#ec4899"/>
      <path d="M32 30 Q26 38 30 50 Q38 46 38 36 Z" fill="#38bdf8"/>
      <polygon points="46,11 42,29 50,29" fill="#fde047" stroke="#f59e0b" stroke-width="0.9"/>
      <circle cx="46" cy="46" r="17" fill="#ffffff"/>
      <circle cx="39" cy="44" r="3.3" fill="#0f172a"/>
      <circle cx="40" cy="42.8" r="1.3" fill="#f472b6"/>
      <circle cx="53" cy="44" r="3.3" fill="#0f172a"/>
      <circle cx="54" cy="42.8" r="1.3" fill="#38bdf8"/>
      <ellipse cx="46" cy="53" rx="6.5" ry="4" fill="#fce7f3"/>
      <path d="M72 14 C85 28, 85 72, 72 86" fill="none" stroke="#f472b6" stroke-width="4.2" stroke-linecap="round"/>
      <polyline points="72,14 40,54 72,86" fill="none" stroke="#fef08a" stroke-width="1.6"/>
      <line x1="38" y1="54" x2="90" y2="54" stroke="#f8fafc" stroke-width="3"/>
      <polygon points="97,54 85,47 89,54 85,61" fill="#38bdf8"/>
      <path d="M40 54 L33 49 M40 54 L33 59" stroke="#f472b6" stroke-width="2.4"/>
    </svg>`
  },
  astral_kitsune: {
    id: 'astral_kitsune',
    shortLabel: 'Astral Kitsune',
    species: 'Apex · Lv 15 Max',
    emoji: '✨',
    title: 'Astral Kitsune Grandmaster',
    traits: '9-tail cosmic fox • Floating crown • Lv 15 Apex',
    borderClass: 'border-fuchsia-400',
    bgClass: 'bg-purple-500/25',
    badgeClass: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/50',
    textClass: 'text-fuchsia-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-k-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#a855f7" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.92"/>
        </radialGradient>
        <linearGradient id="b0-k-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-k-bg)"/>
      <path d="M18 22 L19.5 25 L22.5 26.5 L19.5 28 L18 31 L16.5 28 L13.5 26.5 L16.5 25 Z" fill="#fef08a"/>
      <path d="M84 20 L85 22.5 L87.5 23.5 L85 24.5 L84 27 L83 24.5 L80.5 23.5 L83 22.5 Z" fill="#38bdf8"/>
      <path d="M36 74 Q10 74 10 54 Q22 58 32 66 Z" fill="#fef9c3"/>
      <path d="M36 70 Q12 58 18 38 Q28 48 35 60 Z" fill="#fde047"/>
      <path d="M38 78 Q16 88 22 72 Q30 72 38 74 Z" fill="#f472b6"/>
      <ellipse cx="46" cy="75" rx="16" ry="13" fill="#ffffff"/>
      <polygon points="36,21 39,11 46,17 53,11 56,21" fill="#facc15" stroke="#ffffff" stroke-width="1"/>
      <polygon points="29,43 24,20 43,31" fill="#ffffff"/>
      <polygon points="30,39 27,25 40,32" fill="#f472b6"/>
      <polygon points="49,31 68,20 63,43" fill="#ffffff"/>
      <polygon points="52,32 65,25 62,39" fill="#38bdf8"/>
      <circle cx="46" cy="47" r="18" fill="#ffffff"/>
      <polygon points="46,33 49,37 46,41 43,37" fill="#a855f7" stroke="#facc15" stroke-width="0.8"/>
      <circle cx="38" cy="46" r="3.4" fill="#0f172a"/><circle cx="38.8" cy="45" r="1.4" fill="#38bdf8"/>
      <circle cx="54" cy="46" r="3.4" fill="#0f172a"/><circle cx="54.8" cy="45" r="1.4" fill="#f472b6"/>
      <polygon points="46,53 43.5,50 48.5,50" fill="#f59e0b"/>
      <path d="M72 13 C86 27, 86 73, 72 87" fill="none" stroke="url(#b0-k-bow)" stroke-width="4.5" stroke-linecap="round"/>
      <polyline points="72,13 38,54 72,87" fill="none" stroke="#ffffff" stroke-width="1.6"/>
      <line x1="36" y1="54" x2="91" y2="54" stroke="#ffffff" stroke-width="3.2"/>
      <polygon points="98,54 86,47 90,54 86,61" fill="#facc15"/>
      <path d="M38 54 L31 49 M38 54 L31 59" stroke="#38bdf8" stroke-width="2.4"/>
    </svg>`
  },
  cosmic_white_tiger: {
    id: 'cosmic_white_tiger',
    shortLabel: 'Cosmic Tiger',
    species: 'Apex · Lv 15 Max',
    emoji: '🐯',
    title: 'Cosmic White Tiger Grandmaster',
    traits: 'Celestial Byakko • Crown halo • Lv 15 Apex',
    borderClass: 'border-cyan-400',
    bgClass: 'bg-sky-500/25',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50',
    textClass: 'text-cyan-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-t-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.92"/>
        </radialGradient>
        <linearGradient id="b0-t-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#facc15"/><stop offset="50%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-t-bg)"/>
      <circle cx="46" cy="46" r="34" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="5 3"/>
      <path d="M18 24 L19.5 27 L22.5 28.5 L19.5 30 L18 33 L16.5 30 L13.5 28.5 L16.5 27 Z" fill="#38bdf8"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="#f8fafc"/>
      <path d="M32 72 L40 74 M52 74 L60 72" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="36,21 39,11 46,17 53,11 56,21" fill="#fde047" stroke="#38bdf8" stroke-width="1"/>
      <circle cx="30" cy="32" r="7" fill="#ffffff"/>
      <circle cx="30" cy="32" r="3.5" fill="#38bdf8"/>
      <circle cx="62" cy="32" r="7" fill="#ffffff"/>
      <circle cx="62" cy="32" r="3.5" fill="#38bdf8"/>
      <circle cx="46" cy="47" r="19" fill="#ffffff"/>
      <path d="M41 31 L46 36 L51 31 M29 45 L35 46 M57 46 L63 45" stroke="#6366f1" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <circle cx="38" cy="46" r="3.5" fill="#0f172a"/><circle cx="38.8" cy="45" r="1.4" fill="#fde047"/>
      <circle cx="54" cy="46" r="3.5" fill="#0f172a"/><circle cx="54.8" cy="45" r="1.4" fill="#fde047"/>
      <polygon points="46,53 43,49.5 49,49.5" fill="#38bdf8"/>
      <path d="M42 56 Q46 59 50 56" stroke="#0f172a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M72 13 C86 27, 86 73, 72 87" fill="none" stroke="url(#b0-t-bow)" stroke-width="4.5" stroke-linecap="round"/>
      <polyline points="72,13 38,54 72,87" fill="none" stroke="#ffffff" stroke-width="1.6"/>
      <line x1="36" y1="54" x2="91" y2="54" stroke="#ffffff" stroke-width="3.2"/>
      <polygon points="98,54 86,47 90,54 86,61" fill="#38bdf8"/>
      <path d="M38 54 L31 49 M38 54 L31 59" stroke="#facc15" stroke-width="2.4"/>
    </svg>`
  },
  prism_wyrm: {
    id: 'prism_wyrm',
    shortLabel: 'Prism Wyrm',
    species: 'Apex · Lv 15 Max',
    emoji: '💎',
    title: 'Eternal Prism Wyrm',
    traits: 'Diamond-gold dragon • Twin halo • Lv 15 Apex',
    borderClass: 'border-pink-400',
    bgClass: 'bg-fuchsia-500/25',
    badgeClass: 'bg-pink-500/20 text-pink-300 border-pink-500/50',
    textClass: 'text-pink-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-p-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f472b6" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.94"/>
        </radialGradient>
        <linearGradient id="b0-p-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-p-bg)"/>
      <circle cx="46" cy="46" r="35" fill="none" stroke="#fde047" stroke-width="1.4" stroke-opacity="0.75"/>
      <path d="M26 58 Q8 40 14 22 Q26 34 34 46 Z" fill="#a855f7"/>
      <path d="M62 58 Q76 42 70 26 Q62 36 58 46 Z" fill="#38bdf8"/>
      <ellipse cx="46" cy="76" rx="18" ry="14" fill="url(#b0-p-body)"/>
      <path d="M33 31 Q22 14 30 10 Q37 20 40 29 Z" fill="#fde047" stroke="#ffffff" stroke-width="0.9"/>
      <path d="M55 29 Q62 14 70 12 Q65 22 59 31 Z" fill="#fde047" stroke="#ffffff" stroke-width="0.9"/>
      <circle cx="46" cy="46" r="19" fill="url(#b0-p-body)"/>
      <polygon points="46,32 50,37 46,42 42,37" fill="#ffffff"/>
      <circle cx="38" cy="45" r="3.6" fill="#0f172a"/><circle cx="39" cy="44" r="1.4" fill="#38bdf8"/>
      <circle cx="54" cy="45" r="3.6" fill="#0f172a"/><circle cx="55" cy="44" r="1.4" fill="#f472b6"/>
      <path d="M41 54 Q46 58 51 54" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M72 13 C86 27, 86 73, 72 87" fill="none" stroke="url(#b0-p-body)" stroke-width="4.5" stroke-linecap="round"/>
      <polyline points="72,13 38,54 72,87" fill="none" stroke="#ffffff" stroke-width="1.6"/>
      <line x1="36" y1="54" x2="91" y2="54" stroke="#fef08a" stroke-width="3.2"/>
      <polygon points="98,54 86,47 90,54 86,61" fill="#f472b6"/>
      <path d="M38 54 L31 49 M38 54 L31 59" stroke="#38bdf8" stroke-width="2.4"/>
    </svg>`
  }
};

export const AVATAR_THEME_PACKS = {
  default: {
    id: 'default',
    label: 'Classic Pets',
    emoji: '🐾',
    petTabLabel: 'Classic Pets',
    petHeading: 'Choose your badge',
    pets: CLASSIC_PET_AVATARS,
    extraTab: null
  },
  christmas: {
    id: 'christmas',
    label: 'Christmas Holiday Pack',
    emoji: '🎄',
    petTabLabel: 'Christmas Pets',
    petHeading: 'Holiday edition of your classic pet badge',
    pets: CHRISTMAS_PET_AVATARS,
    extraTab: {
      id: 'holiday',
      label: 'Holiday Icons',
      emoji: '🎅',
      heading: 'Festive Christmas character badges',
      isNew: true,
      ids: HOLIDAY_AVATAR_IDS,
      avatars: HOLIDAY_ICON_AVATARS
    }
  }
};

export function getActiveThemePack(themeName = ACTIVE_AVATAR_THEME) {
  return AVATAR_THEME_PACKS[themeName] || AVATAR_THEME_PACKS.default;
}

export const SECRET_AVATAR_FRAME_CLASSES = {
  bandit_raccoon: 'bale0-frame-initiate',
  sherwood_fox: 'bale0-frame-initiate',
  night_owl: 'bale0-frame-initiate',
  golden_dragon: 'bale0-frame-mythic',
  solar_lion: 'bale0-frame-mythic',
  gilded_griffin: 'bale0-frame-mythic',
  imperial_wolf: 'bale0-frame-mythic',
  ember_phoenix: 'bale0-frame-celestial',
  lunar_stag: 'bale0-frame-celestial',
  starlight_pegasus: 'bale0-frame-celestial',
  astral_kitsune: 'bale0-frame-apex',
  cosmic_white_tiger: 'bale0-frame-apex',
  prism_wyrm: 'bale0-frame-apex'
};

export function getSecretAvatarFrameClass(avatarId) {
  return SECRET_AVATAR_FRAME_CLASSES[String(avatarId || '').trim()] || '';
}

export function injectSecretAvatarFrameStyles() {
  if (typeof document === 'undefined' || document.getElementById('bale0-frame-styles')) return;
  const style = document.createElement('style');
  style.id = 'bale0-frame-styles';
  style.textContent = `
    @keyframes bale0-foil {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes bale0-initiate-pulse {
      0%, 100% { box-shadow: 0 0 6px rgba(16, 185, 129, 0.45); }
      50% { box-shadow: 0 0 13px rgba(52, 211, 153, 0.85); }
    }
    @keyframes bale0-mythic-pulse {
      0%, 100% { box-shadow: 0 0 8px rgba(245, 158, 11, 0.5); }
      50% { box-shadow: 0 0 18px rgba(250, 204, 21, 0.95); }
    }
    @keyframes bale0-celestial-pulse {
      0%, 100% { box-shadow: 0 0 10px rgba(244, 63, 94, 0.55), 0 0 18px rgba(168, 85, 247, 0.35); }
      50% { box-shadow: 0 0 18px rgba(244, 63, 94, 0.9), 0 0 28px rgba(56, 189, 248, 0.7); }
    }
    @keyframes bale0-apex-pulse {
      0%, 100% { box-shadow: 0 0 12px rgba(168, 85, 247, 0.7), 0 0 22px rgba(56, 189, 248, 0.5); }
      50% { box-shadow: 0 0 22px rgba(250, 204, 21, 0.95), 0 0 34px rgba(236, 72, 153, 0.75); }
    }
    .bale0-frame-initiate {
      background: linear-gradient(135deg, #34d399, #10b981, #a7f3d0, #059669);
      background-size: 220% 220%;
      animation: bale0-foil 3.8s ease infinite, bale0-initiate-pulse 2.8s ease-in-out infinite;
    }
    .bale0-frame-mythic {
      background: linear-gradient(135deg, #fde047, #f59e0b, #fef08a, #b45309);
      background-size: 250% 250%;
      animation: bale0-foil 3.4s ease infinite, bale0-mythic-pulse 2.4s ease-in-out infinite;
    }
    .bale0-frame-celestial {
      background: linear-gradient(135deg, #fb7185, #f97316, #fde047, #a855f7, #38bdf8);
      background-size: 280% 280%;
      animation: bale0-foil 3s ease infinite, bale0-celestial-pulse 2.2s ease-in-out infinite;
    }
    .bale0-frame-apex {
      background: linear-gradient(135deg, #38bdf8, #a855f7, #f472b6, #facc15, #34d399, #38bdf8);
      background-size: 300% 300%;
      animation: bale0-foil 2.5s linear infinite, bale0-apex-pulse 2s ease-in-out infinite;
    }
  `;
  document.head.appendChild(style);
}

export function renderAvatarBadgeHtml(av, {
  sizeClass = 'w-10 h-10',
  borderWidthClass = 'border-2',
  ringPadding = 'p-[2.5px]',
  innerBgClass = 'bg-slate-900',
  extraClass = ''
} = {}) {
  const avatar = av || DEFAULT_NEUTRAL_AVATAR;
  const frameClass = getSecretAvatarFrameClass(avatar.id);
  if (frameClass) {
    injectSecretAvatarFrameStyles();
    return `<div class="${sizeClass} rounded-full ${ringPadding} ${frameClass} shrink-0 ${extraClass}"><div class="w-full h-full rounded-full ${innerBgClass} flex items-center justify-center p-0.5 overflow-hidden">${avatar.svg}</div></div>`;
  }
  return `<div class="${sizeClass} rounded-full ${avatar.bgClass || 'bg-slate-100'} ${borderWidthClass} ${avatar.borderClass || 'border-slate-300'} flex items-center justify-center shrink-0 p-0.5 overflow-hidden ${extraClass}">${avatar.svg}</div>`;
}

export function applyAvatarBadgeToElement(el, av, {
  sizeClass = 'w-14 h-14',
  borderWidthClass = 'border-2',
  ringPadding = 'p-[3px]',
  innerBgClass = 'bg-white',
  extraClass = ''
} = {}) {
  if (!el) return;
  const avatar = av || DEFAULT_NEUTRAL_AVATAR;
  const frameClass = getSecretAvatarFrameClass(avatar.id);
  if (frameClass) {
    injectSecretAvatarFrameStyles();
    el.className = `${sizeClass} rounded-full ${ringPadding} ${frameClass} shrink-0 ${extraClass}`;
    el.innerHTML = `<div class="w-full h-full rounded-full ${innerBgClass} flex items-center justify-center p-0.5 overflow-hidden">${avatar.svg}</div>`;
  } else {
    el.className = `${sizeClass} rounded-full ${avatar.bgClass || 'bg-slate-100'} ${borderWidthClass} ${avatar.borderClass || 'border-slate-300'} flex items-center justify-center shrink-0 p-0.5 overflow-hidden ${extraClass}`;
    el.innerHTML = avatar.svg;
  }
}

// Lookup map for every valid avatar ID under the requested theme pack.
// Always includes HOLIDAY_ICON_AVATARS and SECRET_AVATARS so historical,
// seasonal, or unlocked secret badges render cleanly in any theme.
export function getThemeAvatars(themeName = ACTIVE_AVATAR_THEME) {
  injectSecretAvatarFrameStyles();
  const pack = getActiveThemePack(themeName);
  return {
    ...HOLIDAY_ICON_AVATARS,
    ...SECRET_AVATARS,
    ...pack.pets
  };
}

export function resolvePresetAvatar(id, themeName = ACTIVE_AVATAR_THEME) {
  const catalog = getThemeAvatars(themeName);
  return (id && catalog[id]) || DEFAULT_NEUTRAL_AVATAR;
}
