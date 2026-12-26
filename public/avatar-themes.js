// Shared archer avatar artwork and seasonal theme packs (browser ES module,
// shared by index.html and scoring.html).
//
// Original classic pet avatars are preserved untouched in CLASSIC_PET_AVATARS.
// Seasonal theme packs (such as CHRISTMAS_PET_AVATARS) provide duplicated
// variants keyed by the exact same pet IDs so toggling ACTIVE_AVATAR_THEME in
// archer-avatars.js switches every archer's badge cleanly and reversibly without
// touching Firestore records.

import { ACTIVE_AVATAR_THEME, HOLIDAY_AVATAR_IDS, NEW_YEAR_AVATAR_IDS } from './archer-avatars.js?v=20261226';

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

function dressPetAvatar(baseAvatar, spec, overlayMap = XMAS_OVERLAYS) {
  const overlayMarkup = spec.overlays.map(key => overlayMap[key] || '').join('');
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
    dressPetAvatar(base, CHRISTMAS_PET_SPECS[id], XMAS_OVERLAYS)
  ])
);

// Tailored NYC 2027 New Year SVG overlays fitted to each pet's silhouette.
const NYC2027_OVERLAYS = {
  sparkles: `
      <path d="M14 21 L15.4 24.6 L19 26 L15.4 27.4 L14 31 L12.6 27.4 L9 26 L12.6 24.6 Z" fill="#ffd23f" fill-opacity="0.95"/>
      <circle cx="85" cy="22" r="1.9" fill="#36a9ff" fill-opacity="0.9"/>
      <circle cx="13" cy="54" r="1.5" fill="#ff3b4f" fill-opacity="0.85"/>
      <circle cx="87" cy="76" r="1.8" fill="#ffd23f" fill-opacity="0.85"/>`,
  glasses2027: `
      <rect x="29" y="38.5" width="14.5" height="9.5" rx="3.2" fill="#0f172a" fill-opacity="0.28" stroke="#ffd23f" stroke-width="2.1"/>
      <rect x="48.5" y="38.5" width="14.5" height="9.5" rx="3.2" fill="#0f172a" fill-opacity="0.28" stroke="#ffd23f" stroke-width="2.1"/>
      <line x1="43.5" y1="43" x2="48.5" y2="43" stroke="#ffd23f" stroke-width="2.1"/>
      <line x1="26" y1="42" x2="29" y2="42.5" stroke="#ffd23f" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="63" y1="42.5" x2="66" y2="42" stroke="#ffd23f" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="32" y1="41" x2="36" y2="45" stroke="#fff3b0" stroke-width="1" stroke-opacity="0.7" stroke-linecap="round"/>
      <line x1="51.5" y1="41" x2="55.5" y2="45" stroke="#fff3b0" stroke-width="1" stroke-opacity="0.7" stroke-linecap="round"/>`,
  mirrorPendant: `
      <path d="M33 63 Q46 70 59 63" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="46" cy="71" r="6.2" fill="#e2e8f0" stroke="#475569" stroke-width="0.9"/>
      <path d="M40.5 69 H51.5 M40.5 72.5 H51.5 M44 65.2 V76.8 M48 65.2 V76.8" stroke="#64748b" stroke-width="0.75"/>
      <rect x="44.3" y="69.2" width="3.4" height="3" fill="#ffd23f" fill-opacity="0.85"/>
      <circle cx="43" cy="68" r="1.1" fill="#ffffff"/>`,
  discoBowtie: `
      <polygon points="46,66 36,61.5 36,70.5" fill="#e2e8f0" stroke="#475569" stroke-width="0.8"/>
      <polygon points="46,66 56,61.5 56,70.5" fill="#cbd5e1" stroke="#475569" stroke-width="0.8"/>
      <line x1="39.5" y1="63" x2="39.5" y2="69" stroke="#64748b" stroke-width="0.7"/>
      <line x1="52.5" y1="63" x2="52.5" y2="69" stroke="#64748b" stroke-width="0.7"/>
      <circle cx="46" cy="66" r="2.6" fill="#ffd23f" stroke="#b45309" stroke-width="0.7"/>`,
  fireworkTip: `
      <g stroke-linecap="round" stroke-width="1.65">
        <line x1="93" y1="54" x2="98.5" y2="46.5" stroke="#ffd23f"/>
        <line x1="93" y1="54" x2="99.5" y2="54" stroke="#ffffff"/>
        <line x1="93" y1="54" x2="98.5" y2="61.5" stroke="#ff3b4f"/>
        <line x1="93" y1="54" x2="91.5" y2="44.5" stroke="#36a9ff"/>
        <line x1="93" y1="54" x2="91.5" y2="63.5" stroke="#ffd23f"/>
      </g>
      <circle cx="93" cy="54" r="2.1" fill="#fff3b0"/>`,
  topHatBetweenEars: `
      <rect x="35" y="10" width="22" height="16" rx="2" fill="#0f172a" stroke="#475569" stroke-width="0.8"/>
      <rect x="35" y="21.5" width="22" height="3.5" fill="#ffd23f"/>
      <rect x="31" y="24.5" width="30" height="3.2" rx="1.6" fill="#1e293b" stroke="#64748b" stroke-width="0.6"/>
      <text x="46" y="19.5" text-anchor="middle" font-size="7" font-weight="900" font-family="system-ui, sans-serif" fill="#ffd23f">27</text>`,
  fullTopHat: `
      <rect x="33" y="13" width="26" height="17" rx="2.2" fill="#0f172a" stroke="#475569" stroke-width="0.8"/>
      <rect x="33" y="25" width="26" height="3.8" fill="#ffd23f"/>
      <rect x="27" y="28.2" width="38" height="3.6" rx="1.8" fill="#1e293b" stroke="#64748b" stroke-width="0.6"/>
      <text x="46" y="23" text-anchor="middle" font-size="7.5" font-weight="900" font-family="system-ui, sans-serif" fill="#ffd23f">27</text>`,
  topknotTopHat: `
      <rect x="36" y="6" width="20" height="14" rx="2" fill="#0f172a" stroke="#475569" stroke-width="0.8"/>
      <rect x="36" y="16" width="20" height="3.2" fill="#ffd23f"/>
      <rect x="32.5" y="18.8" width="27" height="3" rx="1.5" fill="#1e293b" stroke="#64748b" stroke-width="0.6"/>
      <text x="46" y="14.2" text-anchor="middle" font-size="6.5" font-weight="900" font-family="system-ui, sans-serif" fill="#ffd23f">27</text>`,
  partyCrown: `
      <path d="M35 27 Q46 23 57 27" stroke="#ffd23f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <polygon points="46,12 48.3,18 54,18.3 49.5,21.5 51,26.5 46,23.5 41,26.5 42.5,21.5 38,18.3 43.7,18" fill="#ffd23f" stroke="#b45309" stroke-width="0.6"/>
      <circle cx="37" cy="24" r="2" fill="#36a9ff"/>
      <circle cx="55" cy="24" r="2" fill="#ff3b4f"/>`,
  tiara2027: `
      <path d="M34 28 Q46 23 58 28" stroke="#e2e8f0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <text x="46" y="22.5" text-anchor="middle" font-size="9" font-weight="900" font-family="system-ui, sans-serif" fill="#ffd23f" stroke="#78350f" stroke-width="0.5">2027</text>`
};

const NYC2027_PET_SPECS = {
  tabby_cat: {
    title: 'Times Square Tabby 2027',
    traits: '2027 glasses • Mirror-ball pendant • Firework arrow',
    overlays: ['sparkles', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  calico_cat: {
    title: 'Midnight Calico Star 2027',
    traits: '2027 tiara • Mirror-ball pendant • Firework arrow',
    overlays: ['sparkles', 'tiara2027', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  shiba_dog: {
    title: 'NYC Shiba Countdown 2027',
    traits: '2027 glasses • Mirror-ball pendant • Firework arrow',
    overlays: ['sparkles', 'topHatBetweenEars', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  husky_dog: {
    title: 'Disco Husky Compound 2027',
    traits: '2027 glasses • Disco bowtie • Firework arrow',
    overlays: ['sparkles', 'glasses2027', 'discoBowtie', 'fireworkTip']
  },
  golden_dog: {
    title: 'Broadway Golden Ranger 2027',
    traits: 'Midnight top hat • 2027 glasses • Mirror-ball pendant',
    overlays: ['sparkles', 'fullTopHat', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  shadow_cat: {
    title: 'Manhattan Shadow Archer 2027',
    traits: '2027 glasses • Mirror-ball pendant • Firework arrow',
    overlays: ['sparkles', 'partyCrown', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  corgi_dog: {
    title: 'Countdown Corgi Marksman 2027',
    traits: '2027 tiara • 2027 glasses • Mirror-ball pendant',
    overlays: ['sparkles', 'tiara2027', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  bengal_cat: {
    title: 'Skyline Bengal Bowhunter 2027',
    traits: '2027 glasses • Disco bowtie • Firework arrow',
    overlays: ['sparkles', 'partyCrown', 'glasses2027', 'discoBowtie', 'fireworkTip']
  },
  devon_rex_cat: {
    title: 'Studio 54 Devon Rex 2027',
    traits: '2027 glasses • Mirror-ball pendant • Firework arrow',
    overlays: ['sparkles', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  siamese_cat: {
    title: 'Midtown Siamese Sniper 2027',
    traits: 'Midnight top hat • 2027 glasses • Mirror-ball pendant',
    overlays: ['sparkles', 'topHatBetweenEars', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  maine_coon_cat: {
    title: 'Empire Maine Coon 2027',
    traits: '2027 glasses • Disco bowtie • Firework arrow',
    overlays: ['sparkles', 'topHatBetweenEars', 'glasses2027', 'discoBowtie', 'fireworkTip']
  },
  tuxedo_cat: {
    title: 'Black-Tie Tuxedo 2027',
    traits: 'Midnight top hat • Disco bowtie • Firework arrow',
    overlays: ['sparkles', 'topHatBetweenEars', 'glasses2027', 'discoBowtie', 'fireworkTip']
  },
  scottish_fold_cat: {
    title: 'Ball-Drop Scottish Fold 2027',
    traits: '2027 tiara • 2027 glasses • Mirror-ball pendant',
    overlays: ['sparkles', 'fullTopHat', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  german_shepherd_dog: {
    title: 'Gotham Shepherd Scout 2027',
    traits: '2027 glasses • Mirror-ball pendant • Firework arrow',
    overlays: ['sparkles', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  border_collie_dog: {
    title: 'Firework Border Collie 2027',
    traits: 'Party crown • 2027 glasses • Disco bowtie',
    overlays: ['sparkles', 'partyCrown', 'glasses2027', 'discoBowtie', 'fireworkTip']
  },
  samoyed_dog: {
    title: 'Starlight Samoyed 2027',
    traits: '2027 tiara • 2027 glasses • Mirror-ball pendant',
    overlays: ['sparkles', 'tiara2027', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  },
  dachshund_dog: {
    title: 'Fifth Ave Dachshund 2027',
    traits: 'Midnight top hat • 2027 glasses • Disco bowtie',
    overlays: ['sparkles', 'fullTopHat', 'glasses2027', 'discoBowtie', 'fireworkTip']
  },
  poodle_dog: {
    title: 'Gala Poodle Olympian 2027',
    traits: 'Topknot top hat • 2027 glasses • Mirror-ball pendant',
    overlays: ['sparkles', 'topknotTopHat', 'glasses2027', 'mirrorPendant', 'fireworkTip']
  }
};

// Duplicated NYC 2027 variants of all 18 classic pet badges (originals in CLASSIC_PET_AVATARS remain untouched).
export const NYC2027_PET_AVATARS = Object.fromEntries(
  Object.entries(CLASSIC_PET_AVATARS).map(([id, base]) => [
    id,
    dressPetAvatar(base, NYC2027_PET_SPECS[id], NYC2027_OVERLAYS)
  ])
);

// 6 standalone NYC 2027 theme icon badges (optional picks in the NYC 2027 Icons tab).
export const NEW_YEAR_ICON_AVATARS = {
  nyc_disco_ball: {
    id: 'nyc_disco_ball',
    shortLabel: 'Disco Ball',
    emoji: '🪩',
    title: 'Times Square Crystal Ball',
    traits: 'Faceted mirror ball • Target-ring glint',
    borderClass: 'border-amber-400',
    bgClass: 'bg-indigo-500/20',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="46" fill="#0b102c"/>
      <circle cx="50" cy="48" r="34" fill="#ffd23f" fill-opacity="0.16"/>
      <line x1="50" y1="6" x2="50" y2="88" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
      <circle cx="50" cy="48" r="24" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
      <path d="M27 40 H73 M26 48 H74 M27 56 H73 M32 32 H68 M32 64 H68" stroke="#475569" stroke-width="1"/>
      <path d="M50 24 V72 M39 26 Q34 48 39 70 M61 26 Q66 48 61 70" fill="none" stroke="#475569" stroke-width="1"/>
      <rect x="42" y="40.5" width="7.5" height="7" fill="#ffd23f"/>
      <rect x="50.5" y="48.5" width="7.5" height="7" fill="#ff3b4f"/>
      <rect x="34" y="48.5" width="7" height="7" fill="#36a9ff"/>
      <rect x="50.5" y="32.5" width="7" height="7" fill="#ffffff"/>
      <path d="M22 22 L24 27 L29 29 L24 31 L22 36 L20 31 L15 29 L20 27 Z" fill="#ffd23f"/>
      <path d="M79 26 L80.5 30 L84.5 31.5 L80.5 33 L79 37 L77.5 33 L73.5 31.5 L77.5 30 Z" fill="#ffffff"/>
      <rect x="33" y="75" width="34" height="14" rx="4" fill="#1e293b" stroke="#ffd23f" stroke-width="1.2"/>
      <text x="50" y="85.5" text-anchor="middle" font-size="10.5" font-weight="900" font-family="system-ui, sans-serif" fill="#ffd23f">2027</text>
    </svg>`
  },
  liberty_archer: {
    id: 'liberty_archer',
    shortLabel: 'Liberty',
    emoji: '🗽',
    title: 'Lady Liberty Archer',
    traits: '7-ray crown • Golden torch arrow',
    borderClass: 'border-teal-400',
    bgClass: 'bg-teal-500/20',
    badgeClass: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    textClass: 'text-teal-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="46" fill="#0b1332"/>
      <polygon points="50,12 53,34 47,34" fill="#5eead4"/>
      <polygon points="28,18 43,36 37,39" fill="#5eead4"/>
      <polygon points="72,18 63,39 57,36" fill="#5eead4"/>
      <polygon points="16,33 37,43 34,48" fill="#2dd4bf"/>
      <polygon points="84,33 66,48 63,43" fill="#2dd4bf"/>
      <path d="M31 46 Q50 32 69 46 L66 53 Q50 43 34 53 Z" fill="#2dd4bf" stroke="#0f766e" stroke-width="1.2"/>
      <circle cx="50" cy="57" r="14" fill="#5eead4" stroke="#0f766e" stroke-width="1"/>
      <circle cx="45" cy="56" r="2" fill="#0f172a"/>
      <circle cx="55" cy="56" r="2" fill="#0f172a"/>
      <path d="M46 62 Q50 65 54 62" stroke="#0f172a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M34 86 Q50 70 66 86 Z" fill="#14b8a6"/>
      <line x1="77" y1="84" x2="77" y2="30" stroke="#ffd23f" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="77,20 71,32 77,29 83,32" fill="#ff3b4f"/>
      <path d="M77 14 Q84 22 77 28 Q70 22 77 14 Z" fill="#ffd23f"/>
      <circle cx="23" cy="20" r="1.6" fill="#ffd23f"/>
      <circle cx="83" cy="54" r="1.5" fill="#36a9ff"/>
    </svg>`
  },
  midnight_champagne: {
    id: 'midnight_champagne',
    shortLabel: 'Midnight Toast',
    emoji: '🥂',
    title: 'Midnight Champagne Toast',
    traits: 'Clinking flutes • Golden 2027 bubbles',
    borderClass: 'border-yellow-400',
    bgClass: 'bg-amber-500/20',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="46" fill="#110c2b"/>
      <circle cx="50" cy="24" r="3" fill="#ffd23f"/>
      <circle cx="42" cy="18" r="2" fill="#fff3b0"/>
      <circle cx="59" cy="16" r="2.2" fill="#36a9ff"/>
      <circle cx="51" cy="13" r="1.8" fill="#ff3b4f"/>
      <g transform="rotate(-14 38 56)">
        <path d="M30 28 H46 L44 52 Q38 60 32 52 Z" fill="#fde047" fill-opacity="0.85" stroke="#ffffff" stroke-width="1.8"/>
        <line x1="38" y1="56" x2="38" y2="78" stroke="#e2e8f0" stroke-width="2.4"/>
        <ellipse cx="38" cy="79" rx="9" ry="2.6" fill="#e2e8f0"/>
      </g>
      <g transform="rotate(14 62 56)">
        <path d="M54 28 H70 L68 52 Q62 60 56 52 Z" fill="#fde047" fill-opacity="0.85" stroke="#ffffff" stroke-width="1.8"/>
        <line x1="62" y1="56" x2="62" y2="78" stroke="#e2e8f0" stroke-width="2.4"/>
        <ellipse cx="62" cy="79" rx="9" ry="2.6" fill="#e2e8f0"/>
      </g>
      <rect x="27" y="66" width="46" height="15" rx="7.5" fill="#0f172a" stroke="#ffd23f" stroke-width="1.4"/>
      <text x="50" y="77" text-anchor="middle" font-size="11" font-weight="900" font-family="system-ui, sans-serif" fill="#ffd23f">2027</text>
    </svg>`
  },
  firework_bullseye: {
    id: 'firework_bullseye',
    shortLabel: 'Firework X',
    emoji: '🎆',
    title: 'Arrow Firework Bullseye',
    traits: 'Target-ring burst • Piercing midnight arrow',
    borderClass: 'border-rose-400',
    bgClass: 'bg-rose-500/20',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    textClass: 'text-rose-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="46" fill="#080b22"/>
      <circle cx="50" cy="50" r="36" fill="none" stroke="#f4f4ff" stroke-width="2.6" stroke-dasharray="5 5"/>
      <circle cx="50" cy="50" r="27" fill="none" stroke="#36a9ff" stroke-width="3.2" stroke-dasharray="6 4"/>
      <circle cx="50" cy="50" r="18" fill="none" stroke="#ff3b4f" stroke-width="3.6" stroke-dasharray="5 3"/>
      <circle cx="50" cy="50" r="9.5" fill="#ffd23f"/>
      <circle cx="50" cy="50" r="4" fill="#ffffff"/>
      <line x1="16" y1="84" x2="78" y2="22" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="86,14 71,19 77,23 81,29" fill="#ffd23f"/>
      <path d="M22 78 L14 75 M22 78 L25 86 M27 73 L19 70 M27 73 L30 81" stroke="#ff3b4f" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  times_square_tophat: {
    id: 'times_square_tophat',
    shortLabel: '1907 Top Hat',
    emoji: '🎩',
    title: '1907 Times Square Top Hat',
    traits: 'Illuminated 2027 hatband • Crossed arrows',
    borderClass: 'border-indigo-400',
    bgClass: 'bg-indigo-500/20',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    textClass: 'text-indigo-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="46" fill="#0d1030"/>
      <line x1="18" y1="78" x2="82" y2="24" stroke="#36a9ff" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="82" y1="78" x2="18" y2="24" stroke="#ff3b4f" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="28" y="20" width="44" height="42" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1.6"/>
      <rect x="28" y="48" width="44" height="12" fill="#ffd23f"/>
      <text x="50" y="57.5" text-anchor="middle" font-size="10.5" font-weight="900" font-family="system-ui, sans-serif" fill="#0f172a">2027</text>
      <ellipse cx="50" cy="63" rx="34" ry="7" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.5"/>
      <polygon points="50,78 36,71 36,85" fill="#e2e8f0"/>
      <polygon points="50,78 64,71 64,85" fill="#cbd5e1"/>
      <circle cx="50" cy="78" r="4" fill="#ffd23f"/>
    </svg>`
  },
  nyc_midnight_taxi: {
    id: 'nyc_midnight_taxi',
    shortLabel: 'NYC Cab',
    emoji: '🚕',
    title: 'Manhattan Midnight Cab',
    traits: '2027 roof beacon • Bullseye hood',
    borderClass: 'border-amber-400',
    bgClass: 'bg-amber-500/20',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="46" fill="#0b102c"/>
      <rect x="14" y="24" width="12" height="32" fill="#1e293b"/>
      <rect x="30" y="16" width="14" height="40" fill="#172042"/>
      <rect x="56" y="14" width="14" height="42" fill="#172042"/>
      <rect x="74" y="26" width="12" height="30" fill="#1e293b"/>
      <rect x="39" y="34" width="22" height="9" rx="2.5" fill="#fff3b0" stroke="#f59e0b" stroke-width="1.2"/>
      <text x="50" y="41" text-anchor="middle" font-size="7.5" font-weight="900" font-family="system-ui, sans-serif" fill="#0f172a">2027</text>
      <path d="M24 56 L32 42 H68 L76 56 Z" fill="#facc15" stroke="#b45309" stroke-width="1.3"/>
      <path d="M35 45 H65 L69 54 H31 Z" fill="#38bdf8" fill-opacity="0.75"/>
      <rect x="18" y="55" width="64" height="20" rx="5" fill="#facc15" stroke="#b45309" stroke-width="1.4"/>
      <rect x="18" y="63" width="64" height="4" fill="#0f172a" stroke-dasharray="5 5"/>
      <circle cx="28" cy="61" r="3.5" fill="#fffbeb"/>
      <circle cx="72" cy="61" r="3.5" fill="#fffbeb"/>
      <circle cx="50" cy="65" r="7" fill="#36a9ff"/>
      <circle cx="50" cy="65" r="4.6" fill="#ff3b4f"/>
      <circle cx="50" cy="65" r="2.3" fill="#ffd23f"/>
      <rect x="23" y="74" width="11" height="7" rx="2" fill="#0f172a"/>
      <rect x="66" y="74" width="11" height="7" rx="2" fill="#0f172a"/>
    </svg>`
  }
};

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
      <defs>
        <radialGradient id="b0-fox-bg" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stop-color="#14532d" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#052e16" stop-opacity="0.96"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-fox-bg)"/>
      <path d="M26 78 C10 71 8 52 17 41 C23 45 27 54 30 68 Z" fill="#ea580c"/>
      <path d="M17 41 C22 44 25 48 26 53 C20 54 15 51 13 47 Z" fill="#fef3c7"/>
      <ellipse cx="46" cy="78" rx="16" ry="12" fill="#15803d"/>
      <ellipse cx="46" cy="77" rx="8" ry="8" fill="#fef3c7"/>
      <polygon points="27,42 21,16 42,30" fill="#ea580c"/>
      <polygon points="21,16 29,22 25,27" fill="#1e293b"/>
      <polygon points="29,38 26,24 39,31" fill="#fef3c7"/>
      <polygon points="65,42 71,16 50,30" fill="#ea580c"/>
      <polygon points="71,16 63,22 67,27" fill="#1e293b"/>
      <polygon points="63,38 66,24 53,31" fill="#fef3c7"/>
      <path d="M46 28 C58 28 66 36 69 47 L73 51 L63 55 C58 62 52 67 46 67 C40 67 34 62 29 55 L19 51 L23 47 C26 36 34 28 46 28 Z" fill="#f97316"/>
      <path d="M22 50 L31 49 L41 56 L46 67 C40 67 34 62 29 55 L19 51 Z" fill="#fef3c7"/>
      <path d="M70 50 L61 49 L51 56 L46 67 C52 67 58 62 63 55 L73 51 Z" fill="#fef3c7"/>
      <ellipse cx="46" cy="60" rx="6" ry="5" fill="#fef3c7"/>
      <path d="M23 36 C36 22 56 22 69 34 L61 21 C47 13 33 17 23 36 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.3"/>
      <path d="M58 25 C69 12 77 12 80 16 C72 23 65 27 60 29 Z" fill="#ef4444"/>
      <path d="M33 46 Q37 44 41 47" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="55" cy="46.5" rx="3.4" ry="2.8" fill="#0f172a"/>
      <circle cx="56" cy="45.5" r="1.2" fill="#ffffff"/>
      <polygon points="46,61 42.5,57 49.5,57" fill="#0f172a"/>
      <path d="M42.5 63 Q46 65.5 49.5 63" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M74 18 C84 30, 84 70, 74 82" fill="none" stroke="#facc15" stroke-width="3.8" stroke-linecap="round"/>
      <polyline points="74,18 56,70 74,82" fill="none" stroke="#e2e8f0" stroke-width="1.3"/>
      <line x1="54" y1="70" x2="91" y2="70" stroke="#facc15" stroke-width="2.6"/>
      <polygon points="96,70 87,65.5 89,70 87,74.5" fill="#22c55e"/>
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
      <defs>
        <radialGradient id="b0-owl-bg" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#312e81" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.98"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-owl-bg)"/>
      <circle cx="20" cy="24" r="1.2" fill="#fde047"/>
      <path d="M25 60 C18 68 20 82 32 88 L38 72 Z" fill="#312e81"/>
      <path d="M67 60 C74 68 72 82 60 88 L54 72 Z" fill="#312e81"/>
      <ellipse cx="46" cy="74" rx="17" ry="15" fill="#4338ca"/>
      <ellipse cx="46" cy="76" rx="11" ry="11" fill="#e0e7ff"/>
      <path d="M39 72 Q42 75 45 72 M47 72 Q50 75 53 72 M42 78 Q46 81 50 78" fill="none" stroke="#6366f1" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M32 34 C22 28 19 20 21 15 C28 19 36 24 41 31 Z" fill="#312e81"/>
      <path d="M60 34 C70 28 73 20 71 15 C64 19 56 24 51 31 Z" fill="#312e81"/>
      <ellipse cx="46" cy="45" rx="20" ry="18" fill="#4f46e5"/>
      <path d="M46 37 C39 30 28 34 28 45 C28 54 38 59 46 57 C54 59 64 54 64 45 C64 34 53 30 46 37 Z" fill="#e0e7ff"/>
      <circle cx="38" cy="45" r="6.2" fill="#fef08a" stroke="#4338ca" stroke-width="1.1"/>
      <circle cx="38" cy="45" r="3.4" fill="#0f172a"/>
      <circle cx="39.2" cy="43.8" r="1.2" fill="#ffffff"/>
      <circle cx="54" cy="45" r="6.5" fill="#fef08a" stroke="#facc15" stroke-width="2.2"/>
      <circle cx="54" cy="45" r="3.4" fill="#0f172a"/>
      <circle cx="55.2" cy="43.8" r="1.2" fill="#ffffff"/>
      <path d="M60.5 47 Q64 56 61 65" fill="none" stroke="#facc15" stroke-width="1.1" stroke-dasharray="2 1.5"/>
      <path d="M42.5 49 Q46 47.5 49.5 49 L46 56.5 Z" fill="#f59e0b" stroke="#b45309" stroke-width="0.8"/>
      <path d="M74 18 C84 30, 84 70, 74 82" fill="none" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round"/>
      <polyline points="74,18 56,67 74,82" fill="none" stroke="#e0f2fe" stroke-width="1.3"/>
      <line x1="54" y1="67" x2="91" y2="67" stroke="#e0f2fe" stroke-width="2.6"/>
      <polygon points="96,67 87,62.5 89,67 87,71.5" fill="#fde047"/>
    </svg>`
  },
  bandit_raccoon: {
    id: 'bandit_raccoon',
    shortLabel: 'Bandit Raccoon',
    species: 'Bale 0 Initiate',
    emoji: '🦝',
    title: 'Bandit Raccoon Rookie',
    traits: 'First Bale 0 shot • Maple recurve bow',
    borderClass: 'border-emerald-400',
    bgClass: 'bg-emerald-500/15',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    textClass: 'text-emerald-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-rac-bg" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stop-color="#065f46" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#064e3b" stop-opacity="0.96"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-rac-bg)"/>
      <path d="M28 79 C12 73 8 55 16 42 C21 38 27 42 26 50 C25 58 27 65 34 71 Z" fill="#94a3b8" stroke="#475569" stroke-width="0.9"/>
      <path d="M13 51 L25 53 M12 60 L25 61 M15 69 L28 69" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="46" cy="78" rx="16" ry="12" fill="#64748b"/>
      <ellipse cx="46" cy="79" rx="9" ry="8.5" fill="#e2e8f0"/>
      <circle cx="29" cy="30" r="8" fill="#f8fafc"/>
      <circle cx="29.5" cy="30.5" r="5.8" fill="#334155"/>
      <circle cx="63" cy="30" r="8" fill="#f8fafc"/>
      <circle cx="62.5" cy="30.5" r="5.8" fill="#334155"/>
      <path d="M46 27 C57 27 66 34 70 46 C72 51 69 55 62 58 L52 65 Q46 68 40 65 L30 58 C23 55 20 51 22 46 C26 34 35 27 46 27 Z" fill="#94a3b8"/>
      <path d="M23 48 C26 42 36 37 46 42 C56 37 66 42 69 48 C68 55 60 59 52 64 Q46 67 40 64 C32 59 24 55 23 48 Z" fill="#f8fafc"/>
      <path d="M24 47 C29 41 39 41 44 47 C43 53 36 56 27 53 Z" fill="#1e293b"/>
      <path d="M68 47 C63 41 53 41 48 47 C49 53 56 56 65 53 Z" fill="#1e293b"/>
      <path d="M46 28 L49 46 L43 46 Z" fill="#334155"/>
      <circle cx="36" cy="48" r="3.4" fill="#ffffff"/>
      <circle cx="36.8" cy="48" r="2" fill="#0f172a"/>
      <circle cx="37.4" cy="47.2" r="0.8" fill="#ffffff"/>
      <circle cx="56" cy="48" r="3.4" fill="#ffffff"/>
      <circle cx="55.2" cy="48" r="2" fill="#0f172a"/>
      <circle cx="55.8" cy="47.2" r="0.8" fill="#ffffff"/>
      <ellipse cx="46" cy="58" rx="4.2" ry="3" fill="#0f172a"/>
      <path d="M42.5 62.5 Q46 65 49.5 62.5" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M74 20 C84 32, 84 68, 74 80" fill="none" stroke="#d97706" stroke-width="3.8" stroke-linecap="round"/>
      <polyline points="74,20 56,69 74,80" fill="none" stroke="#e2e8f0" stroke-width="1.3"/>
      <line x1="54" y1="69" x2="90" y2="69" stroke="#fde047" stroke-width="2.5"/>
      <polygon points="95,69 87,64.5 89,69 87,73.5" fill="#34d399"/>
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
      <defs>
        <radialGradient id="b0-lion-bg" cx="46%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#92400e" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#1c1108" stop-opacity="0.98"/>
        </radialGradient>
        <radialGradient id="b0-lion-mane" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stop-color="#fbbf24"/>
          <stop offset="62%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </radialGradient>
        <linearGradient id="b0-lion-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-lion-bg)"/>
      <polyline points="75,18 46,72 75,89" fill="none" stroke="#fef9c3" stroke-width="1.4" stroke-opacity="0.9"/>
      <g transform="translate(42, 49) scale(0.83) translate(-50, -50)">
        <path d="M50 15 C55 21 61 17 67 21 C68 27 75 26 79 33 C76 39 84 44 84 52 C79 57 82 65 76 72 C70 73 68 81 60 83 C56 80 54 88 50 88 C46 88 44 80 40 83 C32 81 30 73 24 72 C18 65 21 57 16 52 C16 44 24 39 21 33 C25 26 32 27 33 21 C39 17 45 21 50 15 Z" fill="url(#b0-lion-mane)" stroke="#fde047" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M50 23 C58 23 68 29 73 39 C76 49 74 62 66 71 C59 77 54 81 50 81 C46 81 41 77 34 71 C26 62 24 49 27 39 C32 29 42 23 50 23 Z" fill="#f59e0b"/>
        <circle cx="31" cy="33" r="6.5" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>
        <circle cx="31.5" cy="33.5" r="3.2" fill="#7c2d12"/>
        <circle cx="69" cy="33" r="6.5" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>
        <circle cx="68.5" cy="33.5" r="3.2" fill="#7c2d12"/>
        <polygon points="36,27 38,13 45,20 50,11 55,20 62,13 64,27" fill="#fde047" stroke="#a16207" stroke-width="1" stroke-linejoin="round"/>
        <rect x="36" y="25" width="28" height="4" rx="1.5" fill="#f59e0b" stroke="#a16207" stroke-width="0.8"/>
        <circle cx="50" cy="27" r="1.8" fill="#ef4444"/>
        <path d="M33 41 C34 33 66 33 67 41 C69 49 67 57 62 63 C59 68 56 73 50 73 C44 73 41 68 38 63 C33 57 31 49 33 41 Z" fill="#fbbf24" stroke="#b45309" stroke-width="0.8"/>
        <path d="M40 38 Q50 35 60 38" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M35 45 L45 47.5 L42.5 51 L36 49.5 Z" fill="#1c1917"/>
        <circle cx="40.5" cy="48.2" r="1.6" fill="#fef08a"/>
        <path d="M65 45 L55 47.5 L57.5 51 L64 49.5 Z" fill="#1c1917"/>
        <circle cx="59.5" cy="48.2" r="1.6" fill="#fef08a"/>
        <ellipse cx="44" cy="63" rx="6.5" ry="5" fill="#fef3c7"/>
        <ellipse cx="56" cy="63" rx="6.5" ry="5" fill="#fef3c7"/>
        <ellipse cx="50" cy="69" rx="5.5" ry="3.8" fill="#fef3c7"/>
        <path d="M44 55 Q50 53.5 56 55 L52.5 60.5 Q50 62 47.5 60.5 Z" fill="#7c2d12"/>
        <path d="M50 61 L50 65.5 M43 66 Q46.5 68.5 50 65.5 Q53.5 68.5 57 66" fill="none" stroke="#7c2d12" stroke-width="1.5" stroke-linecap="round"/>
      </g>
      <path d="M73 16 C83 24 85 38 83 53 C85 69 83 82 73 90" fill="none" stroke="url(#b0-lion-bow)" stroke-width="4" stroke-linecap="round"/>
      <line x1="44" y1="72" x2="90" y2="72" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="97,72 86,66.5 89,72 86,77.5" fill="#f97316" stroke="#fde047" stroke-width="0.6"/>
      <path d="M47 72 L41 67.5 M47 72 L41 76.5" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  gilded_griffin: {
    id: 'gilded_griffin',
    shortLabel: 'Gilded Griffin',
    species: 'Mythic · Lv 5',
    emoji: '🦅',
    title: 'Gilded Griffin Archer',
    traits: 'Golden wings • Hooked beak • Lv 5 Mythic',
    borderClass: 'border-yellow-400',
    bgClass: 'bg-yellow-500/20',
    badgeClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/45',
    textClass: 'text-yellow-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-grif-bg" cx="46%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#1e3a8a" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.98"/>
        </radialGradient>
        <linearGradient id="b0-grif-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-grif-bg)"/>
      <polyline points="75,18 47,68 75,89" fill="none" stroke="#e0f2fe" stroke-width="1.4" stroke-opacity="0.9"/>
      <g transform="translate(41, 49) scale(0.83) translate(-50, -50)">
        <path d="M42 70 C21 64 10 47 7 24 C17 32 25 39 34 46 C23 36 16 27 15 19 C25 26 35 37 43 51 Z" fill="url(#b0-grif-gold)" stroke="#fef08a" stroke-width="0.7" stroke-linejoin="round"/>
        <path d="M40 67 C26 61 17 51 14 39 C23 44 31 50 39 56 Z" fill="#fef9c3" opacity="0.85"/>
        <path d="M57 70 C75 64 86 49 90 27 C81 35 73 41 65 47 C74 37 79 28 80 21 C71 29 64 38 56 51 Z" fill="url(#b0-grif-gold)" stroke="#fef08a" stroke-width="0.7" stroke-linejoin="round" opacity="0.9"/>
        <path d="M32 88 C33 71 40 62 50 62 C60 62 67 71 68 88 Z" fill="url(#b0-grif-gold)"/>
        <path d="M38 68 L50 78 L62 68 L59 86 L41 86 Z" fill="#92400e" stroke="#fde047" stroke-width="1.2"/>
        <polygon points="50,72 54,78 50,84 46,78" fill="#38bdf8" stroke="#fef08a" stroke-width="0.9"/>
        <path d="M37 64 L41 54 L59 54 L63 64 L57 68 L50 64 L43 68 Z" fill="#fefce8" stroke="#eab308" stroke-width="0.8"/>
        <path d="M42 30 C32 23 26 18 25 14 C33 17 41 21 48 26 Z" fill="#fef9c3" stroke="#eab308" stroke-width="0.8"/>
        <path d="M46 27 C40 19 37 14 37 11 C43 15 49 20 53 26 Z" fill="#fde047"/>
        <path d="M36 42 C36 29 48 23 60 27 C66 29 70 34 71 41 C69 49 63 55 54 57 C44 58 36 52 36 42 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8"/>
        <path d="M37 37 C30 35 27 38 26 42 C32 41 36 41 40 42 Z" fill="#facc15"/>
        <path d="M64 35 C74 34 83 39 84 49 C78 44 74 44 65 45 Z" fill="url(#b0-grif-gold)" stroke="#92400e" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M65 44 L76 45 L71 50 L63 48 Z" fill="#d97706" stroke="#92400e" stroke-width="0.7"/>
        <ellipse cx="71" cy="39" rx="1.6" ry="1" fill="#78350f"/>
        <path d="M51 34 L64 36.5 L60 41 L51 39 Z" fill="#0f172a"/>
        <circle cx="57.5" cy="38" r="2.2" fill="#38bdf8"/>
        <circle cx="58" cy="37.5" r="0.9" fill="#ffffff"/>
        <path d="M49 33 L65 36" fill="none" stroke="#eab308" stroke-width="2" stroke-linecap="round"/>
      </g>
      <path d="M73 16 C83 24 85 38 83 53 C85 69 83 82 73 90" fill="none" stroke="url(#b0-grif-gold)" stroke-width="4" stroke-linecap="round"/>
      <line x1="45" y1="68" x2="90" y2="68" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="97,68 86,62.5 89,68 86,73.5" fill="#fde047" stroke="#92400e" stroke-width="0.6"/>
      <path d="M48 68 L42 63.5 M48 68 L42 72.5" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  imperial_wolf: {
    id: 'imperial_wolf',
    shortLabel: 'Imperial Wolf',
    species: 'Mythic · Lv 5',
    emoji: '🐺',
    title: 'Imperial Gold Wolf',
    traits: 'Gilded armor • Dire wolf • Lv 5 Mythic',
    borderClass: 'border-amber-400',
    bgClass: 'bg-amber-500/20',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/45',
    textClass: 'text-amber-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-wolf-bg" cx="46%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#334155" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.98"/>
        </radialGradient>
        <linearGradient id="b0-wolf-armor" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="50%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-wolf-bg)"/>
      <polyline points="75,18 46,74 75,89" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-opacity="0.9"/>
      <g transform="translate(42, 49) scale(0.83) translate(-50, -50)">
        <path d="M22 86 C26 72 37 67 50 67 C63 67 74 72 78 86 Z" fill="#1e293b"/>
        <path d="M25 83 Q50 71 75 83 L72 88 Q50 79 28 88 Z" fill="url(#b0-wolf-armor)"/>
        <polygon points="50,73 54,79 50,85 46,79" fill="#fde047" stroke="#92400e" stroke-width="0.9"/>
        <polygon points="27,44 23,14 43,31" fill="#475569" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/>
        <polygon points="30,40 27,21 40,32" fill="#e2e8f0"/>
        <polygon points="73,44 77,14 57,31" fill="#475569" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/>
        <polygon points="70,40 73,21 60,32" fill="#e2e8f0"/>
        <path d="M50 28 C61 28 69 35 73 45 L82 52 L75 59 L79 64 L66 66 C61 73 56 77 50 77 C44 77 39 73 34 66 L21 64 L25 59 L18 52 L27 45 C31 35 39 28 50 28 Z" fill="#64748b" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/>
        <path d="M24 53 L35 51 L43 57 L43 69 C45 74 55 74 57 69 L57 57 L65 51 L76 53 L71 60 L75 64 L64 66 C59 73 55 77 50 77 C45 77 41 73 36 66 L25 64 L29 60 Z" fill="#f8fafc"/>
        <path d="M44 35 L56 35 L54 61 L46 61 Z" fill="#475569"/>
        <path d="M36 37 L50 42 L64 37" fill="none" stroke="#facc15" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="50,32 53,37 50,42 47,37" fill="#fde047" stroke="#92400e" stroke-width="0.8"/>
        <path d="M33 45 L44 48.5 L42 52 L34 49.5 Z" fill="#0f172a"/>
        <circle cx="39" cy="48.8" r="2" fill="#fde047"/>
        <circle cx="39" cy="48.8" r="0.9" fill="#0f172a"/>
        <path d="M67 45 L56 48.5 L58 52 L66 49.5 Z" fill="#0f172a"/>
        <circle cx="61" cy="48.8" r="2" fill="#fde047"/>
        <circle cx="61" cy="48.8" r="0.9" fill="#0f172a"/>
        <path d="M45 60.5 Q50 59.5 55 60.5 L52 65.5 Q50 66.8 48 65.5 Z" fill="#0f172a"/>
        <path d="M50 66 L50 69.5 M44 69.5 Q47 71.5 50 69.5 Q53 71.5 56 69.5" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-linecap="round"/>
      </g>
      <path d="M73 16 C83 24 85 38 83 53 C85 69 83 82 73 90" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      <line x1="44" y1="74" x2="90" y2="74" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="97,74 86,68.5 89,74 86,79.5" fill="#fde047" stroke="#92400e" stroke-width="0.6"/>
      <path d="M47 74 L41 69.5 M47 74 L41 78.5" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  ember_phoenix: {
    id: 'ember_phoenix',
    shortLabel: 'Ember Phoenix',
    species: 'Celestial · Lv 10',
    emoji: '🔥',
    title: 'Ember Phoenix Guardian',
    traits: 'Blazing wings • Solar bow • Lv 10 Celestial',
    borderClass: 'border-rose-400',
    bgClass: 'bg-rose-500/20',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/45',
    textClass: 'text-rose-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-phx-bg" cx="46%" cy="42%" r="54%">
          <stop offset="0%" stop-color="#991b1b" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#1c090c" stop-opacity="0.98"/>
        </radialGradient>
        <linearGradient id="b0-phx-wing" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#dc2626"/>
        </linearGradient>
        <linearGradient id="b0-phx-body" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#facc15"/>
          <stop offset="45%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>
        <linearGradient id="b0-phx-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#ef4444"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-phx-bg)"/>
      <polyline points="75,18 47,64 75,88" fill="none" stroke="#fff7ed" stroke-width="1.5" stroke-opacity="0.9"/>
      <g transform="translate(42, 49) scale(0.82) translate(-50, -50)">
        <circle cx="50" cy="28" r="17" fill="none" stroke="#fde047" stroke-width="1.6" stroke-opacity="0.65"/>
        <path d="M44 68 C22 64 10 48 7 26 C16 33 25 39 34 46 C22 36 16 27 16 19 C26 26 35 37 43 50 Z" fill="url(#b0-phx-wing)"/>
        <path d="M43 66 C28 60 18 51 15 39 C24 44 33 50 42 56 Z" fill="#fef08a" opacity="0.88"/>
        <path d="M56 68 C76 64 88 48 91 26 C82 33 73 39 65 46 C76 36 82 27 82 19 C72 26 64 37 57 50 Z" fill="url(#b0-phx-wing)"/>
        <path d="M57 66 C71 60 80 51 83 39 C75 44 67 50 58 56 Z" fill="#fef08a" opacity="0.88"/>
        <path d="M45 73 C35 83 25 87 17 83 C27 81 34 77 41 69 Z" fill="#f97316"/>
        <path d="M55 73 C65 83 75 87 83 83 C73 81 66 77 59 69 Z" fill="#f97316"/>
        <path d="M50 75 C48 85 44 91 40 94 C47 90 52 85 55 75 Z" fill="#fde047"/>
        <path d="M38 78 C37 64 41 53 42 42 C41 33 41 23 48 18 C55 15 63 19 64 27 C64 33 60 38 58 44 C57 53 62 64 61 78 Q50 84 38 78 Z" fill="url(#b0-phx-body)" stroke="#450a0a" stroke-width="1.2"/>
        <path d="M44 74 C44 64 46 54 49 46 C52 54 54 64 54 74 Q49 79 44 74 Z" fill="#fef08a"/>
        <path d="M47 19 C36 12 27 13 21 19 C30 17 38 19 45 23 Z" fill="#fde047" stroke="#b45309" stroke-width="0.6"/>
        <path d="M45 23 C35 20 28 22 23 28 C31 25 38 25 44 27 Z" fill="#fb923c"/>
        <path d="M50 17 C43 9 35 8 29 11 C37 11 43 14 48 19 Z" fill="#fef9c3"/>
        <path d="M61 23 C69 22 76 27 77 35 C71 31 67 31 60 31 Z" fill="#fde047" stroke="#92400e" stroke-width="1" stroke-linejoin="round"/>
        <path d="M61 30 L69 32.5 L61 34 Z" fill="#f59e0b" stroke="#92400e" stroke-width="0.6"/>
        <path d="M51 23.5 L59 25 L56 28.5 L51 26.5 Z" fill="#0f172a"/>
        <circle cx="55.2" cy="26" r="1.7" fill="#fef08a"/>
        <circle cx="55.6" cy="25.6" r="0.6" fill="#ffffff"/>
      </g>
      <path d="M73 16 C83 23 86 37 83 53 C86 69 83 82 73 89" fill="none" stroke="url(#b0-phx-bow)" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M73 16 C83 23 86 37 83 53 C86 69 83 82 73 89" fill="none" stroke="#fef9c3" stroke-width="1.1" stroke-opacity="0.7" stroke-linecap="round"/>
      <line x1="45" y1="64" x2="90" y2="64" stroke="#fef08a" stroke-width="2.7" stroke-linecap="round"/>
      <polygon points="97,64 86,58.5 89,64 86,69.5" fill="#ef4444" stroke="#fde047" stroke-width="0.7"/>
      <path d="M48 64 L42 59.5 M48 64 L42 68.5 M52 64 L47 60.5 M52 64 L47 67.5" stroke="#f97316" stroke-width="2" stroke-linecap="round"/>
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
      <defs>
        <radialGradient id="b0-stag-bg" cx="46%" cy="40%" r="55%">
          <stop offset="0%" stop-color="#312e81" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.98"/>
        </radialGradient>
        <linearGradient id="b0-stag-antler" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="60%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
        <linearGradient id="b0-stag-coat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#a5b4fc"/>
          <stop offset="55%" stop-color="#6366f1"/>
          <stop offset="100%" stop-color="#3730a3"/>
        </linearGradient>
        <linearGradient id="b0-stag-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="50%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-stag-bg)"/>
      <circle cx="18" cy="64" r="1.2" fill="#e0f2fe"/>
      <polyline points="75,18 46,71 75,89" fill="none" stroke="#e0f2fe" stroke-width="1.5" stroke-opacity="0.9"/>
      <g transform="translate(42, 49) scale(0.83) translate(-50, -50)">
        <path d="M52 13 A9 9 0 1 0 52 30 A7 7 0 1 1 52 13 Z" fill="#fde047"/>
        <path d="M42 43 C33 36 21 30 15 17 M33 37 C27 32 24 25 25 16 M26 32 C19 31 14 28 11 24 M37 39 C35 30 35 24 37 19" fill="none" stroke="url(#b0-stag-antler)" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M58 43 C67 36 79 30 85 17 M67 37 C73 32 76 25 75 16 M74 32 C81 31 86 28 89 24 M63 39 C65 30 65 24 63 19" fill="none" stroke="url(#b0-stag-antler)" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M35 88 C36 74 39 64 42 58 L58 58 C61 64 64 74 65 88 Z" fill="url(#b0-stag-coat)"/>
        <path d="M42 87 C44 76 46 68 50 66 C54 68 56 76 58 87 Z" fill="#e0f2fe" opacity="0.9"/>
        <path d="M38 46 C27 42 20 43 17 48 C22 53 31 54 38 51 Z" fill="#6366f1"/>
        <path d="M36 47 C29 45 24 46 21 48 C25 51 31 51 36 50 Z" fill="#e0f2fe"/>
        <path d="M62 46 C73 42 80 43 83 48 C78 53 69 54 62 51 Z" fill="#6366f1"/>
        <path d="M64 47 C71 45 76 46 79 48 C75 51 69 51 64 50 Z" fill="#e0f2fe"/>
        <path d="M38 45 C40 38 60 38 62 45 C64 52 60 60 56 68 C54 73 46 73 44 68 C40 60 36 52 38 45 Z" fill="#818cf8" stroke="#c7d2fe" stroke-width="0.7"/>
        <path d="M46 42 L54 42 L53 66 Q50 70 47 66 Z" fill="#e0e7ff" opacity="0.65"/>
        <ellipse cx="50" cy="68" rx="6" ry="4.5" fill="#f8fafc"/>
        <polygon points="50,42 52,45.5 50,49 48,45.5" fill="#fde047"/>
        <ellipse cx="42" cy="52" rx="3" ry="2.2" transform="rotate(14 42 52)" fill="#0f172a"/>
        <circle cx="42.5" cy="51.6" r="1.2" fill="#fde047"/>
        <ellipse cx="58" cy="52" rx="3" ry="2.2" transform="rotate(-14 58 52)" fill="#0f172a"/>
        <circle cx="57.5" cy="51.6" r="1.2" fill="#fde047"/>
        <path d="M46.5 64.5 Q50 63.5 53.5 64.5 L51.5 68.5 Q50 69.5 48.5 68.5 Z" fill="#0f172a"/>
        <path d="M50 68.5 L50 70.5 M47.5 70.5 Q50 72 52.5 70.5" fill="none" stroke="#312e81" stroke-width="1" stroke-linecap="round"/>
      </g>
      <path d="M73 16 C83 23 86 38 83 54 C86 70 83 82 73 90" fill="none" stroke="url(#b0-stag-bow)" stroke-width="4" stroke-linecap="round"/>
      <path d="M73 16 C83 23 86 38 83 54 C86 70 83 82 73 90" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity="0.6" stroke-linecap="round"/>
      <line x1="44" y1="71" x2="90" y2="71" stroke="#e0f2fe" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="97,71 86,65.5 89,71 86,76.5" fill="#fde047" stroke="#b45309" stroke-width="0.6"/>
      <path d="M47 71 L41 66.5 M47 71 L41 75.5 M51 71 L46 67.5 M51 71 L46 74.5" stroke="#a855f7" stroke-width="2" stroke-linecap="round"/>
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
      <defs>
        <radialGradient id="b0-peg-bg" cx="46%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#6d28d9" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.98"/>
        </radialGradient>
        <linearGradient id="b0-peg-mane" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
        <linearGradient id="b0-peg-wing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="65%" stop-color="#e0f2fe"/>
          <stop offset="100%" stop-color="#c4b5fd"/>
        </linearGradient>
        <linearGradient id="b0-peg-body" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="70%" stop-color="#f1f5f9"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="b0-peg-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#f472b6"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-peg-bg)"/>
      <circle cx="22" cy="18" r="1.3" fill="#e0f2fe"/>
      <path d="M68 18 L69.2 20.5 L71.8 21.8 L69.2 23 L68 25.5 L66.8 23 L64.2 21.8 L66.8 20.5 Z" fill="#fef08a"/>
      <polyline points="75,20 50,67 75,88" fill="none" stroke="#fef08a" stroke-width="1.5" stroke-opacity="0.9"/>
      <g transform="translate(41, 49) scale(0.83) translate(-50, -50)">
        <path d="M44 58 C34 40 31 24 38 14 C42 22 45 30 48 39 C47 26 51 19 56 16 C55 27 54 39 54 54 Z" fill="#c4b5fd" opacity="0.88"/>
        <path d="M48 73 C30 68 15 53 9 28 C16 32 23 37 31 43 C20 35 13 26 11 16 C21 21 31 30 41 42 C31 29 24 20 23 13 C33 19 42 32 50 50 Z" fill="url(#b0-peg-wing)" stroke="#a78bfa" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M46 70 C33 66 22 56 17 42 C25 47 33 52 42 57 C30 52 23 44 19 35 C28 40 37 48 46 56 Z" fill="#ffffff" stroke="#c4b5fd" stroke-width="0.7"/>
        <path d="M44 69 C35 66 28 60 25 51 C32 55 38 59 44 63 Z" fill="#e0f2fe"/>
        <path d="M51 25 C37 29 29 44 27 61 C33 56 38 49 43 43 C35 54 33 66 35 78 C42 71 47 62 51 50 Z" fill="url(#b0-peg-mane)"/>
        <path d="M54 24 C42 30 35 42 34 55 C40 49 45 42 51 35 Z" fill="#f472b6" opacity="0.85"/>
        <path d="M48 39 C39 47 35 59 37 72 C43 65 48 56 51 47 Z" fill="#38bdf8" opacity="0.82"/>
        <path d="M35 87 C38 68 44 47 52 31 C57 25 64 24 69 29 C65 38 62 47 64 55 C69 64 70 76 64 87 Z" fill="url(#b0-peg-body)"/>
        <path d="M60 51 C64 60 65 72 60 86 L65 86 C70 76 70 65 65 55 Z" fill="#cbd5e1" opacity="0.65"/>
        <polygon points="57,26 57,14 63,24" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.6"/>
        <path d="M51 32 C53 24 61 22 68 26 C73 30 79 38 87 46 C91 50 90 56 85 58 C80 59 75 58 72 54 C69 54 66 53 64 51 C61 54 56 54 53 50 C49 45 49 38 51 32 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.9"/>
        <polygon points="52,28 49,14 59,25" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
        <polygon points="53,26 51,18 57,24.5" fill="#f9a8d4"/>
        <path d="M58 23 C66 22 72 25 75 30 C70 28 65 28 60 30 Z" fill="url(#b0-peg-mane)"/>
        <path d="M78 46 C82 45 87 47 89 50 C90 53 88 57 84 58 C80 58 77 56 75 53 C75 50 76 47 78 46 Z" fill="#fce7f3" opacity="0.72"/>
        <path d="M84 50 C85.8 49.5 87 50.8 86 52 C84.8 52.4 83.5 51.3 84 50 Z" fill="#64748b"/>
        <path d="M80 56 Q84 55.8 87.5 54" fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-linecap="round"/>
        <path d="M54 46 C57 52 63 52 66 47" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M63 35.5 Q67.5 33 71.5 36.2 Q67.5 39.2 63 35.5 Z" fill="#0f172a"/>
        <circle cx="67.8" cy="35.8" r="1.5" fill="#38bdf8"/>
        <circle cx="67.2" cy="35.1" r="0.7" fill="#ffffff"/>
        <path d="M60 30.5 Q66.5 30.5 72.5 33.5" fill="none" stroke="#fde047" stroke-width="1.1" stroke-linecap="round"/>
        <polygon points="68.5,29.5 70.5,32 68.5,34.5 66.5,32" fill="#fde047"/>
      </g>
      <path d="M73 18 C82 24 85 38 82 54 C85 70 82 82 73 89" fill="none" stroke="url(#b0-peg-bow)" stroke-width="4" stroke-linecap="round"/>
      <path d="M73 18 C82 24 85 38 82 54 C85 70 82 82 73 89" fill="none" stroke="#ffffff" stroke-width="1.1" stroke-opacity="0.65" stroke-linecap="round"/>
      <line x1="48" y1="67" x2="91" y2="67" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="97,67 86,61.5 89,67 86,72.5" fill="#38bdf8" stroke="#ffffff" stroke-width="0.6"/>
      <path d="M51 67 L45 62.5 M51 67 L45 71.5 M55 67 L50 63.5 M55 67 L50 70.5" stroke="#f472b6" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  astral_kitsune: {
    id: 'astral_kitsune',
    shortLabel: 'Astral Kitsune',
    species: 'Apex · Lv 15',
    emoji: '✨',
    title: 'Astral Kitsune Grandmaster',
    traits: '9-tail cosmic fox • Floating crown • Lv 15 Apex',
    borderClass: 'border-fuchsia-400',
    bgClass: 'bg-purple-500/25',
    badgeClass: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/50',
    textClass: 'text-fuchsia-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-kit-bg" cx="46%" cy="48%" r="54%">
          <stop offset="0%" stop-color="#6b21a8" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.98"/>
        </radialGradient>
        <linearGradient id="b0-kit-tail-g" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="72%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#facc15"/>
        </linearGradient>
        <linearGradient id="b0-kit-tail-p" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#fce7f3"/><stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
        <linearGradient id="b0-kit-tail-c" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#38bdf8"/>
        </linearGradient>
        <linearGradient id="b0-kit-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="35%" stop-color="#fde047"/>
          <stop offset="70%" stop-color="#f472b6"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-kit-bg)"/>
      <polyline points="76,16 47,70 76,90" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.92"/>
      <g transform="translate(42, 49) scale(0.83) translate(-50, -50)">
        <path d="M44 76 C22 82 10 74 8 62 C18 62 29 66 42 71 Z" fill="url(#b0-kit-tail-p)"/>
        <path d="M44 72 C18 68 8 54 11 40 C21 46 31 55 43 66 Z" fill="url(#b0-kit-tail-g)"/>
        <path d="M45 68 C22 54 14 38 20 24 C29 34 37 47 45 62 Z" fill="url(#b0-kit-tail-c)"/>
        <path d="M47 64 C30 44 26 28 33 16 C39 28 43 44 48 60 Z" fill="url(#b0-kit-tail-g)" opacity="0.85"/>
        <path d="M56 76 C78 82 90 74 92 62 C82 62 71 66 58 71 Z" fill="url(#b0-kit-tail-c)"/>
        <path d="M56 72 C82 68 92 54 89 40 C79 46 69 55 57 66 Z" fill="url(#b0-kit-tail-g)"/>
        <path d="M55 68 C78 54 86 38 80 24 C71 34 63 47 55 62 Z" fill="url(#b0-kit-tail-p)"/>
        <path d="M53 64 C70 44 74 28 67 16 C61 28 57 44 52 60 Z" fill="url(#b0-kit-tail-g)" opacity="0.85"/>
        <path d="M50 58 C44 36 45 20 50 10 C55 20 56 36 50 58 Z" fill="url(#b0-kit-tail-g)" opacity="0.7"/>
        <polygon points="41,24 43,15 50,20 57,15 59,24" fill="#fde047" stroke="#f59e0b" stroke-width="0.9" stroke-linejoin="round"/>
        <circle cx="50" cy="21" r="1.4" fill="#ec4899"/>
        <path d="M36 86 C38 72 43 66 50 66 C57 66 62 72 64 86 Z" fill="#f8fafc"/>
        <path d="M44 73 L50 83 L56 73" fill="none" stroke="#facc15" stroke-width="1.6"/>
        <circle cx="50" cy="79" r="3" fill="#f43f5e" stroke="#fde047" stroke-width="1.2"/>
        <path d="M36 44 C26 36 22 24 25 16 C34 21 41 30 45 39 Z" fill="#ffffff" stroke="#7e22ce" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M35 41 C29 34 27 26 28 21 C34 25 38 31 42 38 Z" fill="#f43f5e"/>
        <path d="M64 44 C74 36 78 24 75 16 C66 21 59 30 55 39 Z" fill="#ffffff" stroke="#7e22ce" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M65 41 C71 34 73 26 72 21 C66 25 62 31 58 38 Z" fill="#f43f5e"/>
        <path d="M50 34 C60 34 68 41 72 50 L75 54 L66 56 C61 63 55 69 50 70 C45 69 39 63 34 56 L25 54 L28 50 C32 41 40 34 50 34 Z" fill="#ffffff" stroke="#7e22ce" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M50 38 L53 43 L50 47 L47 43 Z" fill="#f43f5e"/>
        <path d="M32 52 Q36 54 40 53 M68 52 Q64 54 60 53" fill="none" stroke="#f43f5e" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M35 48 Q40 46 45 50 Q40 52 35 48 Z" fill="#0f172a"/>
        <path d="M33 47 Q38 45 45 49.5" fill="none" stroke="#f43f5e" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="40.5" cy="49" r="1.5" fill="#38bdf8"/>
        <path d="M65 48 Q60 46 55 50 Q60 52 65 48 Z" fill="#0f172a"/>
        <path d="M67 47 Q62 45 55 49.5" fill="none" stroke="#f43f5e" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="59.5" cy="49" r="1.5" fill="#facc15"/>
        <polygon points="50,65 47,61.5 53,61.5" fill="#0f172a"/>
        <path d="M47 67 Q50 68.5 53 67" fill="none" stroke="#64748b" stroke-width="1.1" stroke-linecap="round"/>
      </g>
      <path d="M74 14 C85 22 88 37 84 53 C88 69 85 83 74 91" fill="none" stroke="url(#b0-kit-bow)" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M74 14 C85 22 88 37 84 53 C88 69 85 83 74 91" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-opacity="0.7" stroke-linecap="round"/>
      <polygon points="84,50 86.5,53 84,56 81.5,53" fill="#ffffff"/>
      <line x1="45" y1="70" x2="91" y2="70" stroke="#ffffff" stroke-width="2.7" stroke-linecap="round"/>
      <polygon points="98,70 86.5,64 89.5,70 86.5,76" fill="#fde047" stroke="#f472b6" stroke-width="0.7"/>
      <path d="M48 70 L42 65.5 M48 70 L42 74.5 M52 70 L47 66.5 M52 70 L47 73.5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  cosmic_white_tiger: {
    id: 'cosmic_white_tiger',
    shortLabel: 'Cosmic Tiger',
    species: 'Apex · Lv 15',
    emoji: '🐯',
    title: 'Cosmic White Tiger Grandmaster',
    traits: 'Celestial Byakko • Crown halo • Lv 15 Apex',
    borderClass: 'border-cyan-400',
    bgClass: 'bg-sky-500/25',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50',
    textClass: 'text-cyan-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-tig-bg" cx="46%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#0369a1" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#090d1f" stop-opacity="0.98"/>
        </radialGradient>
        <linearGradient id="b0-tig-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="45%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-tig-bg)"/>
      <path d="M16 24 L17.3 26.8 L20 28 L17.3 29.2 L16 32 L14.7 29.2 L12 28 L14.7 26.8 Z" fill="#38bdf8"/>
      <polyline points="76,16 46,74 76,90" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.92"/>
      <g transform="translate(42, 48) scale(0.82) translate(-50, -50)">
        <polygon points="39,23 41,13 50,19 59,13 61,23" fill="#fde047" stroke="#38bdf8" stroke-width="1" stroke-linejoin="round"/>
        <path d="M26 86 C30 74 39 70 50 70 C61 70 70 74 74 86 Z" fill="#e2e8f0"/>
        <path d="M30 82 Q50 76 70 82" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <circle cx="27" cy="33" r="8.5" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
        <circle cx="28" cy="34" r="5" fill="#ffffff"/>
        <circle cx="73" cy="33" r="8.5" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
        <circle cx="72" cy="34" r="5" fill="#ffffff"/>
        <path d="M50 26 C64 26 73 34 76 45 L83 51 L78 57 L81 63 L71 66 C66 74 58 79 50 79 C42 79 34 74 29 66 L19 63 L22 57 L17 51 L24 45 C27 34 36 26 50 26 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.9"/>
        <path d="M29 36 C36 28 64 28 71 36 C65 32 35 32 29 36 Z" fill="#e2e8f0"/>
        <path d="M43 31 L57 31 M45 35 L55 35 M43 39 L57 39 M50 30 L50 40" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M24 43 L34 45 M21 51 L33 52 M24 59 L35 58" fill="none" stroke="#1e293b" stroke-width="2.7" stroke-linecap="round"/>
        <path d="M76 43 L66 45 M79 51 L67 52 M76 59 L65 58" fill="none" stroke="#1e293b" stroke-width="2.7" stroke-linecap="round"/>
        <path d="M26 47 L33 48.5 M74 47 L67 48.5" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M33 46 L44 49 L41 53 L34 51 Z" fill="#0f172a"/>
        <ellipse cx="38.8" cy="49.6" rx="2.4" ry="1.7" fill="#facc15"/>
        <ellipse cx="39" cy="49.6" rx="0.9" ry="1.6" fill="#0f172a"/>
        <path d="M67 46 L56 49 L59 53 L66 51 Z" fill="#0f172a"/>
        <ellipse cx="61.2" cy="49.6" rx="2.4" ry="1.7" fill="#facc15"/>
        <ellipse cx="61" cy="49.6" rx="0.9" ry="1.6" fill="#0f172a"/>
        <ellipse cx="43.5" cy="65.5" rx="6.5" ry="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
        <ellipse cx="56.5" cy="65.5" rx="6.5" ry="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
        <path d="M44.5 57.5 Q50 56 55.5 57.5 L52.5 63 Q50 64.5 47.5 63 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="0.9"/>
        <path d="M50 63.5 L50 67.5 M42 69 Q46 72 50 68 Q54 72 58 69" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="44,69.5 45.5,73.5 47,69.5" fill="#ffffff" stroke="#0f172a" stroke-width="0.6"/>
        <polygon points="53,69.5 54.5,73.5 56,69.5" fill="#ffffff" stroke="#0f172a" stroke-width="0.6"/>
      </g>
      <path d="M74 14 C85 22 88 37 84 53 C88 69 85 83 74 91" fill="none" stroke="url(#b0-tig-bow)" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M74 14 C85 22 88 37 84 53 C88 69 85 83 74 91" fill="none" stroke="#ffffff" stroke-width="1.1" stroke-opacity="0.7" stroke-linecap="round"/>
      <polygon points="84,50 86.5,53 84,56 81.5,53" fill="#fde047"/>
      <line x1="44" y1="74" x2="91" y2="74" stroke="#ffffff" stroke-width="2.7" stroke-linecap="round"/>
      <polygon points="98,74 86.5,68 89.5,74 86.5,80" fill="#38bdf8" stroke="#ffffff" stroke-width="0.7"/>
      <path d="M47 74 L41 69.5 M47 74 L41 78.5 M51 74 L46 70.5 M51 74 L46 77.5" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  prism_wyrm: {
    id: 'prism_wyrm',
    shortLabel: 'Prism Wyrm',
    species: 'Apex · Lv 15',
    emoji: '💎',
    title: 'Eternal Prism Wyrm',
    traits: 'Diamond-gold dragon • Crystal bow • Lv 15 Apex',
    borderClass: 'border-pink-400',
    bgClass: 'bg-fuchsia-500/25',
    badgeClass: 'bg-pink-500/20 text-pink-300 border-pink-500/50',
    textClass: 'text-pink-400',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-wyrm-bg" cx="46%" cy="48%" r="54%">
          <stop offset="0%" stop-color="#86198f" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#090d1f" stop-opacity="0.98"/>
        </radialGradient>
        <linearGradient id="b0-wyrm-scale" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="48%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
        <linearGradient id="b0-wyrm-horn" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#f59e0b"/>
          <stop offset="60%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
        <linearGradient id="b0-wyrm-wing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.92"/>
          <stop offset="50%" stop-color="#a855f7" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#f472b6" stop-opacity="0.92"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-wyrm-bg)"/>
      <polyline points="76,16 48,70 76,90" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.92"/>
      <g transform="translate(40, 49) scale(0.82) translate(-50, -50)">
        <path d="M40 64 L10 38 L22 36 L14 22 L32 34 L28 19 L46 44 Z" fill="url(#b0-wyrm-wing)" stroke="#e0f2fe" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M26 88 C24 72 30 58 40 46 L57 52 C51 64 53 76 62 88 Z" fill="url(#b0-wyrm-scale)" stroke="#0f172a" stroke-width="0.8"/>
        <path d="M44 58 L54 61 L51 67 L41 64 Z M46 68 L56 71 L54 78 L44 74 Z M48 79 L59 81 L58 87 L47 85 Z" fill="#fef9c3" stroke="#f59e0b" stroke-width="0.7"/>
        <path d="M51 32 C42 22 34 15 24 12 C31 20 36 27 42 36 Z" fill="url(#b0-wyrm-horn)" stroke="#b45309" stroke-width="0.8" stroke-linejoin="round"/>
        <path d="M58 30 C54 19 49 12 42 9 C46 17 48 23 51 31 Z" fill="url(#b0-wyrm-horn)" stroke="#b45309" stroke-width="0.8" stroke-linejoin="round"/>
        <polygon points="44,44 26,48 39,53" fill="#38bdf8" stroke="#ffffff" stroke-width="0.6"/>
        <polygon points="44,50 28,57 42,58" fill="#f472b6" stroke="#ffffff" stroke-width="0.6"/>
        <path d="M48 53 L78 55 L74 62 C64 64 53 62 45 57 Z" fill="url(#b0-wyrm-scale)" stroke="#0f172a" stroke-width="0.8"/>
        <path d="M52 54 L76 54 L72 59 L51 57 Z" fill="#4c0519"/>
        <polygon points="60,52 62,57 64,52" fill="#ffffff"/>
        <polygon points="69,51 71,57 73,52" fill="#ffffff"/>
        <polygon points="64,59 66,55 68,59" fill="#ffffff"/>
        <path d="M40 42 C45 31 57 29 67 34 L82 39 L87 44 L84 51 L74 52 L55 52 L43 49 Z" fill="url(#b0-wyrm-scale)" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round"/>
        <polygon points="79,39 87,31 85,42" fill="#ffffff" stroke="#38bdf8" stroke-width="0.8"/>
        <path d="M53 36 L67 39 L63 44 L53 42 Z" fill="#0f172a"/>
        <polygon points="56,38.5 64,40 61,42.5 55,41" fill="#fde047"/>
        <line x1="60" y1="38.5" x2="59.5" y2="42.5" stroke="#0f172a" stroke-width="1.3"/>
        <ellipse cx="81" cy="45.5" rx="1.6" ry="1" fill="#0f172a"/>
      </g>
      <path d="M74 14 C85 22 88 37 84 53 C88 69 85 83 74 91" fill="none" stroke="url(#b0-wyrm-scale)" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M74 14 C85 22 88 37 84 53 C88 69 85 83 74 91" fill="none" stroke="#ffffff" stroke-width="1.1" stroke-opacity="0.7" stroke-linecap="round"/>
      <polygon points="84,50 86.5,53 84,56 81.5,53" fill="#ffffff"/>
      <line x1="46" y1="70" x2="91" y2="70" stroke="#fef08a" stroke-width="2.7" stroke-linecap="round"/>
      <polygon points="98,70 86.5,64 89.5,70 86.5,76" fill="#f472b6" stroke="#ffffff" stroke-width="0.7"/>
      <path d="M49 70 L43 65.5 M49 70 L43 74.5 M53 70 L48 66.5 M53 70 L48 73.5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  abyssal_leviathan: {
    id: 'abyssal_leviathan',
    shortLabel: 'Abyssal Leviathan',
    species: 'Starlight · Lv 20',
    emoji: '🌊',
    title: 'Abyssal Leviathan Sovereign',
    traits: 'Crystal sea-serpent • Hydro-prism bow • Lv 20 Starlight',
    attribute: 'TIDAL',
    bowSpec: 'Hydro-Prism Bow',
    serial: 'B0-013/021',
    tagline: 'Bioluminescent fin crest & faceted hydro-crystal broadhead',
    borderClass: 'border-sky-300',
    bgClass: 'bg-sky-950/90',
    badgeClass: 'bale0-pill-starlight',
    textClass: 'text-sky-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-lev-bg" cx="44%" cy="44%" r="55%">
          <stop offset="0%" stop-color="#0e7490" stop-opacity="0.94"/>
          <stop offset="65%" stop-color="#082f49" stop-opacity="0.97"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="0.99"/>
        </radialGradient>
        <linearGradient id="b0-lev-scale" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="40%" stop-color="#38bdf8"/>
          <stop offset="82%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>
        <linearGradient id="b0-lev-fin" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="45%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#818cf8"/>
        </linearGradient>
        <linearGradient id="b0-lev-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="#7dd3fc"/>
          <stop offset="70%" stop-color="#818cf8"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-lev-bg)"/>
      <path d="M18 22 L19.2 25 L22 26.2 L19.2 27.4 L18 30.4 L16.8 27.4 L14 26.2 L16.8 25 Z" fill="#e0f2fe" opacity="0.9"/>
      <circle cx="24" cy="76" r="1.2" fill="#7dd3fc" opacity="0.8"/>
      <polyline points="75,15 47,69 75,90" fill="none" stroke="#e0f2fe" stroke-width="1.4" stroke-opacity="0.92"/>
      <g transform="translate(41, 50) scale(0.83) translate(-50, -50)">
        <path d="M37 64 C16 58 8 42 10 22 C19 29 27 36 36 44 C24 31 19 21 21 12 C31 20 39 30 45 43 Z" fill="url(#b0-lev-fin)" stroke="#ffffff" stroke-width="0.8" stroke-linejoin="round"/>
        <path d="M36 59 C22 54 15 44 15 32 C23 37 30 43 37 50 Z" fill="#e0f2fe" opacity="0.8"/>
        <path d="M22 86 C14 78 13 68 20 62 C25 68 29 73 36 77 Z" fill="url(#b0-lev-fin)" opacity="0.9"/>
        <path d="M23 89 C20 71 27 56 39 45 L58 51 C51 64 53 76 62 89 Z" fill="url(#b0-lev-scale)" stroke="#082f49" stroke-width="0.9"/>
        <path d="M43 58 L54 61 L51 68 L40 65 Z M45 69 L56 72 L54 79 L43 76 Z M47 80 L59 82 L58 88 L46 86 Z" fill="#f0f9ff" stroke="#38bdf8" stroke-width="0.7"/>
        <polygon points="44,44 26,45 38,52" fill="#bae6fd" stroke="#ffffff" stroke-width="0.7"/>
        <polygon points="45,50 28,56 42,58" fill="#818cf8" stroke="#e0f2fe" stroke-width="0.6"/>
        <path d="M48 52 L79 54 L74 61 C63 63 53 60 45 56 Z" fill="url(#b0-lev-scale)" stroke="#082f49" stroke-width="0.8"/>
        <path d="M52 53 L76 53.5 L72 58 L51 56 Z" fill="#082f49"/>
        <polygon points="61,51.5 63,56.5 65,51.5" fill="#ffffff"/>
        <polygon points="70,51 72,56.5 74,51.5" fill="#ffffff"/>
        <path d="M39 41 C45 29 59 27 69 33 L84 39 L89 45 L85 51 L73 51.5 L54 51 L42 48 Z" fill="url(#b0-lev-scale)" stroke="#ffffff" stroke-width="0.95" stroke-linejoin="round"/>
        <path d="M47 32 C41 20 35 13 27 10 C34 17 39 24 44 33 Z" fill="url(#b0-lev-fin)" stroke="#ffffff" stroke-width="0.8"/>
        <polygon points="62,28 66,33 62,38 58,33" fill="#ffffff" stroke="#38bdf8" stroke-width="0.9"/>
        <polygon points="79,38 87,32 85,42" fill="#e0f2fe" stroke="#38bdf8" stroke-width="0.8"/>
        <path d="M52 36 L67 39 L63 44.5 L52 42.5 Z" fill="#020617"/>
        <polygon points="55,38.8 64,40.4 61,42.8 54.5,41.2" fill="#e0f2fe"/>
        <line x1="59.8" y1="38.8" x2="59.2" y2="42.8" stroke="#0284c7" stroke-width="1.3"/>
        <ellipse cx="81" cy="45.5" rx="1.6" ry="1" fill="#082f49"/>
      </g>
      <path d="M74 13 L83 25 L86 43 L83 53 L86 63 L83 80 L74 91" fill="none" stroke="url(#b0-lev-bow)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M74 13 L83 25 L86 43 L83 53 L86 63 L83 80 L74 91" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-opacity="0.85" stroke-linejoin="round"/>
      <polygon points="83,49.5 86.5,53 83,56.5 79.5,53" fill="#ffffff" stroke="#38bdf8" stroke-width="0.8"/>
      <line x1="45" y1="69" x2="90" y2="69" stroke="#e0f2fe" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="98,69 86,63 89.5,69 86,75" fill="#7dd3fc" stroke="#ffffff" stroke-width="0.8"/>
      <path d="M48 69 L42 64.5 M48 69 L42 73.5 M53 69 L47.5 65.5 M53 69 L47.5 72.5" stroke="#818cf8" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  storm_kirin: {
    id: 'storm_kirin',
    shortLabel: 'Storm Kirin',
    species: 'Starlight · Lv 20',
    emoji: '⚡',
    title: 'Storm Kirin Tempest',
    traits: 'Lightning horn • Crackling mane • Lv 20 Starlight',
    attribute: 'TEMPEST',
    bowSpec: 'Plasma-Chrome Bow',
    serial: 'B0-014/021',
    tagline: 'Mythic Qilin with jagged storm-mane & thunderbolt arrow',
    borderClass: 'border-indigo-300',
    bgClass: 'bg-indigo-950/90',
    badgeClass: 'bale0-pill-starlight',
    textClass: 'text-sky-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-kir-bg" cx="45%" cy="44%" r="55%">
          <stop offset="0%" stop-color="#4338ca" stop-opacity="0.93"/>
          <stop offset="68%" stop-color="#1e1b4b" stop-opacity="0.97"/>
          <stop offset="100%" stop-color="#050816" stop-opacity="0.99"/>
        </radialGradient>
        <linearGradient id="b0-kir-mane" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="45%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#a78bfa"/>
        </linearGradient>
        <linearGradient id="b0-kir-body" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="65%" stop-color="#e0e7ff"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="b0-kir-horn" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="55%" stop-color="#e0f2fe"/>
          <stop offset="100%" stop-color="#fef08a"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-kir-bg)"/>
      <path d="M17 20 L21 26 L18 27 L22 33" fill="none" stroke="#bae6fd" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
      <polyline points="75,15 47,68 75,90" fill="none" stroke="#e0f2fe" stroke-width="1.4" stroke-opacity="0.92"/>
      <g transform="translate(41, 50) scale(0.83) translate(-50, -50)">
        <path d="M46 28 L20 20 L31 35 L11 38 L27 49 L10 59 L28 65 L17 80 L40 76 L50 56 Z" fill="url(#b0-kir-mane)" stroke="#ffffff" stroke-width="0.8" stroke-linejoin="round"/>
        <path d="M44 35 L25 32 L33 43 L18 49 L32 58 L24 70 L42 66 Z" fill="#ffffff" opacity="0.65"/>
        <path d="M29 88 C33 69 40 50 49 34 C56 27 65 27 70 33 C65 44 63 54 66 64 C68 73 67 81 62 88 Z" fill="url(#b0-kir-body)" stroke="#6366f1" stroke-width="0.9"/>
        <path d="M44 60 L51 64 L58 60 M42 69 L50 74 L58 69 M40 78 L49 83 L57 78" fill="none" stroke="#818cf8" stroke-width="1.4" stroke-linecap="round"/>
        <polygon points="48,30 39,14 55,26" fill="#e0e7ff" stroke="#6366f1" stroke-width="0.8"/>
        <polygon points="56,28 55,14 63,25" fill="#ffffff" stroke="#6366f1" stroke-width="0.8"/>
        <path d="M62 29 L73 16 L70 19 L82 9 L73 25 L75 23 L67 34 Z" fill="url(#b0-kir-horn)" stroke="#ffffff" stroke-width="0.8" stroke-linejoin="round"/>
        <path d="M47 35 C51 26 62 24 70 29 L85 40 C90 44 89 52 83 55 L71 56 C66 57 61 55 57 52 C51 54 46 50 45 44 C44 40 45 37 47 35 Z" fill="#ffffff" stroke="#818cf8" stroke-width="0.95" stroke-linejoin="round"/>
        <path d="M74 55 C79 62 76 68 69 70 C72 64 71 60 67 56 Z" fill="url(#b0-kir-mane)"/>
        <path d="M81 48 C88 47 93 52 91 59" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M58 36 L70 38.5 L67 43 L58 41 Z" fill="#0f172a"/>
        <circle cx="64.5" cy="39.8" r="2.1" fill="#38bdf8"/>
        <circle cx="64.8" cy="39.3" r="0.9" fill="#ffffff"/>
        <path d="M56 34.5 L71 37.5" fill="none" stroke="#818cf8" stroke-width="1.6" stroke-linecap="round"/>
        <ellipse cx="83" cy="46.5" rx="1.5" ry="1" fill="#4338ca"/>
      </g>
      <path d="M74 13 L83 25 L86 43 L83 53 L86 63 L83 80 L74 91" fill="none" stroke="url(#b0-kir-mane)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M74 13 L83 25 L86 43 L83 53 L86 63 L83 80 L74 91" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-opacity="0.85" stroke-linejoin="round"/>
      <polygon points="83,49.5 86.5,53 83,56.5 79.5,53" fill="#fef08a" stroke="#38bdf8" stroke-width="0.8"/>
      <line x1="45" y1="68" x2="90" y2="68" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="98,68 86,62 89.5,68 86,74" fill="#fef08a" stroke="#38bdf8" stroke-width="0.8"/>
      <path d="M48 68 L42 63.5 M48 68 L42 72.5 M53 68 L47.5 64.5 M53 68 L47.5 71.5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  eclipse_raven: {
    id: 'eclipse_raven',
    shortLabel: 'Eclipse Raven',
    species: 'Starlight · Lv 20',
    emoji: '🐦‍⬛',
    title: 'Eclipse Raven Sentinel',
    traits: 'Diamond pinions • Corona halo • Lv 20 Starlight',
    attribute: 'ECLIPSE',
    bowSpec: 'Corona Prism Bow',
    serial: 'B0-015/021',
    tagline: 'Starlight-armored crow silhouetted against a silver eclipse',
    borderClass: 'border-violet-300',
    bgClass: 'bg-purple-950/90',
    badgeClass: 'bale0-pill-starlight',
    textClass: 'text-sky-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-rav-bg" cx="46%" cy="42%" r="55%">
          <stop offset="0%" stop-color="#581c87" stop-opacity="0.93"/>
          <stop offset="68%" stop-color="#1e1b4b" stop-opacity="0.97"/>
          <stop offset="100%" stop-color="#05040f" stop-opacity="0.99"/>
        </radialGradient>
        <linearGradient id="b0-rav-wing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="30%" stop-color="#6366f1"/>
          <stop offset="72%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#090817"/>
        </linearGradient>
        <linearGradient id="b0-rav-beak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
        <linearGradient id="b0-rav-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="50%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#38bdf8"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-rav-bg)"/>
      <polyline points="75,15 47,68 75,90" fill="none" stroke="#f5d0fe" stroke-width="1.4" stroke-opacity="0.9"/>
      <g transform="translate(41, 50) scale(0.83) translate(-50, -50)">
        <circle cx="50" cy="30" r="18" fill="none" stroke="#e0f2fe" stroke-width="2" stroke-opacity="0.85"/>
        <circle cx="50" cy="30" r="15.5" fill="#090817" opacity="0.72"/>
        <path d="M43 68 C21 63 9 46 6 22 C16 29 25 36 34 44 C22 32 16 22 17 14 C27 22 36 34 44 49 Z" fill="url(#b0-rav-wing)" stroke="#c4b5fd" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M41 64 C26 58 17 48 14 35 C23 41 31 48 40 55 Z" fill="#c084fc" opacity="0.5"/>
        <path d="M57 68 C78 63 89 46 92 22 C82 29 73 36 65 44 C76 32 82 22 81 14 C71 22 63 34 56 49 Z" fill="url(#b0-rav-wing)" stroke="#c4b5fd" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M59 64 C73 58 81 48 84 35 C76 41 68 48 60 55 Z" fill="#38bdf8" opacity="0.45"/>
        <path d="M34 88 C35 70 40 57 50 55 C60 57 65 70 66 88 Z" fill="#1e1b4b" stroke="#818cf8" stroke-width="0.9"/>
        <path d="M37 64 L50 76 L63 64 L59 86 L41 86 Z" fill="#0f172a" stroke="#e0f2fe" stroke-width="1"/>
        <polygon points="50,67 54.5,73.5 50,80 45.5,73.5" fill="#c084fc" stroke="#ffffff" stroke-width="0.9"/>
        <path d="M45 27 C33 19 25 18 19 23 C28 23 36 26 43 31 Z" fill="#312e81" stroke="#e0f2fe" stroke-width="0.7"/>
        <path d="M47 24 C38 14 31 12 26 15 C34 17 40 21 46 27 Z" fill="#c084fc"/>
        <path d="M36 42 C36 28 48 21 60 26 C66 29 70 35 70 43 C67 51 60 56 51 57 C41 57 36 51 36 42 Z" fill="#0f172a" stroke="#c4b5fd" stroke-width="0.95"/>
        <path d="M63 33 C74 32 85 37 88 46 C79 42 73 42 63 43 Z" fill="url(#b0-rav-beak)" stroke="#ffffff" stroke-width="0.8" stroke-linejoin="round"/>
        <path d="M63 42.5 L77 44 L71 48.5 L62 46.5 Z" fill="#475569" stroke="#cbd5e1" stroke-width="0.6"/>
        <path d="M49 34 L63 36.5 L59 41 L49 39 Z" fill="#020617"/>
        <circle cx="56" cy="37.8" r="2.3" fill="#e879f9"/>
        <circle cx="56.6" cy="37.2" r="0.9" fill="#ffffff"/>
        <path d="M47 32.5 L64 35.8" fill="none" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
      </g>
      <path d="M74 13 L83 25 L86 43 L83 53 L86 63 L83 80 L74 91" fill="none" stroke="url(#b0-rav-bow)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M74 13 L83 25 L86 43 L83 53 L86 63 L83 80 L74 91" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-opacity="0.8" stroke-linejoin="round"/>
      <polygon points="83,49.5 86.5,53 83,56.5 79.5,53" fill="#ffffff" stroke="#c084fc" stroke-width="0.8"/>
      <line x1="45" y1="68" x2="90" y2="68" stroke="#e0f2fe" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="98,68 86,62 89.5,68 86,74" fill="#e879f9" stroke="#ffffff" stroke-width="0.8"/>
      <path d="M48 68 L42 63.5 M48 68 L42 72.5 M53 68 L47.5 64.5 M53 68 L47.5 71.5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  millennium_anubis: {
    id: 'millennium_anubis',
    shortLabel: 'Millennium Anubis',
    species: 'Obsidian Gold · Lv 25',
    emoji: '🏺',
    title: 'Millennium Anubis Arbiter',
    traits: 'Onyx jackal • 24K Nemes collar • Lv 25 Gold',
    attribute: 'RELIC',
    bowSpec: 'Pharaoh Filigree Bow',
    serial: 'B0-016/021',
    tagline: 'Pitch-black jackal deity etched in 24K gold & ruby filigree',
    borderClass: 'border-amber-400',
    bgClass: 'bg-zinc-950',
    badgeClass: 'bale0-pill-obsidian',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-anu-bg" cx="46%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#2c1d07" stop-opacity="0.96"/>
          <stop offset="68%" stop-color="#0c0a09" stop-opacity="0.98"/>
          <stop offset="100%" stop-color="#040406" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="b0-anu-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="48%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>
        <linearGradient id="b0-anu-onyx" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="55%" stop-color="#111113"/>
          <stop offset="100%" stop-color="#050507"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-anu-bg)"/>
      <circle cx="50" cy="50" r="39" fill="none" stroke="#f59e0b" stroke-width="0.8" stroke-opacity="0.35" stroke-dasharray="3 2.5"/>
      <polyline points="75,15 47,73 75,90" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-opacity="0.92"/>
      <g transform="translate(42, 50) scale(0.83) translate(-50, -50)">
        <path d="M18 88 C21 68 33 58 50 58 C67 58 79 68 82 88 Z" fill="url(#b0-anu-onyx)" stroke="url(#b0-anu-gold)" stroke-width="1.4"/>
        <path d="M23 79 Q50 66 77 79 L74 87 Q50 76 26 87 Z" fill="url(#b0-anu-gold)"/>
        <path d="M27 82 Q50 72 73 82" fill="none" stroke="#09090b" stroke-width="2"/>
        <polygon points="50,70 57,82 43,82" fill="#fde047" stroke="#78350f" stroke-width="1"/>
        <circle cx="50" cy="77.5" r="2" fill="#ef4444"/>
        <polygon points="29,43 24,8 43,31" fill="url(#b0-anu-onyx)" stroke="url(#b0-anu-gold)" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="32,38 28,17 40,32" fill="url(#b0-anu-gold)" opacity="0.88"/>
        <line x1="28" y1="24" x2="36" y2="26" stroke="#09090b" stroke-width="1.5"/>
        <polygon points="71,43 76,8 57,31" fill="url(#b0-anu-onyx)" stroke="url(#b0-anu-gold)" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="68,38 72,17 60,32" fill="url(#b0-anu-gold)" opacity="0.88"/>
        <line x1="72" y1="24" x2="64" y2="26" stroke="#09090b" stroke-width="1.5"/>
        <path d="M50 28 C61 28 69 36 72 47 L66 60 C61 68 56 75 50 76 C44 75 39 68 34 60 L28 47 C31 36 39 28 50 28 Z" fill="url(#b0-anu-onyx)" stroke="url(#b0-anu-gold)" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M31 40 Q50 34 69 40" fill="none" stroke="url(#b0-anu-gold)" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="50,30 54,36 50,42 46,36" fill="#fde047" stroke="#92400e" stroke-width="0.9"/>
        <circle cx="50" cy="36" r="1.6" fill="#ef4444"/>
        <path d="M31 50 L39 55 L36 62 M69 50 L61 55 L64 62" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M33 46 L45 49 L42 53 L34 50.5 Z" fill="#fef08a" stroke="#f59e0b" stroke-width="0.8"/>
        <circle cx="39.5" cy="49.5" r="1.5" fill="#dc2626"/>
        <path d="M67 46 L55 49 L58 53 L66 50.5 Z" fill="#fef08a" stroke="#f59e0b" stroke-width="0.8"/>
        <circle cx="60.5" cy="49.5" r="1.5" fill="#dc2626"/>
        <path d="M46 43 L54 43 L52.5 64 L47.5 64 Z" fill="#18181b" stroke="#f59e0b" stroke-width="0.7"/>
        <polygon points="50,70 45.5,64.5 54.5,64.5" fill="#fde047" stroke="#92400e" stroke-width="0.7"/>
      </g>
      <path d="M73 14 L81 24 L85 41 L82 53 L85 65 L81 81 L73 91" fill="none" stroke="#09090b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M73 14 L81 24 L85 41 L82 53 L85 65 L81 81 L73 91" fill="none" stroke="url(#b0-anu-gold)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="82,49.5 85.5,53 82,56.5 78.5,53" fill="#ef4444" stroke="#fef08a" stroke-width="0.9"/>
      <line x1="45" y1="73" x2="90" y2="73" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="98,73 86,67 89.5,73 86,79" fill="#fef08a" stroke="#92400e" stroke-width="0.8"/>
      <path d="M48 73 L42 68.5 M48 73 L42 77.5 M53 73 L47.5 69.5 M53 73 L47.5 76.5" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  pharaoh_cobra: {
    id: 'pharaoh_cobra',
    shortLabel: 'Pharaoh Cobra',
    species: 'Obsidian Gold · Lv 25',
    emoji: '🐍',
    title: 'Pharaoh Cobra Sovereign',
    traits: 'Gilded royal hood • Sun-disk crown • Lv 25 Gold',
    attribute: 'DYNASTY',
    bowSpec: 'Twin-Fang Gold Bow',
    serial: 'B0-017/021',
    tagline: 'Flared obsidian-gold serpent hood with blazing ruby fangs',
    borderClass: 'border-amber-400',
    bgClass: 'bg-zinc-950',
    badgeClass: 'bale0-pill-obsidian',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-cob-bg" cx="46%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#3b0c12" stop-opacity="0.95"/>
          <stop offset="68%" stop-color="#0c0a09" stop-opacity="0.98"/>
          <stop offset="100%" stop-color="#040406" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="b0-cob-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="48%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>
        <linearGradient id="b0-cob-onyx" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="60%" stop-color="#0f0f12"/>
          <stop offset="100%" stop-color="#040406"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-cob-bg)"/>
      <circle cx="50" cy="50" r="39" fill="none" stroke="#f59e0b" stroke-width="0.8" stroke-opacity="0.35" stroke-dasharray="3 2.5"/>
      <polyline points="75,15 47,73 75,90" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-opacity="0.92"/>
      <g transform="translate(42, 50) scale(0.83) translate(-50, -50)">
        <path d="M36 27 C31 19 33 11 40 9 C38 15 39 20 43 25 Z" fill="url(#b0-cob-gold)"/>
        <path d="M64 27 C69 19 67 11 60 9 C62 15 61 20 57 25 Z" fill="url(#b0-cob-gold)"/>
        <circle cx="50" cy="17" r="7.5" fill="#ef4444" stroke="#fef08a" stroke-width="1.8"/>
        <path d="M50 25 C69 24 85 35 86 51 C86 64 73 73 61 75 L61 88 L39 88 L39 75 C27 73 14 64 14 51 C15 35 31 24 50 25 Z" fill="url(#b0-cob-onyx)" stroke="url(#b0-cob-gold)" stroke-width="2" stroke-linejoin="round"/>
        <path d="M21 44 Q33 41 42 47 M19 54 Q32 52 41 56 M24 64 Q34 62 41 65" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
        <path d="M79 44 Q67 41 58 47 M81 54 Q68 52 59 56 M76 64 Q66 62 59 65" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="26" cy="49" rx="3.2" ry="4.5" fill="#dc2626" stroke="#fde047" stroke-width="0.9"/>
        <ellipse cx="74" cy="49" rx="3.2" ry="4.5" fill="#dc2626" stroke="#fde047" stroke-width="0.9"/>
        <path d="M41 63 L59 63 L58 88 L42 88 Z" fill="url(#b0-cob-gold)"/>
        <path d="M42 69 L58 69 M42 75 L58 75 M42 81 L58 81" stroke="#09090b" stroke-width="1.8"/>
        <path d="M50 27 C60 27 66 34 66 44 C66 53 58 61 50 63 C42 61 34 53 34 44 C34 34 40 27 50 27 Z" fill="url(#b0-cob-onyx)" stroke="url(#b0-cob-gold)" stroke-width="1.5"/>
        <polygon points="50,30 54,36 50,41 46,36" fill="#fde047"/>
        <path d="M36 42 L46 45 L44 49 L37 46.5 Z" fill="#fde047"/>
        <line x1="41.5" y1="43.5" x2="41" y2="48" stroke="#dc2626" stroke-width="1.5"/>
        <path d="M64 42 L54 45 L56 49 L63 46.5 Z" fill="#fde047"/>
        <line x1="58.5" y1="43.5" x2="59" y2="48" stroke="#dc2626" stroke-width="1.5"/>
        <polygon points="43,57 44.8,63 46.5,58" fill="#ffffff"/>
        <polygon points="57,57 55.2,63 53.5,58" fill="#ffffff"/>
        <path d="M50 61 L50 67 L47 71 M50 67 L53 71" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round"/>
      </g>
      <path d="M73 14 L81 24 L85 41 L82 53 L85 65 L81 81 L73 91" fill="none" stroke="#09090b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M73 14 L81 24 L85 41 L82 53 L85 65 L81 81 L73 91" fill="none" stroke="url(#b0-cob-gold)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="82,49.5 85.5,53 82,56.5 78.5,53" fill="#ef4444" stroke="#fef08a" stroke-width="0.9"/>
      <line x1="45" y1="73" x2="90" y2="73" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="98,73 86,67 89.5,73 86,79" fill="#ef4444" stroke="#fef08a" stroke-width="0.8"/>
      <path d="M48 73 L42 68.5 M48 73 L42 77.5 M53 73 L47.5 69.5 M53 73 L47.5 76.5" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  relic_genbu: {
    id: 'relic_genbu',
    shortLabel: 'Relic Genbu',
    species: 'Obsidian Gold · Lv 25',
    emoji: '🐢',
    title: 'Relic Genbu Bastion',
    traits: 'Onyx-gold shell • Coiled spirit viper • Lv 25 Gold',
    attribute: 'BASTION',
    bowSpec: 'Hex-Shield Gold Bow',
    serial: 'B0-018/021',
    tagline: 'Black-gold armored dragon-tortoise completing the Four Symbols',
    borderClass: 'border-amber-400',
    bgClass: 'bg-zinc-950',
    badgeClass: 'bale0-pill-obsidian',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-gen-bg" cx="46%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#0b2b22" stop-opacity="0.95"/>
          <stop offset="68%" stop-color="#090b0c" stop-opacity="0.98"/>
          <stop offset="100%" stop-color="#040406" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="b0-gen-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>
        <linearGradient id="b0-gen-onyx" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="60%" stop-color="#111113"/>
          <stop offset="100%" stop-color="#040406"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-gen-bg)"/>
      <circle cx="50" cy="50" r="39" fill="none" stroke="#f59e0b" stroke-width="0.8" stroke-opacity="0.35" stroke-dasharray="3 2.5"/>
      <polyline points="75,15 47,72 75,90" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-opacity="0.92"/>
      <g transform="translate(41, 50) scale(0.83) translate(-50, -50)">
        <path d="M22 60 C10 48 9 30 19 18 C25 14 33 17 31 24 C29 29 22 27 21 34 C20 42 26 48 31 53" fill="none" stroke="url(#b0-gen-gold)" stroke-width="4.8" stroke-linecap="round"/>
        <path d="M25 14 L34 18 L28 24 L21 20 Z" fill="url(#b0-gen-gold)" stroke="#09090b" stroke-width="0.7"/>
        <circle cx="29" cy="18.5" r="1.2" fill="#10b981"/>
        <path d="M14 78 C11 52 24 31 46 31 C65 31 74 47 71 78 Z" fill="url(#b0-gen-onyx)" stroke="url(#b0-gen-gold)" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="36,41 48,41 53,52 46,62 34,62 29,52" fill="#18181b" stroke="url(#b0-gen-gold)" stroke-width="1.6"/>
        <path d="M29 52 L17 53 M36 41 L29 34 M48 41 L55 34 M53 52 L67 51 M34 62 L24 72 M46 62 L55 72" stroke="#f59e0b" stroke-width="1.5" stroke-linecap="round"/>
        <polygon points="41,47 45,51.5 41,56 37,51.5" fill="#10b981" stroke="#fef08a" stroke-width="0.9"/>
        <path d="M14 78 Q44 71 71 78 L66 88 Q43 83 20 88 Z" fill="url(#b0-gen-gold)" stroke="#09090b" stroke-width="1"/>
        <path d="M51 64 C52 50 57 38 68 35 L85 40 L89 49 L82 57 L68 58 C65 65 62 72 57 78 Z" fill="url(#b0-gen-onyx)" stroke="url(#b0-gen-gold)" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M62 37 C56 28 50 23 44 21 C51 28 55 33 58 39 Z" fill="url(#b0-gen-gold)"/>
        <polygon points="56,50 45,52 54,57" fill="#f59e0b"/>
        <path d="M66 42 L78 44 L75 49 L66 47 Z" fill="#fef08a"/>
        <circle cx="72" cy="45.8" r="1.6" fill="#059669"/>
        <path d="M68 54 L84 53 L80 58 L67 58 Z" fill="url(#b0-gen-gold)"/>
      </g>
      <path d="M73 14 L81 24 L85 41 L82 53 L85 65 L81 81 L73 91" fill="none" stroke="#09090b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M73 14 L81 24 L85 41 L82 53 L85 65 L81 81 L73 91" fill="none" stroke="url(#b0-gen-gold)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="82,49.5 85.5,53 82,56.5 78.5,53" fill="#10b981" stroke="#fef08a" stroke-width="0.9"/>
      <line x1="45" y1="72" x2="90" y2="72" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="98,72 86,66 89.5,72 86,78" fill="#10b981" stroke="#fef08a" stroke-width="0.8"/>
      <path d="M48 72 L42 67.5 M48 72 L42 76.5 M53 72 L47.5 68.5 M53 72 L47.5 75.5" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  trinity_hydra: {
    id: 'trinity_hydra',
    shortLabel: 'Trinity Hydra',
    species: '♛ Crown Divine · Lv 30',
    emoji: '🐉',
    title: 'Trinity Hydra Immortal',
    traits: '3-headed cosmic dragon • Double-arc halo bow • Lv 30 Crown',
    attribute: 'DIVINE',
    bowSpec: 'Double-Arc Halo Bow',
    serial: 'B0-019/021',
    tagline: 'Three-headed cosmic sovereign framed in celestial gold',
    borderClass: 'border-amber-300',
    bgClass: 'bg-slate-950',
    badgeClass: 'bale0-pill-divine',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-hyd-bg" cx="46%" cy="42%" r="56%">
          <stop offset="0%" stop-color="#581c87" stop-opacity="0.94"/>
          <stop offset="55%" stop-color="#1e1b4b" stop-opacity="0.97"/>
          <stop offset="100%" stop-color="#030712" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="b0-hyd-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="#fef08a"/>
          <stop offset="75%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="b0-hyd-left" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#4338ca"/>
        </linearGradient>
        <linearGradient id="b0-hyd-right" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#f472b6"/>
          <stop offset="100%" stop-color="#7e22ce"/>
        </linearGradient>
        <linearGradient id="b0-hyd-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="35%" stop-color="#ffffff"/>
          <stop offset="68%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-hyd-bg)"/>
      <circle cx="42" cy="36" r="24" fill="none" stroke="#fde047" stroke-width="1.1" stroke-opacity="0.45" stroke-dasharray="4 3"/>
      <polyline points="75,14 47,72 75,91" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.95"/>
      <g transform="translate(41, 51) scale(0.84) translate(-50, -50)">
        <path d="M40 72 L8 42 L20 42 L12 26 L30 39 L37 58 Z" fill="url(#b0-hyd-left)" stroke="#e0f2fe" stroke-width="0.7" opacity="0.88"/>
        <path d="M60 72 L92 42 L80 42 L88 26 L70 39 L63 58 Z" fill="url(#b0-hyd-right)" stroke="#fce7f3" stroke-width="0.7" opacity="0.88"/>
        <path d="M33 89 C34 73 41 64 50 64 C59 64 66 73 67 89 Z" fill="url(#b0-hyd-gold)" stroke="#78350f" stroke-width="0.9"/>
        <polygon points="50,69 56,77 50,85 44,77" fill="#38bdf8" stroke="#ffffff" stroke-width="1"/>
        <path d="M41 72 C31 61 24 51 23 39 L34 40 C35 50 40 58 46 67 Z" fill="url(#b0-hyd-left)" stroke="#0f172a" stroke-width="0.7"/>
        <path d="M34 38 L22 25 L26 36 Z" fill="#fef08a"/>
        <path d="M34 38 L18 33 L10 38 L14 44 L25 45 L35 43 Z" fill="url(#b0-hyd-left)" stroke="#ffffff" stroke-width="0.85" stroke-linejoin="round"/>
        <circle cx="23" cy="39" r="1.7" fill="#fef08a"/>
        <path d="M59 72 C69 61 76 51 77 39 L66 40 C65 50 60 58 54 67 Z" fill="url(#b0-hyd-right)" stroke="#0f172a" stroke-width="0.7"/>
        <path d="M66 38 L78 25 L74 36 Z" fill="#fef08a"/>
        <path d="M66 38 L82 33 L90 38 L86 44 L75 45 L65 43 Z" fill="url(#b0-hyd-right)" stroke="#ffffff" stroke-width="0.85" stroke-linejoin="round"/>
        <circle cx="77" cy="39" r="1.7" fill="#fef08a"/>
        <path d="M43 69 L44 38 L56 38 L57 69 Z" fill="url(#b0-hyd-gold)" stroke="#78350f" stroke-width="0.8"/>
        <path d="M46 46 L54 46 M46 53 L54 53 M46 60 L54 60" stroke="#fef9c3" stroke-width="1.3"/>
        <polygon points="39,17 42,8 50,14 58,8 61,17" fill="#fde047" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round"/>
        <circle cx="50" cy="13.5" r="1.6" fill="#38bdf8"/>
        <path d="M42 26 C34 18 29 12 24 9 C31 15 35 20 39 29 Z" fill="url(#b0-hyd-gold)" stroke="#ffffff" stroke-width="0.7"/>
        <path d="M58 26 C66 18 71 12 76 9 C69 15 65 20 61 29 Z" fill="url(#b0-hyd-gold)" stroke="#ffffff" stroke-width="0.7"/>
        <path d="M50 19 C60 19 66 26 65 36 L58 46 Q50 50 42 46 L35 36 C34 26 40 19 50 19 Z" fill="url(#b0-hyd-gold)" stroke="#ffffff" stroke-width="1" stroke-linejoin="round"/>
        <path d="M40 31 L48 34 L46 37.5 L40 35 Z" fill="#0f172a"/><circle cx="44" cy="34.2" r="1.5" fill="#38bdf8"/>
        <path d="M60 31 L52 34 L54 37.5 L60 35 Z" fill="#0f172a"/><circle cx="56" cy="34.2" r="1.5" fill="#f472b6"/>
        <polygon points="45,44 46.8,48.5 48.5,44.5" fill="#ffffff"/>
        <polygon points="55,44 53.2,48.5 51.5,44.5" fill="#ffffff"/>
      </g>
      <path d="M72 12 C86 20 90 36 86 53 C90 70 86 85 72 93" fill="none" stroke="url(#b0-hyd-gold)" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M76 17 C83 25 85 38 82 53 C85 68 83 80 76 88" fill="none" stroke="url(#b0-hyd-bow)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M84 48 L86 51.5 L89.5 53 L86 54.5 L84 58 L82 54.5 L78.5 53 L82 51.5 Z" fill="#ffffff" stroke="#fde047" stroke-width="0.6"/>
      <line x1="44" y1="72" x2="91" y2="72" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>
      <polygon points="99,72 86,65.5 89.5,72 86,78.5" fill="#fde047" stroke="#ffffff" stroke-width="0.8"/>
      <path d="M47 72 L40 67 M47 72 L40 77 M51.5 72 L45.5 67.5 M51.5 72 L45.5 76.5 M56 72 L51 68.5 M56 72 L51 75.5" stroke="#38bdf8" stroke-width="1.9" stroke-linecap="round"/>
    </svg>`
  },
  aether_sovereign: {
    id: 'aether_sovereign',
    shortLabel: 'Aether Sovereign',
    species: '♛ Crown Divine · Lv 30',
    emoji: '🌟',
    title: 'Aether Sovereign Creator',
    traits: 'Sacred wheel-halo • Opal guardian • Lv 30 Crown',
    attribute: 'CREATOR',
    bowSpec: 'Opal Creation Bow',
    serial: 'B0-020/021',
    tagline: 'Radiant pearl & gold celestial deity with creation wheel halo',
    borderClass: 'border-amber-300',
    bgClass: 'bg-slate-950',
    badgeClass: 'bale0-pill-divine',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-aet-bg" cx="44%" cy="44%" r="56%">
          <stop offset="0%" stop-color="#3730a3" stop-opacity="0.94"/>
          <stop offset="55%" stop-color="#1e1b4b" stop-opacity="0.97"/>
          <stop offset="100%" stop-color="#040714" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="b0-aet-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="#fef08a"/>
          <stop offset="72%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="b0-aet-pearl" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="68%" stop-color="#f1f5f9"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="b0-aet-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="48%" stop-color="#34d399"/>
          <stop offset="100%" stop-color="#38bdf8"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-aet-bg)"/>
      <path d="M41 48 L14 26 M41 48 L12 52 M41 48 L22 76 M41 48 L56 14" stroke="#fef08a" stroke-width="0.9" stroke-opacity="0.28"/>
      <polyline points="75,14 47,70 75,91" fill="none" stroke="#fef9c3" stroke-width="1.5" stroke-opacity="0.95"/>
      <g transform="translate(41, 50) scale(0.83) translate(-50, -50)">
        <circle cx="48" cy="48" r="32" fill="none" stroke="url(#b0-aet-gold)" stroke-width="3.6"/>
        <circle cx="48" cy="48" r="28" fill="none" stroke="#ffffff" stroke-width="0.8" stroke-opacity="0.6"/>
        <polygon points="48,7 52,18 44,18" fill="url(#b0-aet-gold)" stroke="#ffffff" stroke-width="0.7"/>
        <polygon points="89,48 78,52 78,44" fill="url(#b0-aet-gold)" stroke="#ffffff" stroke-width="0.7"/>
        <polygon points="7,48 18,44 18,52" fill="url(#b0-aet-gold)" stroke="#ffffff" stroke-width="0.7"/>
        <circle cx="24" cy="24" r="3.4" fill="#10b981" stroke="#fef08a" stroke-width="1.3"/>
        <circle cx="72" cy="24" r="3.4" fill="#38bdf8" stroke="#fef08a" stroke-width="1.3"/>
        <circle cx="24" cy="72" r="3.4" fill="#f472b6" stroke="#fef08a" stroke-width="1.3"/>
        <circle cx="72" cy="72" r="3.4" fill="#fde047" stroke="#ffffff" stroke-width="1.3"/>
        <path d="M44 26 C26 30 16 44 13 62 C22 54 30 48 39 42 Z" fill="#fef08a" opacity="0.45"/>
        <path d="M31 89 C34 69 40 50 48 34 L63 36 C60 51 64 68 68 89 Z" fill="url(#b0-aet-pearl)" stroke="#94a3b8" stroke-width="0.8"/>
        <path d="M40 89 C42 74 45 63 50 58 C55 63 58 74 60 89 Z" fill="#334155"/>
        <path d="M46 61 L50 75 L54 61" fill="none" stroke="#fde047" stroke-width="2"/>
        <polygon points="50,65 54,71 50,77 46,71" fill="#10b981" stroke="#fef08a" stroke-width="0.9"/>
        <path d="M51 28 C37 19 25 14 14 17 C24 23 35 28 46 34 Z" fill="url(#b0-aet-pearl)" stroke="#fde047" stroke-width="0.9"/>
        <path d="M55 26 C46 15 38 9 29 9 C38 15 44 21 50 29 Z" fill="#ffffff" stroke="#fde047" stroke-width="0.8"/>
        <path d="M46 31 C50 22 61 21 69 27 L83 39 C87 43 85 50 79 52 L65 53 C58 53 51 50 47 45 C44 40 44 35 46 31 Z" fill="url(#b0-aet-pearl)" stroke="#cbd5e1" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M52 29 L67 34 L64 41 L51 37 Z" fill="#334155" stroke="#fde047" stroke-width="0.9"/>
        <polygon points="62,25 65.5,29.5 62,34 58.5,29.5" fill="#10b981" stroke="#fef08a" stroke-width="0.9"/>
        <path d="M56 33.5 L66 36 L63.5 39.5 L56 37.5 Z" fill="#ef4444"/>
        <circle cx="61.5" cy="36.5" r="1.4" fill="#fef08a"/>
        <circle cx="62" cy="36" r="0.6" fill="#ffffff"/>
      </g>
      <path d="M72 12 C86 20 90 36 86 53 C90 70 86 85 72 93" fill="none" stroke="url(#b0-aet-gold)" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M76 17 C83 25 85 38 82 53 C85 68 83 80 76 88" fill="none" stroke="url(#b0-aet-bow)" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="84" cy="53" r="3.4" fill="#10b981" stroke="#fef08a" stroke-width="1.1"/>
      <line x1="44" y1="70" x2="91" y2="70" stroke="#fef9c3" stroke-width="2.8" stroke-linecap="round"/>
      <polygon points="99,70 86,63.5 89.5,70 86,76.5" fill="#10b981" stroke="#fef08a" stroke-width="0.85"/>
      <path d="M47 70 L40 65 M47 70 L40 75 M51.5 70 L45.5 65.5 M51.5 70 L45.5 74.5 M56 70 L51 66.5 M56 70 L51 73.5" stroke="#fde047" stroke-width="1.9" stroke-linecap="round"/>
    </svg>`
  },
  singularity_kraken: {
    id: 'singularity_kraken',
    shortLabel: 'Singularity Kraken',
    species: '♛ Crown Divine · Lv 30',
    emoji: '🌌',
    title: 'Singularity Kraken Monarch',
    traits: 'Galaxy mantle • Starlight tentacles • Lv 30 Crown',
    attribute: 'COSMIC',
    bowSpec: 'Event-Horizon Bow',
    serial: 'B0-021/021',
    tagline: 'Cosmic crowned deep-space monarch wielding an event-horizon bow',
    borderClass: 'border-amber-300',
    bgClass: 'bg-slate-950',
    badgeClass: 'bale0-pill-divine',
    textClass: 'text-amber-300',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <radialGradient id="b0-krk-bg" cx="46%" cy="44%" r="56%">
          <stop offset="0%" stop-color="#701a75" stop-opacity="0.92"/>
          <stop offset="56%" stop-color="#1e1b4b" stop-opacity="0.97"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="1"/>
        </radialGradient>
        <radialGradient id="b0-krk-mantle" cx="42%" cy="34%" r="64%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="45%" stop-color="#7c3aed"/>
          <stop offset="85%" stop-color="#312e81"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </radialGradient>
        <linearGradient id="b0-krk-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="38%" stop-color="#fef08a"/>
          <stop offset="75%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="b0-krk-bow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#e879f9"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#b0-krk-bg)"/>
      <ellipse cx="42" cy="40" rx="34" ry="12" transform="rotate(-18 42 40)" fill="none" stroke="#fde047" stroke-width="1.2" stroke-opacity="0.45"/>
      <polyline points="75,14 47,71 75,91" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.95"/>
      <g transform="translate(41, 51) scale(0.84) translate(-50, -50)">
        <polygon points="36,20 39,9 46,16 50,7 54,16 61,9 64,20" fill="url(#b0-krk-gold)" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round"/>
        <circle cx="50" cy="15" r="2" fill="#e879f9"/>
        <path d="M40 64 C24 68 12 61 9 48 C14 47 18 52 21 56 C26 59 33 59 39 57 Z" fill="url(#b0-krk-mantle)" stroke="#fde047" stroke-width="0.9"/>
        <path d="M42 68 C24 78 14 82 11 72 C17 70 24 71 33 65 Z" fill="url(#b0-krk-mantle)" stroke="#38bdf8" stroke-width="0.9"/>
        <path d="M45 71 C36 84 30 90 24 89 C27 83 34 78 41 69 Z" fill="url(#b0-krk-mantle)" stroke="#f472b6" stroke-width="0.9"/>
        <path d="M60 64 C76 68 88 61 91 48 C86 47 82 52 79 56 C74 59 67 59 61 57 Z" fill="url(#b0-krk-mantle)" stroke="#fde047" stroke-width="0.9"/>
        <path d="M58 68 C76 78 86 82 89 72 C83 70 76 71 67 65 Z" fill="url(#b0-krk-mantle)" stroke="#38bdf8" stroke-width="0.9"/>
        <path d="M55 71 C64 84 70 90 76 89 C73 83 66 78 59 69 Z" fill="url(#b0-krk-mantle)" stroke="#f472b6" stroke-width="0.9"/>
        <circle cx="15" cy="54" r="1.8" fill="#fef08a"/><circle cx="24" cy="60" r="1.8" fill="#38bdf8"/>
        <circle cx="85" cy="54" r="1.8" fill="#fef08a"/><circle cx="76" cy="60" r="1.8" fill="#38bdf8"/>
        <circle cx="21" cy="76" r="1.6" fill="#fef08a"/><circle cx="79" cy="76" r="1.6" fill="#fef08a"/>
        <path d="M27 42 C18 35 15 26 20 20 C26 24 31 30 34 37 Z" fill="#a855f7" stroke="#fef08a" stroke-width="0.8"/>
        <path d="M73 42 C82 35 85 26 80 20 C74 24 69 30 66 37 Z" fill="#a855f7" stroke="#fef08a" stroke-width="0.8"/>
        <path d="M50 18 C65 18 75 30 73 48 C72 59 64 68 50 70 C36 68 28 59 27 48 C25 30 35 18 50 18 Z" fill="url(#b0-krk-mantle)" stroke="url(#b0-krk-gold)" stroke-width="1.5"/>
        <circle cx="38" cy="31" r="1.3" fill="#ffffff"/>
        <circle cx="62" cy="29" r="1.1" fill="#fef08a"/>
        <circle cx="57" cy="38" r="1" fill="#38bdf8"/>
        <circle cx="50" cy="35" r="5" fill="#020617" stroke="#fde047" stroke-width="1.6"/>
        <path d="M50 28 L51.6 33.4 L57 35 L51.6 36.6 L50 42 L48.4 36.6 L43 35 L48.4 33.4 Z" fill="#ffffff"/>
        <path d="M32 47 L45 50.5 L42 55.5 L33 52.5 Z" fill="#020617"/>
        <ellipse cx="38.5" cy="51.2" rx="3" ry="1.9" fill="#fde047"/>
        <circle cx="39" cy="51" r="0.9" fill="#ffffff"/>
        <path d="M68 47 L55 50.5 L58 55.5 L67 52.5 Z" fill="#020617"/>
        <ellipse cx="61.5" cy="51.2" rx="3" ry="1.9" fill="#fde047"/>
        <circle cx="61" cy="51" r="0.9" fill="#ffffff"/>
        <path d="M39 62 Q50 68 61 62" fill="none" stroke="url(#b0-krk-gold)" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <path d="M72 12 C86 20 90 36 86 53 C90 70 86 85 72 93" fill="none" stroke="url(#b0-krk-gold)" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M76 17 C83 25 85 38 82 53 C85 68 83 80 76 88" fill="none" stroke="url(#b0-krk-bow)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M84 48 L86 51.5 L89.5 53 L86 54.5 L84 58 L82 54.5 L78.5 53 L82 51.5 Z" fill="#ffffff" stroke="#e879f9" stroke-width="0.6"/>
      <line x1="44" y1="71" x2="91" y2="71" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>
      <polygon points="99,71 86,64.5 89.5,71 86,77.5" fill="#e879f9" stroke="#fef08a" stroke-width="0.85"/>
      <path d="M47 71 L40 66 M47 71 L40 76 M51.5 71 L45.5 66.5 M51.5 71 L45.5 75.5 M56 71 L51 67.5 M56 71 L51 74.5" stroke="#fde047" stroke-width="1.9" stroke-linecap="round"/>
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
  },
  nyc_2027: {
    id: 'nyc_2027',
    label: 'NYC 2027 Pack',
    emoji: '🪩',
    petTabLabel: 'NYC 2027 Pets',
    petHeading: 'New Year edition of your classic pet badge',
    pets: NYC2027_PET_AVATARS,
    extraTab: {
      id: 'nyc_2027',
      label: 'NYC 2027 Icons',
      emoji: '🗽',
      heading: 'Times Square & New Year 2027 badges',
      isNew: true,
      ids: NEW_YEAR_AVATAR_IDS,
      avatars: NEW_YEAR_ICON_AVATARS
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
  prism_wyrm: 'bale0-frame-apex',
  abyssal_leviathan: 'bale0-frame-starlight',
  storm_kirin: 'bale0-frame-starlight',
  eclipse_raven: 'bale0-frame-starlight',
  millennium_anubis: 'bale0-frame-obsidian',
  pharaoh_cobra: 'bale0-frame-obsidian',
  relic_genbu: 'bale0-frame-obsidian',
  trinity_hydra: 'bale0-frame-divine',
  aether_sovereign: 'bale0-frame-divine',
  singularity_kraken: 'bale0-frame-divine'
};

export const SECRET_AVATAR_FOIL_CLASSES = {
  abyssal_leviathan: 'bale0-foil-starlight',
  storm_kirin: 'bale0-foil-starlight',
  eclipse_raven: 'bale0-foil-starlight',
  millennium_anubis: 'bale0-foil-obsidian',
  pharaoh_cobra: 'bale0-foil-obsidian',
  relic_genbu: 'bale0-foil-obsidian',
  trinity_hydra: 'bale0-foil-divine',
  aether_sovereign: 'bale0-foil-divine',
  singularity_kraken: 'bale0-foil-divine'
};

export const SECRET_AVATAR_PIPS = {
  abyssal_leviathan: { cls: 'bale0-pip-starlight', glyph: '✦' },
  storm_kirin: { cls: 'bale0-pip-starlight', glyph: '✦' },
  eclipse_raven: { cls: 'bale0-pip-starlight', glyph: '✦' },
  millennium_anubis: { cls: 'bale0-pip-obsidian', glyph: '★' },
  pharaoh_cobra: { cls: 'bale0-pip-obsidian', glyph: '★' },
  relic_genbu: { cls: 'bale0-pip-obsidian', glyph: '★' },
  trinity_hydra: { cls: 'bale0-pip-divine', glyph: '♛' },
  aether_sovereign: { cls: 'bale0-pip-divine', glyph: '♛' },
  singularity_kraken: { cls: 'bale0-pip-divine', glyph: '♛' }
};

export function getSecretAvatarFrameClass(avatarId) {
  return SECRET_AVATAR_FRAME_CLASSES[String(avatarId || '').trim()] || '';
}

export function getSecretAvatarFoilClass(avatarId) {
  return SECRET_AVATAR_FOIL_CLASSES[String(avatarId || '').trim()] || '';
}

export function getSecretAvatarPipHtml(avatarId, { compact = false } = {}) {
  const pip = SECRET_AVATAR_PIPS[String(avatarId || '').trim()];
  if (!pip) return '';
  return `<span aria-hidden="true" class="bale0-pip ${pip.cls}${compact ? ' bale0-pip-compact' : ''}">${pip.glyph}</span>`;
}

let avatarSvgInstanceSeq = 0;
export function uniqueAvatarSvg(svgMarkup) {
  const raw = String(svgMarkup || '');
  if (!raw.includes('id="b0-')) return raw;
  const suffix = `-i${++avatarSvgInstanceSeq}`;
  return raw
    .replace(/id="(b0-[^"]+)"/g, (_, id) => `id="${id}${suffix}"`)
    .replace(/url\(#(b0-[^)]+)\)/g, (_, id) => `url(#${id}${suffix})`);
}

export function injectSecretAvatarFrameStyles() {
  if (typeof document === 'undefined' || document.getElementById('bale0-frame-styles')) return;
  const style = document.createElement('style');
  style.id = 'bale0-frame-styles';
  style.textContent = `
    @property --bale0-angle {
      syntax: '<angle>';
      initial-value: 0deg;
      inherits: false;
    }
    @keyframes bale0-foil {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes bale0-spin-angle {
      0% { --bale0-angle: 0deg; }
      100% { --bale0-angle: 360deg; }
    }
    @keyframes bale0-sheen-sweep {
      0%, 58% { transform: translateX(-165%) skewX(-24deg); opacity: 0; }
      65% { opacity: 0.92; }
      92% { transform: translateX(185%) skewX(-24deg); opacity: 0.88; }
      100% { transform: translateX(205%) skewX(-24deg); opacity: 0; }
    }
    @keyframes bale0-twinkle {
      0%, 100% { transform: scale(0.84) rotate(0deg); opacity: 0.72; }
      50% { transform: scale(1.16) rotate(18deg); opacity: 1; }
    }
    @keyframes bale0-crown-bob {
      0%, 100% { transform: translateX(-50%) translateY(0px) scale(1); }
      50% { transform: translateX(-50%) translateY(-1.8px) scale(1.07); }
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
    @keyframes bale0-starlight-pulse {
      0%, 100% { box-shadow: 0 0 9px rgba(186, 230, 253, 0.72), 0 0 20px rgba(129, 140, 248, 0.5); }
      50% { box-shadow: 0 0 16px rgba(255, 255, 255, 0.96), 0 0 28px rgba(56, 189, 248, 0.85), 0 0 38px rgba(232, 121, 249, 0.45); }
    }
    @keyframes bale0-obsidian-pulse {
      0%, 100% { box-shadow: 0 0 0 1px rgba(250, 204, 21, 0.65), 0 0 12px rgba(245, 158, 11, 0.6), 0 0 22px rgba(120, 53, 15, 0.5); }
      50% { box-shadow: 0 0 0 1.5px rgba(254, 240, 138, 0.95), 0 0 20px rgba(250, 204, 21, 0.95), 0 0 32px rgba(239, 68, 68, 0.45); }
    }
    @keyframes bale0-divine-pulse {
      0%, 100% { box-shadow: 0 0 0 1.5px rgba(254, 240, 138, 0.9), 0 0 16px rgba(250, 204, 21, 0.85), 0 0 28px rgba(168, 85, 247, 0.65); }
      50% { box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.98), 0 0 24px rgba(250, 204, 21, 1), 0 0 40px rgba(56, 189, 248, 0.85), 0 0 52px rgba(244, 114, 182, 0.5); }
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
    .bale0-frame-starlight {
      position: relative;
      background: linear-gradient(135deg, #ffffff, #7dd3fc, #818cf8, #f0abfc, #38bdf8, #ffffff);
      background: conic-gradient(from var(--bale0-angle), #ffffff, #7dd3fc, #818cf8, #f0abfc, #e0f2fe, #38bdf8, #ffffff);
      animation: bale0-spin-angle 4.2s linear infinite, bale0-starlight-pulse 2.2s ease-in-out infinite;
    }
    .bale0-frame-obsidian {
      position: relative;
      background: linear-gradient(135deg, #09090b, #f59e0b, #fef08a, #78350f, #09090b, #facc15);
      background: conic-gradient(from var(--bale0-angle), #09090b, #b45309, #fef08a, #f59e0b, #09090b, #18181b, #fde047, #d97706, #09090b);
      animation: bale0-spin-angle 5.2s linear infinite, bale0-obsidian-pulse 2.4s ease-in-out infinite;
    }
    .bale0-frame-divine {
      position: relative;
      background: linear-gradient(135deg, #fef08a, #ffffff, #38bdf8, #c084fc, #f472b6, #fde047);
      background: conic-gradient(from var(--bale0-angle), #fef08a, #ffffff, #38bdf8, #c084fc, #f472b6, #fde047, #f59e0b, #ffffff, #fef08a);
      animation: bale0-spin-angle 2.6s linear infinite, bale0-divine-pulse 1.9s ease-in-out infinite;
    }
    .bale0-foil-inner {
      position: relative;
      overflow: hidden;
    }
    .bale0-foil-starlight::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image:
        repeating-linear-gradient(45deg, rgba(255,255,255,0.12) 0 1px, transparent 1px 5px),
        repeating-linear-gradient(-45deg, rgba(186,230,253,0.12) 0 1px, transparent 1px 5px);
      pointer-events: none;
      mix-blend-mode: screen;
    }
    .bale0-foil-starlight::after {
      content: '';
      position: absolute;
      inset: -20%;
      background: linear-gradient(110deg, transparent 34%, rgba(255,255,255,0.7) 48%, rgba(186,230,253,0.46) 53%, transparent 66%);
      animation: bale0-sheen-sweep 3.4s ease-in-out infinite;
      pointer-events: none;
    }
    .bale0-foil-obsidian::before {
      content: '';
      position: absolute;
      inset: 2px;
      border-radius: inherit;
      border: 1px dashed rgba(250, 204, 21, 0.42);
      pointer-events: none;
    }
    .bale0-foil-obsidian::after {
      content: '';
      position: absolute;
      inset: -20%;
      background: linear-gradient(115deg, transparent 34%, rgba(254,240,138,0.6) 48%, rgba(245,158,11,0.38) 54%, transparent 66%);
      animation: bale0-sheen-sweep 3.8s ease-in-out infinite;
      pointer-events: none;
    }
    .bale0-foil-divine::after {
      content: '';
      position: absolute;
      inset: -20%;
      background: linear-gradient(112deg, transparent 30%, rgba(255,255,255,0.78) 45%, rgba(250,204,21,0.55) 50%, rgba(56,189,248,0.45) 55%, transparent 70%);
      animation: bale0-sheen-sweep 2.8s ease-in-out infinite;
      pointer-events: none;
    }
    .bale0-pip {
      position: absolute;
      z-index: 3;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      font-weight: 900;
      user-select: none;
    }
    .bale0-pip-starlight {
      top: -3px;
      right: -3px;
      width: 14px;
      height: 14px;
      border-radius: 9999px;
      background: #020617;
      border: 1px solid #7dd3fc;
      color: #e0f2fe;
      font-size: 8px;
      box-shadow: 0 1px 4px rgba(56, 189, 248, 0.65);
      animation: bale0-twinkle 2.1s ease-in-out infinite;
    }
    .bale0-pip-obsidian {
      top: -3px;
      right: -3px;
      width: 14px;
      height: 14px;
      border-radius: 9999px;
      background: #09090b;
      border: 1px solid #fcd34d;
      color: #fde047;
      font-size: 8px;
      box-shadow: 0 1px 4px rgba(245, 158, 11, 0.7);
    }
    .bale0-pip-divine {
      top: -6px;
      left: 50%;
      transform: translateX(-50%);
      padding: 0 4px;
      height: 13px;
      border-radius: 9999px;
      background: linear-gradient(90deg, #fcd34d, #fef9c3, #f59e0b);
      border: 1px solid rgba(146, 64, 14, 0.75);
      color: #451a03;
      font-size: 8px;
      box-shadow: 0 1px 6px rgba(250, 204, 21, 0.85);
      animation: bale0-crown-bob 2.2s ease-in-out infinite;
    }
    .bale0-pip-compact.bale0-pip-starlight,
    .bale0-pip-compact.bale0-pip-obsidian {
      top: -2px;
      right: -2px;
      width: 11px;
      height: 11px;
      font-size: 6.5px;
    }
    .bale0-pip-compact.bale0-pip-divine {
      top: -5px;
      padding: 0 3px;
      height: 10px;
      font-size: 6.5px;
    }
    .bale0-pill-starlight {
      background: linear-gradient(135deg, #0f172a, #1e3a8a) !important;
      color: #e0f2fe !important;
      border-color: #38bdf8 !important;
      box-shadow: 0 1px 4px rgba(56, 189, 248, 0.28);
    }
    .bale0-pill-obsidian {
      background: linear-gradient(135deg, #09090b, #272013) !important;
      color: #fde047 !important;
      border-color: #f59e0b !important;
      box-shadow: 0 1px 4px rgba(245, 158, 11, 0.32);
    }
    .bale0-pill-divine {
      background: linear-gradient(135deg, #1e1b4b, #581c87, #78350f) !important;
      color: #fef08a !important;
      border-color: #facc15 !important;
      box-shadow: 0 1px 6px rgba(250, 204, 21, 0.4);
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
    const foilClass = getSecretAvatarFoilClass(avatar.id);
    const compact = /\bw-[567]\b/.test(sizeClass);
    const pipHtml = getSecretAvatarPipHtml(avatar.id, { compact });
    const innerFoil = foilClass ? `bale0-foil-inner ${foilClass} ` : '';
    return `<div class="relative ${sizeClass} rounded-full ${ringPadding} ${frameClass} shrink-0 ${extraClass}">${pipHtml}<div class="${innerFoil}w-full h-full rounded-full ${innerBgClass} flex items-center justify-center p-0.5 overflow-hidden">${uniqueAvatarSvg(avatar.svg)}</div></div>`;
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
    const foilClass = getSecretAvatarFoilClass(avatar.id);
    const compact = /\bw-[567]\b/.test(sizeClass);
    const pipHtml = getSecretAvatarPipHtml(avatar.id, { compact });
    const innerFoil = foilClass ? `bale0-foil-inner ${foilClass} ` : '';
    el.className = `relative ${sizeClass} rounded-full ${ringPadding} ${frameClass} shrink-0 ${extraClass}`;
    el.innerHTML = `${pipHtml}<div class="${innerFoil}w-full h-full rounded-full ${innerBgClass} flex items-center justify-center p-0.5 overflow-hidden">${uniqueAvatarSvg(avatar.svg)}</div>`;
  } else {
    el.className = `${sizeClass} rounded-full ${avatar.bgClass || 'bg-slate-100'} ${borderWidthClass} ${avatar.borderClass || 'border-slate-300'} flex items-center justify-center shrink-0 p-0.5 overflow-hidden ${extraClass}`;
    el.innerHTML = avatar.svg;
  }
}

// Lookup map for every valid avatar ID under the requested theme pack.
// Always includes HOLIDAY_ICON_AVATARS, NEW_YEAR_ICON_AVATARS, and SECRET_AVATARS
// so historical, seasonal, or unlocked secret badges render cleanly in any theme.
export function getThemeAvatars(themeName = ACTIVE_AVATAR_THEME) {
  injectSecretAvatarFrameStyles();
  const pack = getActiveThemePack(themeName);
  return {
    ...HOLIDAY_ICON_AVATARS,
    ...NEW_YEAR_ICON_AVATARS,
    ...SECRET_AVATARS,
    ...pack.pets
  };
}

export function resolvePresetAvatar(id, themeName = ACTIVE_AVATAR_THEME) {
  const catalog = getThemeAvatars(themeName);
  return (id && catalog[id]) || DEFAULT_NEUTRAL_AVATAR;
}
