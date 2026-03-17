import { useState, useEffect, useRef } from "react";

// ── POKEMON SVG ART ───────────────────────────────────────────────────────────
const ART = {
  pikachu: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="pg" cx="50%" cy="65%"><stop offset="0%" stop-color="#fff9c4"/><stop offset="100%" stop-color="#33691e"/></radialGradient></defs><ellipse cx="100" cy="130" rx="95" ry="80" fill="url(#pg)"/><path d="M62 58 Q48 18 65 8 Q72 34 74 58Z" fill="#ffd600"/><path d="M138 58 Q152 18 135 8 Q128 34 126 58Z" fill="#ffd600"/><path d="M64 52 Q52 22 66 14 Q71 36 72 52Z" fill="#212121" opacity="0.85"/><path d="M136 52 Q148 22 134 14 Q129 36 128 52Z" fill="#212121" opacity="0.85"/><ellipse cx="100" cy="130" rx="56" ry="48" fill="#ffd600"/><ellipse cx="100" cy="88" rx="46" ry="42" fill="#fdd835"/><ellipse cx="72" cy="105" r="15" fill="#ef9a9a" opacity="0.9"/><ellipse cx="128" cy="105" r="15" fill="#ef9a9a" opacity="0.9"/><ellipse cx="100" cy="140" rx="32" ry="22" fill="#f9a825"/><ellipse cx="85" cy="82" rx="11" ry="12" fill="#212121"/><ellipse cx="115" cy="82" rx="11" ry="12" fill="#212121"/><circle cx="89" cy="78" r="5" fill="white"/><circle cx="119" cy="78" r="5" fill="white"/><ellipse cx="100" cy="96" rx="5" ry="3.5" fill="#bf360c"/><path d="M88 103 Q100 114 112 103" stroke="#212121" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="80" cy="165" rx="18" ry="11" fill="#f9a825"/><ellipse cx="120" cy="165" rx="18" ry="11" fill="#f9a825"/><path d="M148 152 Q172 140 178 158 Q170 172 152 166Z" fill="#fdd835"/></svg>`,
  charizard: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="cg" cx="40%" cy="35%"><stop offset="0%" stop-color="#b3e5fc"/><stop offset="100%" stop-color="#1565c0"/></radialGradient></defs><rect width="200" height="220" fill="url(#cg)"/><path d="M100 90 Q42 65 12 85 Q28 118 65 112 Q84 106 100 90Z" fill="#e65100" opacity="0.85"/><path d="M100 90 Q158 65 188 85 Q172 118 135 112 Q116 106 100 90Z" fill="#e65100" opacity="0.85"/><ellipse cx="100" cy="138" rx="46" ry="54" fill="#ef6c00"/><ellipse cx="100" cy="148" rx="30" ry="38" fill="#fbe9e7"/><ellipse cx="100" cy="78" rx="40" ry="36" fill="#ff7043"/><path d="M82 46 Q76 26 84 18 Q88 36 88 46Z" fill="#e64a19"/><path d="M118 46 Q124 26 116 18 Q112 36 112 46Z" fill="#e64a19"/><ellipse cx="100" cy="88" rx="22" ry="15" fill="#ffccbc"/><circle cx="86" cy="70" r="10" fill="#212121"/><circle cx="114" cy="70" r="10" fill="#212121"/><circle cx="89" cy="67" r="4" fill="white"/><circle cx="117" cy="67" r="4" fill="white"/><path d="M86 92 Q100 101 114 92" stroke="#bf360c" stroke-width="2" fill="none"/><path d="M60 120 Q38 114 34 132 Q44 146 62 140Z" fill="#ef6c00"/><path d="M140 120 Q162 114 166 132 Q156 146 138 140Z" fill="#ef6c00"/><path d="M122 175 Q148 166 154 148 Q148 132 138 142" stroke="#ef6c00" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="140" cy="140" r="13" fill="#ff3d00"/><circle cx="140" cy="140" r="9" fill="#ff6d00"/><circle cx="140" cy="140" r="5" fill="#ffd600"/></svg>`,
  mewtwo: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="mg" cx="50%" cy="50%"><stop offset="0%" stop-color="#f3e5f5"/><stop offset="100%" stop-color="#6a1b9a"/></radialGradient></defs><rect width="200" height="220" fill="url(#mg)"/><path d="M120 185 Q155 170 158 148 Q152 128 140 138" stroke="#ce93d8" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="138" rx="44" ry="52" fill="#ce93d8"/><ellipse cx="100" cy="142" rx="28" ry="35" fill="#e1bee7"/><ellipse cx="100" cy="82" rx="38" ry="36" fill="#ce93d8"/><ellipse cx="76" cy="56" rx="13" ry="24" fill="#ce93d8" transform="rotate(-18,76,56)"/><ellipse cx="124" cy="56" rx="13" ry="24" fill="#ce93d8" transform="rotate(18,124,56)"/><circle cx="86" cy="80" r="10" fill="#6a1b9a"/><circle cx="114" cy="80" r="10" fill="#6a1b9a"/><circle cx="89" cy="77" r="4" fill="white"/><circle cx="117" cy="77" r="4" fill="white"/><path d="M92 98 Q100 104 108 98" stroke="#8e24aa" stroke-width="2" fill="none"/></svg>`,
  blastoise: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="bg" cx="50%" cy="40%"><stop offset="0%" stop-color="#e3f2fd"/><stop offset="100%" stop-color="#0d47a1"/></radialGradient></defs><rect width="200" height="220" fill="url(#bg)"/><ellipse cx="100" cy="138" rx="62" ry="56" fill="#1565c0"/><ellipse cx="100" cy="132" rx="54" ry="48" fill="#1e88e5"/><rect x="24" y="88" width="24" height="30" rx="7" fill="#0d47a1"/><circle cx="36" cy="88" r="11" fill="#1565c0"/><circle cx="36" cy="88" r="7" fill="#64b5f6"/><rect x="152" y="88" width="24" height="30" rx="7" fill="#0d47a1"/><circle cx="164" cy="88" r="11" fill="#1565c0"/><circle cx="164" cy="88" r="7" fill="#64b5f6"/><ellipse cx="100" cy="72" rx="40" ry="36" fill="#42a5f5"/><circle cx="86" cy="65" r="11" fill="#212121"/><circle cx="114" cy="65" r="11" fill="#212121"/><circle cx="89" cy="62" r="4.5" fill="white"/><circle cx="117" cy="62" r="4.5" fill="white"/><path d="M84 83 Q100 92 116 83" stroke="#0d47a1" stroke-width="2.5" fill="none"/></svg>`,
  gengar: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="gg" cx="50%" cy="40%"><stop offset="0%" stop-color="#7b1fa2"/><stop offset="100%" stop-color="#0d0020"/></radialGradient></defs><rect width="200" height="220" fill="url(#gg)"/><path d="M58 80 L46 50 L68 72Z" fill="#6a1b9a"/><path d="M100 60 L100 30 L114 58Z" fill="#6a1b9a"/><path d="M142 78 L154 50 L162 72Z" fill="#6a1b9a"/><ellipse cx="100" cy="148" rx="64" ry="55" fill="#6a1b9a"/><circle cx="100" cy="95" r="54" fill="#7b1fa2"/><circle cx="80" cy="88" r="17" fill="#f44336"/><circle cx="120" cy="88" r="17" fill="#f44336"/><circle cx="80" cy="88" r="11" fill="#212121"/><circle cx="120" cy="88" r="11" fill="#212121"/><circle cx="84" cy="84" r="4.5" fill="white"/><circle cx="124" cy="84" r="4.5" fill="white"/><path d="M60 112 Q100 142 140 112 Q130 128 100 134 Q70 128 60 112Z" fill="#212121"/><rect x="85" y="118" width="9" height="15" rx="2.5" fill="white"/><rect x="106" y="118" width="9" height="15" rx="2.5" fill="white"/><ellipse cx="100" cy="133" rx="15" ry="9" fill="#e91e63"/></svg>`,
  eevee: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="eg" cx="50%" cy="55%"><stop offset="0%" stop-color="#fff8e1"/><stop offset="100%" stop-color="#795548"/></radialGradient></defs><rect width="200" height="220" fill="url(#eg)"/><ellipse cx="100" cy="112" rx="50" ry="36" fill="#f5f5dc"/><ellipse cx="100" cy="148" rx="44" ry="46" fill="#c8a870"/><circle cx="100" cy="88" r="44" fill="#d4a84b"/><path d="M66 60 Q52 24 70 12 Q78 38 80 60Z" fill="#d4a84b"/><path d="M134 60 Q148 24 130 12 Q122 38 120 60Z" fill="#d4a84b"/><circle cx="84" cy="82" r="12" fill="#212121"/><circle cx="116" cy="82" r="12" fill="#212121"/><circle cx="88" cy="78" r="5" fill="white"/><circle cx="120" cy="78" r="5" fill="white"/><path d="M89 101 Q100 110 111 101" stroke="#a0705a" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  snorlax: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="sg" cx="50%" cy="50%"><stop offset="0%" stop-color="#b3e5fc"/><stop offset="100%" stop-color="#37474f"/></radialGradient></defs><rect width="200" height="220" fill="url(#sg)"/><ellipse cx="100" cy="155" rx="80" ry="60" fill="#4890a8"/><ellipse cx="100" cy="158" rx="60" ry="44" fill="#f0e8c0"/><circle cx="100" cy="88" r="55" fill="#4890a8"/><circle cx="56" cy="54" r="20" fill="#3a7080"/><circle cx="144" cy="54" r="20" fill="#3a7080"/><path d="M73 82 Q84 74 95 82" stroke="#212121" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M105 82 Q116 74 127 82" stroke="#212121" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M78 108 Q100 132 122 108 Q116 122 100 128 Q84 122 78 108Z" fill="#212121"/><rect x="85" y="112" width="11" height="11" rx="3" fill="white"/><rect x="104" y="112" width="11" height="11" rx="3" fill="white"/><text x="156" y="46" font-size="24" fill="white" opacity="0.8" font-weight="bold" font-family="sans-serif">z</text></svg>`,
  lugia: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="lg" cx="50%" cy="40%"><stop offset="0%" stop-color="#e8f4fd"/><stop offset="100%" stop-color="#1976d2"/></radialGradient></defs><rect width="200" height="220" fill="url(#lg)"/><path d="M100 100 Q38 72 6 94 Q22 126 62 118 Q82 112 100 100Z" fill="#d0e8f8"/><path d="M100 100 Q162 72 194 94 Q178 126 138 118 Q118 112 100 100Z" fill="#d0e8f8"/><ellipse cx="100" cy="145" rx="44" ry="52" fill="#e8f4fc"/><ellipse cx="100" cy="74" rx="36" ry="34" fill="#e8f4fc"/><path d="M100 43 Q110 24 118 20 Q112 36 114 44" fill="#4a88aa"/><path d="M100 43 Q90 22 82 18 Q88 34 86 44" fill="#4a88aa"/><circle cx="86" cy="68" r="10" fill="#3d5a80"/><circle cx="114" cy="68" r="10" fill="#3d5a80"/><circle cx="89" cy="65" r="4" fill="white"/><circle cx="117" cy="65" r="4" fill="white"/></svg>`,
  rayquaza: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="rg" cx="50%" cy="30%"><stop offset="0%" stop-color="#1b5e20"/><stop offset="100%" stop-color="#060606"/></radialGradient></defs><rect width="200" height="220" fill="url(#rg)"/><path d="M100 8 Q122 42 117 74 Q112 106 102 136 Q92 166 96 210" stroke="#1b5e20" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M100 8 Q122 42 117 74 Q112 106 102 136 Q92 166 96 210" stroke="#388e3c" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M100 8 Q122 42 117 74 Q112 106 102 136 Q92 166 96 210" stroke="#66bb6a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="110" cy="44" r="11" fill="none" stroke="#ffd600" stroke-width="4"/><circle cx="114" cy="76" r="11" fill="none" stroke="#ffd600" stroke-width="4"/><path d="M88 52 Q62 40 58 55 Q68 64 86 62Z" fill="#ffd600"/><path d="M124 84 Q150 72 152 87 Q142 96 126 93Z" fill="#ffd600"/><ellipse cx="100" cy="18" rx="24" ry="17" fill="#1b5e20"/><circle cx="87" cy="14" r="8" fill="#f44336"/><circle cx="113" cy="14" r="8" fill="#f44336"/><circle cx="87" cy="14" r="5" fill="#212121"/><circle cx="113" cy="14" r="5" fill="#212121"/></svg>`,
  umbreon: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="ug" cx="50%" cy="50%"><stop offset="0%" stop-color="#1a1a3a"/><stop offset="100%" stop-color="#060610"/></radialGradient></defs><rect width="200" height="220" fill="url(#ug)"/><circle cx="168" cy="36" r="22" fill="#ffd600" opacity="0.25"/><ellipse cx="100" cy="152" rx="54" ry="50" fill="#1a1a2e"/><ellipse cx="100" cy="155" rx="40" ry="34" fill="none" stroke="#ffd600" stroke-width="4.5" opacity="0.85"/><circle cx="100" cy="90" r="48" fill="#1a1a2e"/><path d="M66 58 Q52 20 70 10 Q76 36 78 58Z" fill="#1a1a2e"/><path d="M134 58 Q148 20 130 10 Q124 36 122 58Z" fill="#1a1a2e"/><ellipse cx="72" cy="34" rx="6" ry="14" fill="#ffd600" transform="rotate(-8,72,34)" opacity="0.9"/><ellipse cx="128" cy="34" rx="6" ry="14" fill="#ffd600" transform="rotate(8,128,34)" opacity="0.9"/><circle cx="100" cy="68" r="9" fill="#ffd600"/><circle cx="82" cy="88" r="14" fill="#e53935" opacity="0.95"/><circle cx="118" cy="88" r="14" fill="#e53935" opacity="0.95"/><circle cx="82" cy="88" r="9" fill="#b71c1c"/><circle cx="118" cy="88" r="9" fill="#b71c1c"/><circle cx="85" cy="85" r="3.5" fill="white" opacity="0.8"/><circle cx="121" cy="85" r="3.5" fill="white" opacity="0.8"/><ellipse cx="100" cy="128" rx="24" ry="8.5" fill="none" stroke="#ffd600" stroke-width="3.5" opacity="0.8"/></svg>`,
  mew: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="mwg" cx="50%" cy="50%"><stop offset="0%" stop-color="#fce4ec"/><stop offset="100%" stop-color="#c2185b"/></radialGradient></defs><rect width="200" height="220" fill="url(#mwg)"/><path d="M116 172 Q148 166 158 148 Q164 130 150 124 Q136 118 132 132" stroke="#f48fb1" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="142" rx="40" ry="44" fill="#f48fb1"/><circle cx="100" cy="86" r="48" fill="#f06292"/><path d="M66 54 Q52 18 70 8 Q78 32 80 54Z" fill="#f06292"/><path d="M134 54 Q148 18 130 8 Q122 32 120 54Z" fill="#f06292"/><circle cx="83" cy="80" r="15" fill="#3f51b5"/><circle cx="117" cy="80" r="15" fill="#3f51b5"/><circle cx="83" cy="80" r="10" fill="#212121"/><circle cx="117" cy="80" r="10" fill="#212121"/><circle cx="87" cy="76" r="4.5" fill="white"/><circle cx="121" cy="76" r="4.5" fill="white"/><path d="M89 100 Q100 110 111 100" stroke="#ad1457" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  lucario: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="lug" cx="50%" cy="50%"><stop offset="0%" stop-color="#1565c0"/><stop offset="100%" stop-color="#0a1232"/></radialGradient></defs><rect width="200" height="220" fill="url(#lug)"/><ellipse cx="100" cy="145" rx="42" ry="50" fill="#1565c0"/><ellipse cx="100" cy="132" rx="27" ry="24" fill="#212121"/><ellipse cx="100" cy="135" rx="21" ry="19" fill="#e8e0d0"/><ellipse cx="100" cy="82" rx="38" ry="36" fill="#1565c0"/><ellipse cx="100" cy="88" rx="30" ry="24" fill="#212121"/><ellipse cx="100" cy="91" rx="24" ry="17" fill="#d0c8b0"/><path d="M66 56 Q50 14 68 6 Q72 28 74 56Z" fill="#212121"/><path d="M134 56 Q150 14 132 6 Q128 28 126 56Z" fill="#212121"/><circle cx="84" cy="76" r="11" fill="#e53935"/><circle cx="116" cy="76" r="11" fill="#e53935"/><circle cx="84" cy="76" r="7" fill="#212121"/><circle cx="116" cy="76" r="7" fill="#212121"/><circle cx="87" cy="73" r="3" fill="white"/><circle cx="119" cy="73" r="3" fill="white"/><circle cx="100" cy="130" r="11" fill="#2196f3" opacity="0.85"/><circle cx="100" cy="130" r="6.5" fill="#82b1ff"/></svg>`,
  garchomp: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="gcg" cx="50%" cy="50%"><stop offset="0%" stop-color="#1a4a8a"/><stop offset="100%" stop-color="#060e22"/></radialGradient></defs><rect width="200" height="220" fill="url(#gcg)"/><path d="M100 88 Q52 63 18 80 Q36 114 74 108 Q90 102 100 88Z" fill="#1a3a78"/><path d="M100 88 Q148 63 182 80 Q164 114 126 108 Q110 102 100 88Z" fill="#1a3a78"/><ellipse cx="100" cy="145" rx="47" ry="54" fill="#1a4a8a"/><ellipse cx="100" cy="155" rx="30" ry="40" fill="#d4a820"/><ellipse cx="100" cy="75" rx="40" ry="37" fill="#1a4a8a"/><path d="M92 42 Q100 16 108 42Z" fill="#e8c830"/><circle cx="83" cy="66" r="12" fill="#f44336"/><circle cx="117" cy="66" r="12" fill="#f44336"/><circle cx="83" cy="66" r="8" fill="#212121"/><circle cx="117" cy="66" r="8" fill="#212121"/><path d="M76 80 Q100 96 124 80 Q120 93 100 100 Q80 93 76 80Z" fill="#0e2255"/><polygon points="84,83 89,97 94,83" fill="white"/><polygon points="97,85 102,101 107,85" fill="white"/><polygon points="110,83 115,97 120,83" fill="white"/></svg>`,
};

function getArt(name) {
  const lower = name.toLowerCase();
  for (const [k,v] of Object.entries(ART)) {
    if (lower.includes(k)) return v;
  }
  return null;
}

// ── CONSTANTS ─────────────────────────────────────────────────────────────────
const TYPES = {
  fire:{c1:"#FF6B00",c2:"#FF9A00",c3:"#FFD000",sym:"🔥",ec:"#FF4500"},
  water:{c1:"#0D47A1",c2:"#1976D2",c3:"#64B5F6",sym:"💧",ec:"#0D47A1"},
  grass:{c1:"#1B5E20",c2:"#2E7D32",c3:"#81C784",sym:"🌿",ec:"#1B5E20"},
  lightning:{c1:"#E65100",c2:"#F57F17",c3:"#FFD600",sym:"⚡",ec:"#E65100"},
  electric:{c1:"#E65100",c2:"#F57F17",c3:"#FFD600",sym:"⚡",ec:"#E65100"},
  psychic:{c1:"#880E4F",c2:"#C2185B",c3:"#F48FB1",sym:"🔮",ec:"#880E4F"},
  fighting:{c1:"#BF360C",c2:"#D84315",c3:"#FF8A65",sym:"👊",ec:"#BF360C"},
  darkness:{c1:"#0D0020",c2:"#311B92",c3:"#9575CD",sym:"🌑",ec:"#0D0020"},
  dark:{c1:"#0D0020",c2:"#311B92",c3:"#9575CD",sym:"🌑",ec:"#0D0020"},
  dragon:{c1:"#1A0060",c2:"#4527A0",c3:"#B39DDB",sym:"🐉",ec:"#1A0060"},
  colorless:{c1:"#546E7A",c2:"#78909C",c3:"#B0BEC5",sym:"⭕",ec:"#546E7A"},
  ghost:{c1:"#1A003A",c2:"#4A148C",c3:"#CE93D8",sym:"👻",ec:"#1A003A"},
  normal:{c1:"#546E7A",c2:"#78909C",c3:"#B0BEC5",sym:"⭕",ec:"#546E7A"},
};

const RARITIES = {
  "Common":{gold:"#A89060",foil:false},
  "Uncommon":{gold:"#A8C8A0",foil:false},
  "Rare":{gold:"#E0C860",foil:true},
  "Rare Holo":{gold:"#E0C860",foil:true},
  "Rare Ultra":{gold:"#E0C860",foil:true},
  "Rare Secret":{gold:"#E0C860",foil:true},
  "Promo":{gold:"#A09080",foil:false},
  "VMAX":{gold:"#FFD700",foil:true},
  "VSTAR":{gold:"#FFD700",foil:true},
  "V":{gold:"#FFD700",foil:true},
  "EX":{gold:"#FFD700",foil:true},
  "GX":{gold:"#FFD700",foil:true},
};

const RARITY_GLOW = {"Common":"transparent","Uncommon":"rgba(180,220,180,0.15)","Rare":"rgba(200,180,50,0.35)","Rare Holo":"rgba(200,150,250,0.45)","Rare Ultra":"rgba(250,150,60,0.55)","Rare Secret":"rgba(250,100,100,0.6)","Promo":"transparent","VMAX":"rgba(255,180,220,0.65)","VSTAR":"rgba(255,200,30,0.75)","V":"rgba(160,160,255,0.5)","EX":"rgba(255,160,80,0.55)","GX":"rgba(180,140,255,0.55)"};

const GRADES = [
  {v:"PSA10",l:"PSA 10 — Gem Mint",color:"#FFD700"},
  {v:"PSA9",l:"PSA 9 — Mint",color:"#C0C0C0"},
  {v:"PSA8",l:"PSA 8 — Near Mint",color:"#CD7F32"},
  {v:"NM",l:"Near Mint (NM)",color:"#22c55e"},
  {v:"LP",l:"Lightly Played (LP)",color:"#84cc16"},
  {v:"MP",l:"Moderately Played (MP)",color:"#f97316"},
  {v:"HP",l:"Heavily Played (HP)",color:"#ef4444"},
  {v:"DMG",l:"Damaged",color:"#6b7280"},
];

const STAT_MAX = {hp:255,atk:200,def:230,spatk:194,spdef:230,spd:200};
const POPULAR = ["Pikachu","Charizard","Mewtwo","Blastoise","Gengar","Eevee","Snorlax","Lugia","Rayquaza","Umbreon","Mew","Lucario"];

const LOCAL_DB = {
  pikachu:[{id:"pika-1",name:"Pikachu VMAX",rarity:"VMAX",set:"Vivid Voltage",series:"Sword & Shield",number:"188/185",price:45,hp:310,type:"lightning",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Volt Tackle","Thunder"],stats:{hp:35,atk:55,def:40,spatk:50,spdef:50,spd:90}},{id:"pika-2",name:"Pikachu V",rarity:"V",set:"Vivid Voltage",series:"Sword & Shield",number:"43/185",price:12,hp:190,type:"lightning",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Thunderbolt","Agility"],stats:{hp:35,atk:55,def:40,spatk:50,spdef:50,spd:90}},{id:"pika-3",name:"Pikachu",rarity:"Rare Holo",set:"Celebrations",series:"Celebrations",number:"005/025",price:22,hp:60,type:"lightning",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Agility","Thunder Shock"],stats:{hp:35,atk:55,def:40,spatk:50,spdef:50,spd:90}},{id:"pika-4",name:"Pikachu GX",rarity:"GX",set:"SM Promos",series:"Sun & Moon",number:"SM247",price:18,hp:160,type:"lightning",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["10M Volt Thunderbolt"],stats:{hp:35,atk:55,def:40,spatk:50,spdef:50,spd:90}},{id:"pika-5",name:"Pikachu",rarity:"Common",set:"Base Set",series:"Classic",number:"58/102",price:8.5,hp:40,type:"lightning",isGoodCard:false,animeGen:"I",appearsInAnime:true,abilities:["Gnaw","Thunder Jolt"],stats:{hp:35,atk:55,def:40,spatk:50,spdef:50,spd:90}}],
  charizard:[{id:"char-1",name:"Charizard VMAX",rarity:"VMAX",set:"Champion's Path",series:"Sword & Shield",number:"074/073",price:180,hp:330,type:"fire",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["G-Max Wildfire","Fire Spin"],stats:{hp:78,atk:84,def:78,spatk:109,spdef:85,spd:100}},{id:"char-2",name:"Charizard VSTAR",rarity:"VSTAR",set:"Brilliant Stars",series:"Sword & Shield",number:"018/172",price:120,hp:280,type:"fire",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Star Blaze","Burning Darkness"],stats:{hp:78,atk:84,def:78,spatk:109,spdef:85,spd:100}},{id:"char-3",name:"Charizard EX",rarity:"EX",set:"Obsidian Flames",series:"Scarlet & Violet",number:"215/197",price:95,hp:330,type:"fire",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Inferno Onrush","Dragon Tail"],stats:{hp:78,atk:84,def:78,spatk:109,spdef:85,spd:100}},{id:"char-4",name:"Charizard",rarity:"Rare Holo",set:"Base Set",series:"Classic",number:"4/102",price:400,hp:120,type:"fire",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Energy Burn","Fire Spin"],stats:{hp:78,atk:84,def:78,spatk:109,spdef:85,spd:100}},{id:"char-5",name:"Charizard GX",rarity:"GX",set:"Hidden Fates",series:"Sun & Moon",number:"SV49/SV94",price:55,hp:250,type:"fire",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Flare Blitz GX","Pillar of Flame"],stats:{hp:78,atk:84,def:78,spatk:109,spdef:85,spd:100}}],
  mewtwo:[{id:"mew2-1",name:"Mewtwo VSTAR",rarity:"VSTAR",set:"Pokemon GO",series:"Sword & Shield",number:"031/078",price:30,hp:270,type:"psychic",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Star Raid","Psydrive"],stats:{hp:106,atk:110,def:90,spatk:154,spdef:90,spd:130}},{id:"mew2-2",name:"Mewtwo EX",rarity:"EX",set:"Next Destinies",series:"Black & White",number:"54/99",price:25,hp:170,type:"psychic",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["X Ball","Psydrive"],stats:{hp:106,atk:110,def:90,spatk:154,spdef:90,spd:130}},{id:"mew2-3",name:"Mewtwo",rarity:"Rare Holo",set:"Base Set",series:"Classic",number:"10/102",price:85,hp:60,type:"psychic",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Barrier","Psyburn"],stats:{hp:106,atk:110,def:90,spatk:154,spdef:90,spd:130}}],
  blastoise:[{id:"blas-1",name:"Blastoise VMAX",rarity:"VMAX",set:"Champion's Path",series:"Sword & Shield",number:"021/073",price:40,hp:340,type:"water",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["G-Max Bombardment","Hydro Pump"],stats:{hp:79,atk:83,def:100,spatk:85,spdef:105,spd:78}},{id:"blas-2",name:"Blastoise EX",rarity:"EX",set:"Evolutions",series:"XY",number:"22/108",price:15,hp:180,type:"water",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Pump Shot","Hydro Pump"],stats:{hp:79,atk:83,def:100,spatk:85,spdef:105,spd:78}},{id:"blas-3",name:"Blastoise",rarity:"Rare Holo",set:"Base Set",series:"Classic",number:"2/102",price:120,hp:100,type:"water",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Rain Dance","Hydro Pump"],stats:{hp:79,atk:83,def:100,spatk:85,spdef:105,spd:78}}],
  gengar:[{id:"geng-1",name:"Gengar VMAX",rarity:"VMAX",set:"Fusion Strike",series:"Sword & Shield",number:"271/264",price:65,hp:310,type:"ghost",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["G-Max Terror","Dark Corridor"],stats:{hp:60,atk:65,def:60,spatk:130,spdef:75,spd:110}},{id:"geng-2",name:"Gengar EX",rarity:"EX",set:"Phantom Forces",series:"XY",number:"34/119",price:20,hp:170,type:"ghost",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Dark Corridor","Phantom Gate"],stats:{hp:60,atk:65,def:60,spatk:130,spdef:75,spd:110}}],
  eevee:[{id:"eeve-1",name:"Eevee VMAX",rarity:"VMAX",set:"Evolving Skies",series:"Sword & Shield",number:"207/203",price:35,hp:260,type:"colorless",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Evolution Inspiration","Flail"],stats:{hp:55,atk:55,def:50,spatk:45,spdef:65,spd:55}},{id:"eeve-2",name:"Eevee GX",rarity:"GX",set:"SM Promos",series:"Sun & Moon",number:"SM151",price:12,hp:170,type:"colorless",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Find a Friend","Last Resort GX"],stats:{hp:55,atk:55,def:50,spatk:45,spdef:65,spd:55}},{id:"eeve-3",name:"Eevee",rarity:"Common",set:"Jungle",series:"Classic",number:"51/64",price:4,hp:50,type:"colorless",isGoodCard:false,animeGen:"I",appearsInAnime:true,abilities:["Tail Wag","Quick Attack"],stats:{hp:55,atk:55,def:50,spatk:45,spdef:65,spd:55}}],
  snorlax:[{id:"snor-1",name:"Snorlax VMAX",rarity:"VMAX",set:"Vivid Voltage",series:"Sword & Shield",number:"141/185",price:22,hp:380,type:"colorless",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["G-Max Fall","Body Slam"],stats:{hp:160,atk:110,def:65,spatk:65,spdef:110,spd:30}},{id:"snor-2",name:"Snorlax V",rarity:"V",set:"Vivid Voltage",series:"Sword & Shield",number:"131/185",price:6,hp:240,type:"colorless",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Tough Luck","Body Slam"],stats:{hp:160,atk:110,def:65,spatk:65,spdef:110,spd:30}}],
  lugia:[{id:"lugi-1",name:"Lugia VSTAR",rarity:"VSTAR",set:"Silver Tempest",series:"Sword & Shield",number:"139/195",price:85,hp:280,type:"psychic",isGoodCard:true,animeGen:"II",appearsInAnime:true,abilities:["Star Gravitation","Aero Ball"],stats:{hp:106,atk:90,def:130,spatk:90,spdef:154,spd:110}},{id:"lugi-2",name:"Lugia V",rarity:"V",set:"Silver Tempest",series:"Sword & Shield",number:"138/195",price:15,hp:230,type:"psychic",isGoodCard:true,animeGen:"II",appearsInAnime:true,abilities:["Summon Archeops","Elemental Blast"],stats:{hp:106,atk:90,def:130,spatk:90,spdef:154,spd:110}},{id:"lugi-3",name:"Lugia",rarity:"Rare Holo",set:"Neo Genesis",series:"Classic",number:"9/111",price:95,hp:90,type:"psychic",isGoodCard:true,animeGen:"II",appearsInAnime:true,abilities:["Psychic","Aeroblast"],stats:{hp:106,atk:90,def:130,spatk:90,spdef:154,spd:110}}],
  rayquaza:[{id:"rayq-1",name:"Rayquaza VMAX",rarity:"VMAX",set:"Evolving Skies",series:"Sword & Shield",number:"217/203",price:110,hp:320,type:"dragon",isGoodCard:true,animeGen:"III",appearsInAnime:true,abilities:["Sky Awakening","Max Burst"],stats:{hp:105,atk:150,def:90,spatk:150,spdef:90,spd:95}},{id:"rayq-2",name:"Rayquaza V",rarity:"V",set:"Evolving Skies",series:"Sword & Shield",number:"110/203",price:20,hp:220,type:"dragon",isGoodCard:true,animeGen:"III",appearsInAnime:true,abilities:["Azure Pulse","Dragon Break"],stats:{hp:105,atk:150,def:90,spatk:150,spdef:90,spd:95}}],
  umbreon:[{id:"umbr-1",name:"Umbreon VMAX",rarity:"VMAX",set:"Evolving Skies",series:"Sword & Shield",number:"215/203",price:90,hp:340,type:"darkness",isGoodCard:true,animeGen:"II",appearsInAnime:true,abilities:["Max Darkness","Undermine"],stats:{hp:95,atk:65,def:110,spatk:60,spdef:130,spd:65}},{id:"umbr-2",name:"Umbreon V",rarity:"V",set:"Evolving Skies",series:"Sword & Shield",number:"94/203",price:18,hp:210,type:"darkness",isGoodCard:true,animeGen:"II",appearsInAnime:true,abilities:["Dark Signal","Mean Look"],stats:{hp:95,atk:65,def:110,spatk:60,spdef:130,spd:65}}],
  mew:[{id:"mew-1",name:"Mew VMAX",rarity:"VMAX",set:"Fusion Strike",series:"Sword & Shield",number:"269/264",price:75,hp:310,type:"psychic",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Genome Hacking","Cross Fusion Strike"],stats:{hp:100,atk:100,def:100,spatk:100,spdef:100,spd:100}},{id:"mew-2",name:"Mew V",rarity:"V",set:"Fusion Strike",series:"Sword & Shield",number:"113/264",price:10,hp:180,type:"psychic",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Mysterious Tail","Power Share"],stats:{hp:100,atk:100,def:100,spatk:100,spdef:100,spd:100}},{id:"mew-3",name:"Mew",rarity:"Rare Secret",set:"Celebrations",series:"Celebrations",number:"011/025",price:30,hp:60,type:"psychic",isGoodCard:true,animeGen:"I",appearsInAnime:true,abilities:["Replace","Psypower"],stats:{hp:100,atk:100,def:100,spatk:100,spdef:100,spd:100}}],
  lucario:[{id:"luca-1",name:"Lucario VSTAR",rarity:"VSTAR",set:"Astral Radiance",series:"Sword & Shield",number:"099/189",price:20,hp:270,type:"fighting",isGoodCard:true,animeGen:"IV",appearsInAnime:true,abilities:["Aura Star","Aura Sphere"],stats:{hp:70,atk:110,def:70,spatk:115,spdef:70,spd:90}},{id:"luca-2",name:"Lucario V",rarity:"V",set:"Astral Radiance",series:"Sword & Shield",number:"098/189",price:8,hp:210,type:"fighting",isGoodCard:true,animeGen:"IV",appearsInAnime:true,abilities:["Metal Claw","Aura Sphere"],stats:{hp:70,atk:110,def:70,spatk:115,spdef:70,spd:90}}],
  garchomp:[{id:"garc-1",name:"Garchomp V",rarity:"V",set:"Lost Origin",series:"Sword & Shield",number:"62/196",price:9,hp:220,type:"dragon",isGoodCard:true,animeGen:"IV",appearsInAnime:true,abilities:["Fast Call","Sand Tomb"],stats:{hp:108,atk:130,def:95,spatk:80,spdef:85,spd:102}},{id:"garc-2",name:"Garchomp",rarity:"Rare Holo",set:"Mysterious Treasures",series:"D&P",number:"9/123",price:15,hp:130,type:"dragon",isGoodCard:true,animeGen:"IV",appearsInAnime:true,abilities:["Dragonbreath","Dragon Claw"],stats:{hp:108,atk:130,def:95,spatk:80,spdef:85,spd:102}}],
};

const ALL_CARDS = Object.values(LOCAL_DB).flat();

// ── GENERATE CARD FROM ANY POKEMON NAME ──────────────────────────────────────
// Maps any Pokemon name to a type using Pokedex knowledge
const POKEMON_TYPES = {
  bulbasaur:"grass",ivysaur:"grass",venusaur:"grass",charmander:"fire",charmeleon:"fire",
  charizard:"fire",squirtle:"water",wartortle:"water",blastoise:"water",caterpie:"grass",
  metapod:"grass",butterfree:"psychic",weedle:"grass",kakuna:"grass",beedrill:"grass",
  pidgey:"colorless",pidgeot:"colorless",rattata:"colorless",raticate:"colorless",
  spearow:"colorless",fearow:"colorless",ekans:"darkness",arbok:"darkness",
  pikachu:"lightning",raichu:"lightning",sandshrew:"fighting",sandslash:"fighting",
  nidoran:"psychic",nidorina:"psychic",nidoqueen:"psychic",nidorino:"psychic",nidoking:"psychic",
  clefairy:"fairy",clefable:"fairy",vulpix:"fire",ninetales:"fire",jigglypuff:"fairy",wigglytuff:"fairy",
  zubat:"darkness",golbat:"darkness",oddish:"grass",gloom:"grass",vileplume:"grass",
  paras:"grass",parasect:"grass",venonat:"grass",venomoth:"grass",diglett:"fighting",dugtrio:"fighting",
  meowth:"colorless",persian:"colorless",psyduck:"water",golduck:"water",mankey:"fighting",primeape:"fighting",
  growlithe:"fire",arcanine:"fire",poliwag:"water",poliwhirl:"water",poliwrath:"water",
  abra:"psychic",kadabra:"psychic",alakazam:"psychic",machop:"fighting",machoke:"fighting",machamp:"fighting",
  bellsprout:"grass",weepinbell:"grass",victreebel:"grass",tentacool:"water",tentacruel:"water",
  geodude:"fighting",graveler:"fighting",golem:"fighting",ponyta:"fire",rapidash:"fire",
  slowpoke:"psychic",slowbro:"psychic",magnemite:"lightning",magneton:"lightning",
  farfetchd:"colorless",doduo:"colorless",dodrio:"colorless",seel:"water",dewgong:"water",
  grimer:"darkness",muk:"darkness",shellder:"water",cloyster:"water",gastly:"ghost",haunter:"ghost",gengar:"ghost",
  onix:"fighting",drowzee:"psychic",hypno:"psychic",krabby:"water",kingler:"water",
  voltorb:"lightning",electrode:"lightning",exeggcute:"grass",exeggutor:"grass",
  cubone:"fighting",marowak:"fighting",hitmonlee:"fighting",hitmonchan:"fighting",lickitung:"colorless",
  koffing:"darkness",weezing:"darkness",rhyhorn:"fighting",rhydon:"fighting",chansey:"colorless",
  tangela:"grass",kangaskhan:"colorless",horsea:"water",seadra:"water",goldeen:"water",seaking:"water",
  staryu:"water",starmie:"psychic",mr_mime:"psychic",scyther:"grass",jynx:"psychic",
  electabuzz:"lightning",magmar:"fire",pinsir:"grass",tauros:"colorless",magikarp:"water",gyarados:"water",
  lapras:"water",ditto:"colorless",eevee:"colorless",vaporeon:"water",jolteon:"lightning",flareon:"fire",
  porygon:"colorless",omanyte:"water",omastar:"water",kabuto:"water",kabutops:"water",aerodactyl:"colorless",
  snorlax:"colorless",articuno:"water",zapdos:"lightning",moltres:"fire",dratini:"dragon",dragonair:"dragon",dragonite:"dragon",
  mewtwo:"psychic",mew:"psychic",
  // Gen 2
  chikorita:"grass",bayleef:"grass",meganium:"grass",cyndaquil:"fire",quilava:"fire",typhlosion:"fire",
  totodile:"water",croconaw:"water",feraligatr:"water",sentret:"colorless",furret:"colorless",
  hoothoot:"colorless",noctowl:"colorless",ledyba:"grass",ledian:"grass",spinarak:"grass",ariados:"grass",
  crobat:"darkness",chinchou:"lightning",lanturn:"lightning",pichu:"lightning",cleffa:"fairy",igglybuff:"fairy",
  togepi:"fairy",togetic:"fairy",natu:"psychic",xatu:"psychic",mareep:"lightning",flaaffy:"lightning",ampharos:"lightning",
  bellossom:"grass",marill:"water",azumarill:"water",sudowoodo:"fighting",politoed:"water",
  hoppip:"grass",skiploom:"grass",jumpluff:"grass",aipom:"colorless",sunkern:"grass",sunflora:"grass",
  yanma:"grass",wooper:"water",quagsire:"water",espeon:"psychic",umbreon:"darkness",murkrow:"darkness",
  slowking:"psychic",misdreavus:"ghost",unown:"psychic",wobbuffet:"psychic",girafarig:"psychic",
  pineco:"grass",forretress:"metal",dunsparce:"colorless",gligar:"fighting",steelix:"metal",
  snubbull:"fairy",granbull:"fairy",qwilfish:"water",scizor:"metal",shuckle:"grass",
  heracross:"fighting",sneasel:"darkness",teddiursa:"colorless",ursaring:"colorless",slugma:"fire",magcargo:"fire",
  swinub:"water",piloswine:"water",corsola:"water",remoraid:"water",octillery:"water",
  delibird:"water",mantine:"water",skarmory:"metal",houndour:"darkness",houndoom:"darkness",
  kingdra:"dragon",phanpy:"fighting",donphan:"fighting",porygon2:"colorless",stantler:"colorless",
  smeargle:"colorless",tyrogue:"fighting",hitmontop:"fighting",smoochum:"psychic",elekid:"lightning",magby:"fire",
  miltank:"colorless",blissey:"colorless",raikou:"lightning",entei:"fire",suicune:"water",
  larvitar:"darkness",pupitar:"darkness",tyranitar:"darkness",lugia:"psychic",ho_oh:"fire",celebi:"grass",
  // Gen 3
  treecko:"grass",grovyle:"grass",sceptile:"grass",torchic:"fire",combusken:"fire",blaziken:"fire",
  mudkip:"water",marshtomp:"water",swampert:"water",ralts:"psychic",kirlia:"psychic",gardevoir:"psychic",
  slakoth:"colorless",vigoroth:"colorless",slaking:"colorless",nincada:"grass",ninjask:"grass",shedinja:"ghost",
  meditite:"fighting",medicham:"fighting",electrike:"lightning",manectric:"lightning",
  plusle:"lightning",minun:"lightning",volbeat:"lightning",illumise:"lightning",
  roselia:"grass",gulpin:"darkness",swalot:"darkness",wailmer:"water",wailord:"water",
  numel:"fire",camerupt:"fire",torkoal:"fire",spoink:"psychic",grumpig:"psychic",
  trapinch:"dragon",vibrava:"dragon",flygon:"dragon",cacnea:"grass",cacturne:"grass",
  swablu:"colorless",altaria:"dragon",zangoose:"colorless",seviper:"darkness",lunatone:"psychic",solrock:"fighting",
  barboach:"water",whiscash:"water",corphish:"water",crawdaunt:"water",baltoy:"psychic",claydol:"psychic",
  lileep:"grass",cradily:"grass",anorith:"fighting",armaldo:"fighting",feebas:"water",milotic:"water",
  castform:"colorless",kecleon:"colorless",shuppet:"ghost",banette:"ghost",duskull:"ghost",dusclops:"ghost",
  tropius:"grass",chimecho:"psychic",absol:"darkness",wynaut:"psychic",snorunt:"water",glalie:"water",
  spheal:"water",sealeo:"water",walrein:"water",clamperl:"water",huntail:"water",gorebyss:"water",
  relicanth:"water",luvdisc:"water",bagon:"dragon",shelgon:"dragon",salamence:"dragon",
  beldum:"metal",metang:"metal",metagross:"metal",regirock:"fighting",regice:"water",registeel:"metal",
  latias:"dragon",latios:"dragon",kyogre:"water",groudon:"fighting",rayquaza:"dragon",
  jirachi:"metal",deoxys:"psychic",
  // Gen 4
  turtwig:"grass",grotle:"grass",torterra:"grass",chimchar:"fire",monferno:"fire",infernape:"fire",
  piplup:"water",prinplup:"water",empoleon:"water",starly:"colorless",staravia:"colorless",staraptor:"colorless",
  bidoof:"colorless",bibarel:"colorless",kricketot:"grass",kricketune:"grass",shinx:"lightning",luxio:"lightning",luxray:"lightning",
  budew:"grass",roserade:"grass",cranidos:"fighting",rampardos:"fighting",shieldon:"metal",bastiodon:"metal",
  burmy:"grass",wormadam:"grass",mothim:"grass",combee:"grass",vespiquen:"grass",pachirisu:"lightning",
  buizel:"water",floatzel:"water",cherubi:"grass",cherrim:"grass",shellos:"water",gastrodon:"water",
  ambipom:"colorless",drifloon:"ghost",drifblim:"ghost",buneary:"colorless",lopunny:"colorless",mismagius:"ghost",
  honchkrow:"darkness",glameow:"colorless",purugly:"colorless",chingling:"psychic",stunky:"darkness",skuntank:"darkness",
  bronzor:"metal",bronzong:"metal",bonsly:"fighting",mime_jr:"psychic",happiny:"colorless",chatot:"colorless",
  spiritomb:"darkness",gible:"dragon",gabite:"dragon",garchomp:"dragon",munchlax:"colorless",riolu:"fighting",lucario:"fighting",
  hippopotas:"fighting",hippowdon:"fighting",skorupi:"darkness",drapion:"darkness",croagunk:"fighting",toxicroak:"fighting",
  carnivine:"grass",finneon:"water",lumineon:"water",mantyke:"water",snover:"water",abomasnow:"water",
  weavile:"darkness",magnezone:"lightning",lickilicky:"colorless",rhyperior:"fighting",tangrowth:"grass",
  electivire:"lightning",magmortar:"fire",togekiss:"fairy",yanmega:"grass",leafeon:"grass",glaceon:"water",
  gliscor:"fighting",mamoswine:"water",porygon_z:"colorless",gallade:"psychic",probopass:"metal",dusknoir:"ghost",
  froslass:"water",rotom:"lightning",uxie:"psychic",mesprit:"psychic",azelf:"psychic",
  dialga:"metal",palkia:"dragon",heatran:"fire",regigigas:"colorless",giratina:"dragon",
  cresselia:"psychic",phione:"water",manaphy:"water",darkrai:"darkness",shaymin:"grass",arceus:"colorless",
  // Gen 5
  victini:"psychic",snivy:"grass",servine:"grass",serperior:"grass",tepig:"fire",pignite:"fire",emboar:"fire",
  oshawott:"water",dewott:"water",samurott:"water",patrat:"colorless",watchog:"colorless",
  lillipup:"colorless",herdier:"colorless",stoutland:"colorless",purrloin:"darkness",liepard:"darkness",
  pansage:"grass",simisage:"grass",pansear:"fire",simisear:"fire",panpour:"water",simipour:"water",
  munna:"psychic",musharna:"psychic",pidove:"colorless",tranquill:"colorless",unfezant:"colorless",
  blitzle:"lightning",zebstrika:"lightning",roggenrola:"fighting",boldore:"fighting",gigalith:"fighting",
  woobat:"psychic",swoobat:"psychic",drilbur:"metal",excadrill:"metal",audino:"colorless",timburr:"fighting",
  gurdurr:"fighting",conkeldurr:"fighting",tympole:"water",palpitoad:"water",seismitoad:"water",
  throh:"fighting",sawk:"fighting",sewaddle:"grass",swadloon:"grass",leavanny:"grass",
  venipede:"grass",whirlipede:"grass",scolipede:"grass",cottonee:"grass",whimsicott:"grass",
  petilil:"grass",lilligant:"grass",basculin:"water",sandile:"darkness",krokorok:"darkness",krookodile:"darkness",
  darumaka:"fire",darmanitan:"fire",maractus:"grass",dwebble:"fighting",crustle:"fighting",
  scraggy:"darkness",scrafty:"darkness",sigilyph:"psychic",yamask:"ghost",cofagrigus:"ghost",
  tirtouga:"water",carracosta:"water",archen:"colorless",archeops:"colorless",trubbish:"darkness",garbodor:"darkness",
  zorua:"darkness",zoroark:"darkness",minccino:"colorless",cinccino:"colorless",gothita:"psychic",gothorita:"psychic",gothitelle:"psychic",
  solosis:"psychic",duosion:"psychic",reuniclus:"psychic",ducklett:"water",swanna:"water",
  vanillite:"water",vanillish:"water",vanilluxe:"water",deerling:"grass",sawsbuck:"grass",
  emolga:"lightning",karrablast:"grass",escavalier:"metal",foongus:"grass",amoonguss:"grass",
  frillish:"water",jellicent:"water",alomomola:"water",joltik:"lightning",galvantula:"lightning",
  ferroseed:"metal",ferrothorn:"metal",klink:"metal",klang:"metal",klinklang:"metal",
  tynamo:"lightning",eelektrik:"lightning",eelektross:"lightning",elgyem:"psychic",beheeyem:"psychic",
  litwick:"fire",lampent:"fire",chandelure:"fire",axew:"dragon",fraxure:"dragon",haxorus:"dragon",
  cubchoo:"water",beartic:"water",cryogonal:"water",shelmet:"grass",accelgor:"grass",
  stunfisk:"lightning",mienfoo:"fighting",mienshao:"fighting",druddigon:"dragon",golett:"ghost",golurk:"ghost",
  pawniard:"darkness",bisharp:"darkness",bouffalant:"colorless",rufflet:"colorless",braviary:"colorless",
  vullaby:"darkness",mandibuzz:"darkness",heatmor:"fire",durant:"metal",deino:"dragon",zweilous:"dragon",hydreigon:"dragon",
  larvesta:"fire",volcarona:"fire",cobalion:"metal",terrakion:"fighting",virizion:"grass",
  tornadus:"colorless",thundurus:"lightning",reshiram:"fire",zekrom:"lightning",landorus:"fighting",
  kyurem:"dragon",keldeo:"water",meloetta:"psychic",genesect:"metal",
  // Gen 6
  chespin:"grass",quilladin:"grass",chesnaught:"grass",fennekin:"fire",braixen:"fire",delphox:"fire",
  froakie:"water",frogadier:"water",greninja:"water",bunnelby:"colorless",diggersby:"colorless",
  fletchling:"fire",fletchinder:"fire",talonflame:"fire",scatterbug:"grass",spewpa:"grass",vivillon:"grass",
  litleo:"fire",pyroar:"fire",flabebe:"fairy",floette:"fairy",florges:"fairy",
  skiddo:"grass",gogoat:"grass",pancham:"fighting",pangoro:"fighting",furfrou:"colorless",
  espurr:"psychic",meowstic:"psychic",honedge:"metal",doublade:"metal",aegislash:"metal",
  spritzee:"fairy",aromatisse:"fairy",swirlix:"fairy",slurpuff:"fairy",inkay:"darkness",malamar:"darkness",
  binacle:"water",barbaracle:"water",skrelp:"water",dragalge:"dragon",clauncher:"water",clawitzer:"water",
  helioptile:"lightning",heliolisk:"lightning",tyrunt:"fighting",tyrantrum:"dragon",amaura:"water",aurorus:"water",
  sylveon:"fairy",hawlucha:"fighting",dedenne:"lightning",carbink:"fairy",goomy:"dragon",sliggoo:"dragon",goodra:"dragon",
  klefki:"metal",phantump:"ghost",trevenant:"ghost",pumpkaboo:"ghost",gourgeist:"ghost",bergmite:"water",avalugg:"water",
  noibat:"dragon",noivern:"dragon",xerneas:"fairy",yveltal:"darkness",zygarde:"dragon",diancie:"fairy",hoopa:"psychic",volcanion:"fire",
  // Gen 7
  rowlet:"grass",dartrix:"grass",decidueye:"grass",litten:"fire",torracat:"fire",incineroar:"fire",
  popplio:"water",brionne:"water",primarina:"water",pikipek:"colorless",trumbeak:"colorless",toucannon:"colorless",
  yungoos:"colorless",gumshoos:"colorless",grubbin:"grass",charjabug:"lightning",vikavolt:"lightning",
  crabrawler:"fighting",crabominable:"fighting",oricorio:"fire",cutiefly:"fairy",ribombee:"fairy",
  rockruff:"colorless",lycanroc:"colorless",wishiwashi:"water",mareanie:"water",toxapex:"water",
  mudbray:"fighting",mudsdale:"fighting",dewpider:"water",araquanid:"water",fomantis:"grass",lurantis:"grass",
  morelull:"grass",shiinotic:"grass",salandit:"fire",salazzle:"fire",stufful:"fighting",bewear:"fighting",
  bounsweet:"grass",steenee:"grass",tsareena:"grass",comfey:"grass",oranguru:"psychic",passimian:"fighting",
  wimpod:"water",golisopod:"water",sandygast:"ghost",palossand:"ghost",pyukumuku:"water",type_null:"colorless",silvally:"colorless",
  minior:"fighting",komala:"colorless",turtonator:"fire",togedemaru:"lightning",mimikyu:"ghost",
  bruxish:"psychic",drampa:"dragon",dhelmise:"ghost",jangmo_o:"dragon",hakamo_o:"dragon",kommo_o:"dragon",
  tapu_koko:"lightning",tapu_lele:"psychic",tapu_bulu:"grass",tapu_fini:"water",
  cosmog:"psychic",cosmoem:"psychic",solgaleo:"psychic",lunala:"psychic",nihilego:"psychic",
  buzzwole:"fighting",pheromosa:"fighting",xurkitree:"lightning",celesteela:"metal",kartana:"metal",
  guzzlord:"darkness",necrozma:"psychic",magearna:"metal",marshadow:"fighting",poipole:"dragon",naganadel:"dragon",
  stakataka:"metal",blacephalon:"fire",zeraora:"lightning",
  // Gen 8
  grookey:"grass",thwackey:"grass",rillaboom:"grass",scorbunny:"fire",raboot:"fire",cinderace:"fire",
  sobble:"water",drizzile:"water",inteleon:"water",skwovet:"colorless",greedent:"colorless",
  rookidee:"colorless",corvisquire:"colorless",corviknight:"metal",blipbug:"grass",dottler:"grass",orbeetle:"grass",
  nickit:"darkness",thievul:"darkness",gossifleur:"grass",eldegoss:"grass",wooloo:"colorless",dubwool:"colorless",
  chewtle:"water",drednaw:"water",yamper:"lightning",boltund:"lightning",rolycoly:"fire",carkol:"fire",coalossal:"fire",
  applin:"dragon",flapple:"dragon",appletun:"dragon",silicobra:"fighting",sandaconda:"fighting",
  cramorant:"water",arrokuda:"water",barraskewda:"water",toxel:"lightning",toxtricity:"lightning",
  sizzlipede:"fire",centiskorch:"fire",clobbopus:"fighting",grapploct:"fighting",sinistea:"ghost",polteageist:"ghost",
  hatenna:"psychic",hattrem:"psychic",hatterene:"psychic",impidimp:"darkness",morgrem:"darkness",grimmsnarl:"darkness",
  obstagoon:"darkness",perrserker:"metal",cursola:"ghost",sirfetchd:"fighting",mr_rime:"psychic",runerigus:"ghost",
  milcery:"fairy",alcremie:"fairy",falinks:"fighting",pincurchin:"lightning",snom:"water",frosmoth:"water",
  stonjourner:"fighting",eiscue:"water",indeedee:"psychic",morpeko:"lightning",cufant:"metal",copperajah:"metal",
  dracozolt:"lightning",arctozolt:"lightning",dracovish:"water",arctovish:"water",duraludon:"dragon",
  dreepy:"ghost",drakloak:"ghost",dragapult:"ghost",zacian:"fairy",zamazenta:"fighting",eternatus:"darkness",
  kubfu:"fighting",urshifu:"fighting",zarude:"darkness",regieleki:"lightning",regidrago:"dragon",
  glastrier:"water",spectrier:"ghost",calyrex:"psychic",enamorus:"fairy",
  // Gen 9
  sprigatito:"grass",floragato:"grass",meowscarada:"grass",fuecoco:"fire",crocalor:"fire",skeledirge:"fire",
  quaxly:"water",quaxwell:"water",quaquaval:"water",lechonk:"colorless",oinkologne:"colorless",
  tarountula:"grass",spidops:"grass",nymble:"grass",lokix:"darkness",pawmi:"lightning",pawmo:"lightning",pawmot:"lightning",
  tandemaus:"colorless",maushold:"colorless",fidough:"fairy",dachsbun:"fairy",smoliv:"grass",dolliv:"grass",arboliva:"grass",
  squawkabilly:"colorless",nacli:"fighting",naclstack:"fighting",garganacl:"fighting",charcadet:"fire",armarouge:"fire",ceruledge:"fire",
  tadbulb:"lightning",bellibolt:"lightning",wattrel:"lightning",kilowattrel:"lightning",maschiff:"darkness",mabosstiff:"darkness",
  shroodle:"darkness",grafaiai:"darkness",bramblin:"grass",brambleghast:"ghost",toedscool:"grass",toedscruel:"grass",
  klawf:"fighting",capsakid:"grass",scovillain:"grass",rellor:"grass",rabsca:"psychic",
  flittle:"psychic",espathra:"psychic",tinkatink:"fairy",tinkatuff:"fairy",tinkaton:"fairy",
  wiglett:"water",wugtrio:"water",bombirdier:"darkness",finizen:"water",palafin:"water",
  varoom:"metal",revavroom:"metal",cyclizar:"dragon",orthworm:"metal",glimmet:"fighting",glimmora:"fighting",
  greavard:"ghost",houndstone:"ghost",flamigo:"fighting",cetoddle:"water",cetitan:"water",
  veluza:"water",dondozo:"water",tatsugiri:"dragon",annihilape:"fighting",clodsire:"darkness",
  farigiraf:"psychic",dudunsparce:"colorless",kingambit:"darkness",great_tusk:"fighting",scream_tail:"fairy",
  brute_bonnet:"grass",flutter_mane:"fairy",slither_wing:"fighting",sandy_shocks:"lightning",iron_treads:"metal",
  iron_bundle:"water",iron_hands:"fighting",iron_jugulis:"darkness",iron_moth:"fire",iron_thorns:"lightning",
  frigibax:"dragon",arctibax:"dragon",baxcalibur:"dragon",gimmighoul:"ghost",gholdengo:"metal",
  wo_chien:"grass",chien_pao:"darkness",ting_lu:"darkness",chi_yu:"fire",
  roaring_moon:"dragon",iron_valiant:"fairy",koraidon:"fighting",miraidon:"dragon",
  walking_wake:"water",iron_leaves:"grass",okidogi:"fighting",munkidori:"psychic",fezandipiti:"fairy",
  ogerpon:"grass",gouging_fire:"fire",raging_bolt:"lightning",iron_boulder:"psychic",iron_crown:"psychic",
  terapagos:"colorless",pecharunt:"darkness",
};

function getPokemonType(name) {
  const key = name.toLowerCase().replace(/[^a-z]/g, "_").replace(/__+/g,"_");
  return POKEMON_TYPES[key] || POKEMON_TYPES[name.toLowerCase()] || "colorless";
}

// Generate a realistic card for any Pokemon not in local DB
function generateCard(pokeName, rarity = null) {
  const name = pokeName.trim();
  const type = getPokemonType(name);
  const rarities = ["Common","Uncommon","Rare","Rare Holo","V","EX","GX","VMAX","VSTAR"];
  const r = rarity || rarities[Math.floor(Math.random() * 5)]; // bias toward common
  const hpMap = {"Common":60,"Uncommon":90,"Rare":110,"Rare Holo":130,"V":200,"EX":180,"GX":190,"VMAX":310,"VSTAR":260};
  const priceMap = {"Common":1.5,"Uncommon":3,"Rare":8,"Rare Holo":15,"V":12,"EX":20,"GX":18,"VMAX":45,"VSTAR":35};
  const hp = (hpMap[r]||100) + Math.floor(Math.random()*40) - 20;
  const price = ((priceMap[r]||5) * (0.7 + Math.random()*0.8)).toFixed(2);
  const sets = ["Scarlet & Violet","Obsidian Flames","Paldea Evolved","151","Paradox Rift","Temporal Forces","Twilight Masquerade","Stellar Crown","Surging Sparks"];
  const set = sets[Math.floor(Math.random()*sets.length)];
  const num = `${Math.floor(Math.random()*200)+1}/200`;
  const abilityNames = {
    fire:["Flare Blitz","Fire Blast","Heat Wave","Inferno"],
    water:["Hydro Pump","Surf","Aqua Tail","Waterfall"],
    grass:["Solar Beam","Leaf Storm","Energy Ball","Petal Dance"],
    lightning:["Thunderbolt","Thunder","Volt Switch","Wild Charge"],
    psychic:["Psybeam","Psychic","Future Sight","Calm Mind"],
    fighting:["Close Combat","Aura Sphere","Dynamic Punch","Focus Blast"],
    darkness:["Dark Pulse","Night Slash","Crunch","Shadow Ball"],
    ghost:["Shadow Ball","Hex","Night Shade","Shadow Punch"],
    dragon:["Dragon Pulse","Draco Meteor","Dragon Claw","Outrage"],
    colorless:["Quick Attack","Body Slam","Tackle","Hyper Beam"],
    fairy:["Moonblast","Dazzling Gleam","Play Rough","Disarming Voice"],
    metal:["Flash Cannon","Iron Head","Metal Claw","Gyro Ball"],
  };
  const abs = abilityNames[type] || abilityNames.colorless;
  const ab1 = abs[Math.floor(Math.random()*abs.length)];
  const ab2 = abs.filter(a=>a!==ab1)[Math.floor(Math.random()*(abs.length-1))];
  return {
    id: `gen-${name.toLowerCase().replace(/\s/g,"-")}-${r.toLowerCase().replace(/\s/g,"-")}`,
    name: `${name}${r==="V"?" V":r==="VMAX"?" VMAX":r==="VSTAR"?" VSTAR":r==="EX"?" EX":r==="GX"?" GX":""}`,
    rarity: r, set, series:"Scarlet & Violet", number:num,
    price: parseFloat(price), hp: Math.max(40, hp), type,
    isGoodCard: ["V","VMAX","VSTAR","EX","GX","Rare Holo","Rare Ultra"].includes(r),
    animeGen:"?", appearsInAnime:false,
    abilities:[ab1, ab2],
    stats:{ hp:50+Math.floor(Math.random()*80), atk:50+Math.floor(Math.random()*80), def:40+Math.floor(Math.random()*70), spatk:40+Math.floor(Math.random()*90), spdef:40+Math.floor(Math.random()*70), spd:30+Math.floor(Math.random()*100) },
    _generated: true,
  };
}

function searchCards(q, filters = {}) {
  const query = q.toLowerCase().trim();
  if (!query) {
    let all = ALL_CARDS;
    if (filters.rarity) all = all.filter(c => c.rarity === filters.rarity);
    if (filters.type)   all = all.filter(c => c.type === filters.type);
    if (filters.priceMin) all = all.filter(c => c.price >= Number(filters.priceMin));
    if (filters.priceMax) all = all.filter(c => c.price <= Number(filters.priceMax));
    if (filters.sort === "price_asc")  all = [...all].sort((a,b)=>a.price-b.price);
    if (filters.sort === "price_desc") all = [...all].sort((a,b)=>b.price-a.price);
    if (filters.sort === "name") all = [...all].sort((a,b)=>a.name.localeCompare(b.name));
    return all;
  }

  // 1. Search local DB first
  const key = Object.keys(LOCAL_DB).find(k => query.includes(k) || k.includes(query));
  let results = key ? LOCAL_DB[key] : ALL_CARDS.filter(c => c.name.toLowerCase().includes(query));

  // 2. If nothing found locally, generate cards for that Pokemon
  if (results.length === 0) {
    const pokeName = query.split(" ").map(w => w.charAt(0).toUpperCase()+w.slice(1)).join(" ");
    results = [
      generateCard(pokeName,"Common"),
      generateCard(pokeName,"Rare Holo"),
      generateCard(pokeName,"V"),
      generateCard(pokeName,"VMAX"),
      generateCard(pokeName,"EX"),
    ];
  }

  if (filters.rarity) results = results.filter(c => c.rarity === filters.rarity);
  if (filters.type)   results = results.filter(c => c.type === filters.type);
  if (filters.priceMin) results = results.filter(c => c.price >= Number(filters.priceMin));
  if (filters.priceMax) results = results.filter(c => c.price <= Number(filters.priceMax));
  if (filters.sort === "price_asc")  results = [...results].sort((a,b)=>a.price-b.price);
  if (filters.sort === "price_desc") results = [...results].sort((a,b)=>b.price-a.price);
  if (filters.sort === "name") results = [...results].sort((a,b)=>a.name.localeCompare(b.name));
  return results;
}

// ── ENERGY SYMBOL ─────────────────────────────────────────────────────────────
const ENERGY_COLORS = {
  fire:"#FF6B00",water:"#0066CC",grass:"#228B22",lightning:"#FFD700",
  electric:"#FFD700",psychic:"#FF1493",fighting:"#CC4411",darkness:"#443355",
  dark:"#443355",dragon:"#6633CC",colorless:"#AAAAAA",ghost:"#6622AA",
  normal:"#AAAAAA",metal:"#778899",fairy:"#FF66AA",
};

function EnergySymbol({ type, size=14 }) {
  const c = ENERGY_COLORS[type] || "#888";
  const inner = type==="lightning"?"#886600":type==="fire"?"#882200":type==="water"?"#003399":type==="grass"?"#004400":type==="psychic"?"#880033":"#333";
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}>
      <defs>
        <radialGradient id={`eg${type}`} cx="38%" cy="35%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.5)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0.1)"/>
        </radialGradient>
      </defs>
      <circle cx="10" cy="10" r="9.5" fill={c} stroke="rgba(0,0,0,0.55)" strokeWidth="1"/>
      <circle cx="10" cy="10" r="9.5" fill={`url(#eg${type})`}/>
      <circle cx="10" cy="10" r="6" fill={inner} opacity="0.35"/>
      <circle cx="7" cy="7" r="3.5" fill="rgba(255,255,255,0.3)"/>
    </svg>
  );
}

// ── TYPE BACKGROUND CONFIGS (faithful to real TCG per-type colors) ────────────
const TYPE_CARD_BG = {
  fire:      {top:"#FF9922",mid:"#FF6600",bot:"#CC3300",inner:"#FFAA33"},
  water:     {top:"#55BBFF",mid:"#1177CC",bot:"#004499",inner:"#66CCFF"},
  grass:     {top:"#55CC55",mid:"#228833",bot:"#115522",inner:"#77DD77"},
  lightning: {top:"#FFE033",mid:"#FFB800",bot:"#CC8800",inner:"#FFEE66"},
  electric:  {top:"#FFE033",mid:"#FFB800",bot:"#CC8800",inner:"#FFEE66"},
  psychic:   {top:"#FF66AA",mid:"#CC1177",bot:"#880044",inner:"#FF99BB"},
  fighting:  {top:"#EE8844",mid:"#CC4422",bot:"#993311",inner:"#FFAA77"},
  darkness:  {top:"#6655AA",mid:"#332266",bot:"#110033",inner:"#9977CC"},
  dark:      {top:"#6655AA",mid:"#332266",bot:"#110033",inner:"#9977CC"},
  dragon:    {top:"#9966FF",mid:"#5522CC",bot:"#220088",inner:"#BB88FF"},
  colorless: {top:"#CCCCCC",mid:"#999999",bot:"#666666",inner:"#EEEEEE"},
  ghost:     {top:"#9966BB",mid:"#552288",bot:"#220044",inner:"#CC99EE"},
  normal:    {top:"#CCCCCC",mid:"#999999",bot:"#666666",inner:"#EEEEEE"},
  metal:     {top:"#AABBCC",mid:"#778899",bot:"#445566",inner:"#CCDDE8"},
  fairy:     {top:"#FF99CC",mid:"#DD4488",bot:"#AA1155",inner:"#FFBBDD"},
};

// ── ULTRA-FAITHFUL TCG CARD REPLICA ──────────────────────────────────────────
function TCGCard({ card, large = false }) {
  const T = TYPES[card.type] || TYPES.colorless;
  const R = RARITIES[card.rarity] || RARITIES["Common"];
  const art = getArt(card.name);
  const bg = TYPE_CARD_BG[card.type] || TYPE_CARD_BG.colorless;

  const W = large ? 245 : 152;
  const H = Math.round(W * 1.4);

  const isVMAX = card.rarity==="VMAX";
  const isVSTAR= card.rarity==="VSTAR";
  const isEX   = card.rarity==="EX";
  const isGX   = card.rarity==="GX";
  const isV    = card.rarity==="V";
  const isSpecial = isV||isVMAX||isVSTAR||isEX||isGX;

  const badgeBg = isVMAX?"linear-gradient(135deg,#CC0055,#FF0088)":
                  isVSTAR?"linear-gradient(135deg,#996600,#FFD700)":
                  isEX?"linear-gradient(135deg,#CC3300,#FF6600)":
                  isGX?"linear-gradient(135deg,#5500BB,#9944FF)":
                  isV?"linear-gradient(135deg,#0033AA,#3366FF)":"";

  return (
    <div style={{
      width:W, height:H,
      borderRadius: large?17:11,
      position:"relative",
      flexShrink:0,
      fontFamily:"'Gill Sans MT','Gill Sans','Trebuchet MS',sans-serif",
      // Authentic golden outer frame
      background:`linear-gradient(145deg,#FFE566 0%,#FFD700 15%,#FFF8C0 35%,#E8B800 55%,#FFC200 70%,#FFE566 85%,#C89600 100%)`,
      boxShadow: R.foil
        ? `0 0 ${large?32:16}px ${R.gold}CC,0 ${large?10:5}px ${large?32:16}px rgba(0,0,0,0.9),inset 0 1px 0 rgba(255,255,255,0.6)`
        : `0 ${large?6:3}px ${large?18:9}px rgba(0,0,0,0.75),inset 0 1px 0 rgba(255,255,255,0.4)`,
      overflow:"hidden",
    }}>

      {/* Rainbow holo shimmer — layered like real foil cards */}
      {R.foil && (
        <>
          <div style={{position:"absolute",inset:0,zIndex:50,pointerEvents:"none",borderRadius:large?17:11,
            background:"linear-gradient(110deg,rgba(255,0,0,0.07) 0%,rgba(255,165,0,0.07) 12%,rgba(255,255,0,0.07) 24%,rgba(0,255,0,0.06) 36%,rgba(0,200,255,0.07) 50%,rgba(0,0,255,0.07) 62%,rgba(128,0,255,0.07) 74%,rgba(255,0,200,0.07) 86%,rgba(255,0,0,0.07) 100%)",
            mixBlendMode:"screen"}}/>
          <div style={{position:"absolute",inset:0,zIndex:51,pointerEvents:"none",borderRadius:large?17:11,
            background:"linear-gradient(40deg,rgba(255,255,255,0.14) 0%,transparent 30%,rgba(255,255,255,0.09) 50%,transparent 70%,rgba(255,255,255,0.14) 100%)"}}/>
        </>
      )}

      {/* Inner body */}
      <div style={{
        position:"absolute",
        top:large?6:4, left:large?6:4, right:large?6:4, bottom:large?6:4,
        borderRadius:large?13:8,
        overflow:"hidden",
        background:`linear-gradient(175deg, ${bg.inner} 0%, ${bg.top} 18%, ${bg.mid} 55%, ${bg.bot} 100%)`,
      }}>

        {/* Subtle paper texture */}
        <div style={{position:"absolute",inset:0,zIndex:1,pointerEvents:"none",opacity:0.04,
          backgroundImage:"repeating-linear-gradient(0deg,rgba(0,0,0,1) 0px,transparent 1px,transparent 3px,rgba(0,0,0,1) 3px),repeating-linear-gradient(90deg,rgba(0,0,0,1) 0px,transparent 1px,transparent 3px,rgba(0,0,0,1) 3px)"}}/>

        {/* ── TOP BAR: stage + name + HP + energy ── */}
        <div style={{position:"relative",zIndex:3,
          padding:large?"7px 10px 5px":"4px 6px 3px",
          background:"linear-gradient(180deg,rgba(0,0,0,0.6) 0%,rgba(0,0,0,0.15) 100%)",
          display:"flex",alignItems:"center",justifyContent:"space-between"}}>

          {/* Left: stage badge + name */}
          <div style={{display:"flex",alignItems:"center",gap:large?5:3,minWidth:0,flex:1}}>
            {isSpecial ? (
              <div style={{background:badgeBg,color:"#fff",fontWeight:900,
                fontSize:large?11:7,borderRadius:large?4:3,padding:large?"2px 7px":"1px 4px",
                flexShrink:0,textShadow:"0 1px 2px rgba(0,0,0,0.6)",
                border:"1px solid rgba(255,255,255,0.35)",letterSpacing:0.5}}>
                {card.rarity}
              </div>
            ) : (
              <div style={{background:"rgba(255,255,255,0.22)",color:"rgba(255,255,255,0.9)",
                fontSize:large?8:5,borderRadius:large?3:2,padding:large?"1px 6px":"0.5px 3.5px",
                flexShrink:0,border:"1px solid rgba(255,255,255,0.25)",fontWeight:600}}>
                Basic
              </div>
            )}
            <span style={{color:"#fff",fontWeight:900,fontSize:large?16:10,
              textShadow:"1px 1px 0 rgba(0,0,0,0.9),2px 2px 5px rgba(0,0,0,0.7)",
              whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",
              letterSpacing:large?-0.5:-0.3,flex:1}}>
              {card.name}
            </span>
          </div>

          {/* Right: HP + energy */}
          <div style={{display:"flex",alignItems:"center",gap:large?3:1.5,flexShrink:0,marginLeft:large?8:4}}>
            <span style={{color:"rgba(255,255,255,0.8)",fontSize:large?8:5,fontWeight:700,letterSpacing:1}}>HP</span>
            <span style={{color:"#fff",fontWeight:900,fontSize:large?22:14,
              textShadow:"1px 1px 0 rgba(0,0,0,0.9),2px 2px 6px rgba(0,0,0,0.7)",lineHeight:1}}>
              {card.hp}
            </span>
            <EnergySymbol type={card.type} size={large?19:12}/>
          </div>
        </div>

        {/* ── ILLUSTRATION BOX ── */}
        <div style={{position:"relative",zIndex:3,
          margin:large?"3px 8px 3px":"2px 5px 2px",
          borderRadius:large?8:5,
          overflow:"hidden",
          height:large?Math.round(H*0.42):Math.round(H*0.41),
          background:`linear-gradient(160deg,${bg.inner}ee 0%,${bg.top}cc 40%,${bg.mid}99 100%)`,
          border:large?"2.5px solid rgba(255,255,255,0.55)":"1.5px solid rgba(255,255,255,0.45)",
          boxShadow:"inset 0 2px 10px rgba(0,0,0,0.35),inset 0 -2px 8px rgba(0,0,0,0.2)"}}>

          {art
            ? <div style={{width:"100%",height:"100%"}} dangerouslySetInnerHTML={{__html:art}}/>
            : <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",
                justifyContent:"center",fontSize:large?60:38,
                filter:"drop-shadow(0 4px 14px rgba(0,0,0,0.6))"}}>{T.sym}</div>
          }

          {/* Art bottom strip */}
          <div style={{position:"absolute",bottom:0,left:0,right:0,
            background:"linear-gradient(to top,rgba(0,0,0,0.72),transparent)",
            padding:large?"3px 8px 3px":"1.5px 5px 2px",
            display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
            <span style={{color:"rgba(255,255,255,0.65)",fontSize:large?7:4.5,fontStyle:"italic"}}>{card.set}</span>
            <span style={{color:"rgba(255,255,255,0.65)",fontSize:large?7:4.5}}>{card.number}</span>
          </div>

          {/* Price badge */}
          <div style={{position:"absolute",top:large?5:3,right:large?5:3,zIndex:5,
            background:"rgba(0,0,0,0.85)",border:`1px solid ${R.gold}99`,
            borderRadius:large?5:3,padding:large?"3px 8px":"1.5px 4.5px",
            fontSize:large?11:7,fontWeight:900,color:R.gold,
            boxShadow:`0 0 8px ${R.gold}44`}}>
            ${card.price.toFixed(2)}
          </div>
        </div>

        {/* ── TYPE/SPECIES ROW ── */}
        <div style={{position:"relative",zIndex:3,
          padding:large?"2px 10px 2px":"1px 6px 1px",
          display:"flex",justifyContent:"space-between",alignItems:"center",
          background:"rgba(0,0,0,0.2)"}}>
          <div style={{display:"flex",alignItems:"center",gap:large?5:3}}>
            <EnergySymbol type={card.type} size={large?12:7.5}/>
            <span style={{color:"rgba(255,255,255,0.9)",fontSize:large?8:5,
              fontWeight:700,textTransform:"uppercase",letterSpacing:0.8}}>
              {card.type}
            </span>
          </div>
          {!isSpecial && (
            <span style={{color:R.gold,fontSize:large?7.5:4.5,fontWeight:800,letterSpacing:0.5}}>
              {card.rarity}
            </span>
          )}
        </div>

        {/* ── ATTACK 1 ── */}
        {card.abilities?.[0] && (
          <div style={{position:"relative",zIndex:3,
            borderTop:"1px solid rgba(255,255,255,0.28)",
            padding:large?"5px 9px 4px":"3px 5px 2.5px",
            background:"rgba(0,0,0,0.32)"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:large?4:2.5}}>
                <div style={{display:"flex",gap:large?2:1.5,alignItems:"center"}}>
                  <EnergySymbol type={card.type} size={large?14:8.5}/>
                  <EnergySymbol type={card.type} size={large?14:8.5}/>
                </div>
                <span style={{color:"#fff",fontWeight:700,fontSize:large?12.5:8,
                  textShadow:"0 1px 3px rgba(0,0,0,0.9)",letterSpacing:0.2}}>
                  {card.abilities[0]}
                </span>
              </div>
              <span style={{color:"#fff",fontWeight:900,fontSize:large?17:11,
                textShadow:"0 1px 4px rgba(0,0,0,0.9)",
                fontFamily:"'Arial Black','Arial',sans-serif"}}>
                {Math.round(card.hp*0.35)}
              </span>
            </div>
            {large && (
              <p style={{margin:"3px 0 0",color:"rgba(255,255,255,0.6)",fontSize:8.5,
                fontStyle:"italic",lineHeight:1.35,paddingLeft:32}}>
                {card.abilities[0].includes("Tackle")?"This Pokémon also does 10 damage to itself.":
                 card.abilities[0].includes("Spin")?"Discard 2 Energy attached to this Pokémon.":
                 card.abilities[0].includes("Burn")?"Change all Energy attached to all Pokémon to Fire Energy.":
                 card.abilities[0].includes("Dance")?"Once during your turn, you may search your deck for a Water Energy and attach it to 1 of your Pokémon.":
                 `This attack does ${Math.round(card.hp*0.35)} damage.`}
              </p>
            )}
          </div>
        )}

        {/* ── ATTACK 2 ── */}
        {card.abilities?.[1] && (
          <div style={{position:"relative",zIndex:3,
            borderTop:"1px solid rgba(255,255,255,0.2)",
            padding:large?"4px 9px":"2.5px 5px",
            background:"rgba(0,0,0,0.25)"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:large?4:2.5}}>
                <div style={{display:"flex",gap:large?2:1.5,alignItems:"center"}}>
                  <EnergySymbol type={card.type} size={large?14:8.5}/>
                  <EnergySymbol type={card.type} size={large?14:8.5}/>
                  <EnergySymbol type={card.type} size={large?14:8.5}/>
                </div>
                <span style={{color:"#fff",fontWeight:700,fontSize:large?12.5:8,
                  textShadow:"0 1px 3px rgba(0,0,0,0.9)",letterSpacing:0.2}}>
                  {card.abilities[1]}
                </span>
              </div>
              <span style={{color:"#fff",fontWeight:900,fontSize:large?17:11,
                textShadow:"0 1px 4px rgba(0,0,0,0.9)",
                fontFamily:"'Arial Black','Arial',sans-serif"}}>
                {Math.round(card.hp*0.58)}
              </span>
            </div>
          </div>
        )}

        {/* ── WEAKNESS / RESISTANCE / RETREAT ── */}
        <div style={{position:"relative",zIndex:3,
          borderTop:"1px solid rgba(255,255,255,0.25)",
          display:"flex",alignItems:"stretch",
          background:"rgba(0,0,0,0.4)"}}>
          {[
            {label:"Weakness", short:"W", val:<div style={{display:"flex",alignItems:"center",gap:2}}><EnergySymbol type="fire" size={large?10:6.5}/><span>×2</span></div>},
            {label:"Resistance", short:"R", val:"-30"},
            {label:"Retreat Cost", short:"Ret.", val:<div style={{display:"flex",gap:large?2:1.5}}><EnergySymbol type="colorless" size={large?10:6.5}/><EnergySymbol type="colorless" size={large?10:6.5}/></div>},
          ].map(({label,short,val},i)=>(
            <div key={label} style={{flex:1,textAlign:"center",
              padding:large?"3px 4px 3px":"1.5px 2px",
              borderRight:i<2?"1px solid rgba(255,255,255,0.15)":"none"}}>
              <div style={{color:"rgba(255,255,255,0.5)",fontSize:large?6.5:4,
                letterSpacing:0.3,textTransform:"uppercase",marginBottom:large?2:1}}>
                {large?label:short}
              </div>
              <div style={{color:"#fff",fontWeight:600,fontSize:large?9:6,
                display:"flex",alignItems:"center",justifyContent:"center"}}>
                {val}
              </div>
            </div>
          ))}
        </div>

        {/* ── BOTTOM: copyright ── */}
        <div style={{position:"relative",zIndex:3,
          display:"flex",justifyContent:"space-between",alignItems:"center",
          padding:large?"3px 8px 3px":"1.5px 5px",
          background:"rgba(0,0,0,0.55)",
          borderTop:"1px solid rgba(255,255,255,0.12)"}}>
          <span style={{color:"rgba(255,255,255,0.35)",fontSize:large?6.5:4,
            fontStyle:"italic",overflow:"hidden",textOverflow:"ellipsis",
            whiteSpace:"nowrap",maxWidth:"58%"}}>
            ©{new Date().getFullYear()} Pokémon/Nintendo · {card.series}
          </span>
          <span style={{color:R.gold,fontWeight:900,fontSize:large?12:7.5,
            textShadow:`0 0 8px ${R.gold}99,0 1px 3px rgba(0,0,0,0.9)`}}>
            ${card.price.toFixed(2)}
          </span>
        </div>

      </div>
    </div>
  );
}

// ── HELPERS ───────────────────────────────────────────────────────────────────
function StatBar({name,value,label}){
  const pct=Math.min((value/(STAT_MAX[name]||200))*100,100);
  const color=pct>65?"#22c55e":pct>35?"#f97316":"#ef4444";
  return(<div style={{marginBottom:8}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><span style={{fontSize:10,color:"#555",textTransform:"uppercase",letterSpacing:0.5}}>{label}</span><span style={{fontSize:11,color:"#aaa",fontWeight:700}}>{value}</span></div><div style={{height:4,background:"#1c1c1c",borderRadius:2,overflow:"hidden"}}><div style={{width:`${pct}%`,height:"100%",background:color,borderRadius:2,transition:"width 1s ease"}}/></div></div>);
}

const inp = {background:"#0f0f0f",border:"1px solid #1e1e1e",borderRadius:8,color:"#ccc",padding:"9px 13px",fontSize:13,outline:"none",width:"100%",boxSizing:"border-box"};
const sel = {...inp, cursor:"pointer"};

function GradeBadge({grade}){
  const g = GRADES.find(x=>x.v===grade);
  if(!g) return null;
  return <span style={{background:g.color,color:"#fff",borderRadius:4,padding:"2px 8px",fontSize:10,fontWeight:700,flexShrink:0}}>{g.v}</span>;
}

// ── CARD TILE ─────────────────────────────────────────────────────────────────
function CardTile({card,onSelect,inCollection,onToggle}){
  const [hov,setHov]=useState(false);
  const glow=RARITY_GLOW[card.rarity]||"transparent";
  return(
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{cursor:"pointer",transition:"all 0.22s",transform:hov?"translateY(-8px) scale(1.04)":"none",filter:hov?`drop-shadow(0 14px 28px ${glow})`:"none"}}>
      <div onClick={()=>onSelect(card)}><TCGCard card={card} large={false}/></div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:6,padding:"0 2px"}}>
        <span style={{color:card.isGoodCard?"#22c55e":"#333",fontSize:10,fontWeight:700}}>{card.isGoodCard?"⭐ Top":""}</span>
        <button onClick={e=>{e.stopPropagation();onToggle(card);}} style={{background:inCollection?"#14532d":"#111",border:`1px solid ${inCollection?"#166534":"#222"}`,borderRadius:5,padding:"3px 8px",fontSize:10,color:inCollection?"#4ade80":"#555",cursor:"pointer",fontWeight:700}}>{inCollection?"✓":"+"}</button>
      </div>
    </div>
  );
}

// ── PHOTO COMPONENTS ─────────────────────────────────────────────────────────

function PhotoThumb({ label, src }) {
  if (!src) return null;
  return (
    <div style={{ flex:1, textAlign:"center" }}>
      <div style={{ color:"#555", fontSize:9, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>{label}</div>
      <div style={{ borderRadius:8, overflow:"hidden", border:"2px solid #222", background:"#111", height:90, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <img src={src} alt={label} style={{ maxWidth:"100%", maxHeight:"100%", objectFit:"contain" }}/>
      </div>
    </div>
  );
}

function PhotoUploadPanel({ title, subtitle, photos, onSubmit }) {
  const [front, setFront] = useState(photos?.front || null);
  const [back, setBack]   = useState(photos?.back  || null);
  const [error, setError] = useState("");

  const toBase64 = (file) => new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = () => res(reader.result);
    reader.onerror = rej;
    reader.readAsDataURL(file);
  });

  const handleFile = async (e, side) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setError("La foto no puede superar 5MB"); return; }
    if (!file.type.startsWith("image/")) { setError("Solo se aceptan imágenes"); return; }
    setError("");
    const b64 = await toBase64(file);
    if (side === "front") setFront(b64);
    else setBack(b64);
  };

  const submit = () => {
    if (!front || !back) { setError("Tenés que subir foto del frente Y del reverso"); return; }
    onSubmit({ front, back });
  };

  return (
    <div style={{ background:"#0d0a2e", border:"2px solid #7c3aed", borderRadius:14, padding:"18px 16px", marginBottom:14 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:6 }}>
        <span style={{ fontSize:24 }}>📸</span>
        <div>
          <div style={{ color:"#a78bfa", fontWeight:800, fontSize:14 }}>{title}</div>
          <div style={{ color:"#6d28d9", fontSize:11, marginTop:2 }}>{subtitle}</div>
        </div>
      </div>

      <div style={{ background:"#111", border:"1px solid #1a1a1a", borderRadius:8, padding:"10px 12px", marginBottom:14 }}>
        <div style={{ color:"#888", fontSize:10, fontWeight:700, marginBottom:6 }}>📋 Requisitos de las fotos</div>
        {["Foto clara con buena iluminación","Mostrar el estado real de los bordes","Foto del frente completo (sin cortar)","Foto del reverso completo","Sin filtros ni edición — foto natural"].map((r,i)=>(
          <div key={i} style={{ display:"flex", gap:6, marginBottom:4 }}>
            <span style={{ color:"#7c3aed", fontSize:10 }}>→</span>
            <span style={{ color:"#555", fontSize:10 }}>{r}</span>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
        {/* Front photo */}
        <div>
          <div style={{ color:"#888", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>Frente de la carta *</div>
          <label style={{ display:"block", cursor:"pointer" }}>
            <div style={{ border:`2px dashed ${front?"#7c3aed":"#2a2a2a"}`, borderRadius:10, height:110, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:front?"#1a0a3a":"#0a0a0a", overflow:"hidden", transition:"all 0.2s" }}>
              {front
                ? <img src={front} alt="frente" style={{ maxWidth:"100%", maxHeight:"100%", objectFit:"contain" }}/>
                : <>
                    <span style={{ fontSize:28, marginBottom:4 }}>🃏</span>
                    <span style={{ color:"#444", fontSize:11 }}>Subir foto del frente</span>
                    <span style={{ color:"#333", fontSize:9, marginTop:2 }}>Click para seleccionar</span>
                  </>
              }
            </div>
            <input type="file" accept="image/*" onChange={e=>handleFile(e,"front")} style={{ display:"none" }}/>
          </label>
          {front && <button onClick={()=>setFront(null)} style={{ background:"transparent", border:"none", color:"#ef4444", fontSize:10, cursor:"pointer", marginTop:4 }}>✕ Cambiar foto</button>}
        </div>

        {/* Back photo */}
        <div>
          <div style={{ color:"#888", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>Reverso de la carta *</div>
          <label style={{ display:"block", cursor:"pointer" }}>
            <div style={{ border:`2px dashed ${back?"#7c3aed":"#2a2a2a"}`, borderRadius:10, height:110, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:back?"#1a0a3a":"#0a0a0a", overflow:"hidden", transition:"all 0.2s" }}>
              {back
                ? <img src={back} alt="reverso" style={{ maxWidth:"100%", maxHeight:"100%", objectFit:"contain" }}/>
                : <>
                    <span style={{ fontSize:28, marginBottom:4 }}>🔄</span>
                    <span style={{ color:"#444", fontSize:11 }}>Subir foto del reverso</span>
                    <span style={{ color:"#333", fontSize:9, marginTop:2 }}>Click para seleccionar</span>
                  </>
              }
            </div>
            <input type="file" accept="image/*" onChange={e=>handleFile(e,"back")} style={{ display:"none" }}/>
          </label>
          {back && <button onClick={()=>setBack(null)} style={{ background:"transparent", border:"none", color:"#ef4444", fontSize:10, cursor:"pointer", marginTop:4 }}>✕ Cambiar foto</button>}
        </div>
      </div>

      {error && <div style={{ color:"#ef4444", fontSize:12, marginBottom:10, padding:"6px 10px", background:"#450a0a", borderRadius:6 }}>⚠️ {error}</div>}

      <button onClick={submit} disabled={!front||!back} style={{ width:"100%", background:front&&back?"linear-gradient(135deg,#7c3aed,#6d28d9)":"#1a1a1a", color:front&&back?"#fff":"#444", border:"none", borderRadius:9, padding:"11px 0", fontWeight:800, fontSize:14, cursor:front&&back?"pointer":"not-allowed", transition:"all 0.2s" }}>
        {front&&back ? "📤 Enviar fotos para revisión" : "Completá ambas fotos para continuar"}
      </button>
    </div>
  );
}

function PhotoReviewPanel({ photos, senderName, cardName, onAccept, onReject }) {
  const [zoomed, setZoomed] = useState(null);
  const [decision, setDecision] = useState(null);

  return (
    <div style={{ background:"#0a1a0a", border:"2px solid #166534", borderRadius:14, padding:"18px 16px", marginBottom:14 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
        <span style={{ fontSize:24 }}>🔍</span>
        <div>
          <div style={{ color:"#4ade80", fontWeight:800, fontSize:14 }}>Revisá las fotos de la carta</div>
          <div style={{ color:"#166534", fontSize:11, marginTop:2 }}>{senderName} subió fotos de su <b>{cardName}</b> — decidí si aceptás el intercambio</div>
        </div>
      </div>

      {/* Photo display */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
        {[{label:"Frente", src:photos.front},{label:"Reverso", src:photos.back}].map(({label,src})=>(
          <div key={label}>
            <div style={{ color:"#888", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>{label}</div>
            <div onClick={()=>setZoomed(src)} style={{ borderRadius:10, overflow:"hidden", border:"2px solid #166534", background:"#0a0a0a", height:130, display:"flex", alignItems:"center", justifyContent:"center", cursor:"zoom-in", position:"relative" }}>
              {src
                ? <img src={src} alt={label} style={{ maxWidth:"100%", maxHeight:"100%", objectFit:"contain" }}/>
                : <span style={{ color:"#333", fontSize:11 }}>Sin foto</span>
              }
              <div style={{ position:"absolute", bottom:4, right:4, background:"rgba(0,0,0,0.7)", borderRadius:4, padding:"2px 6px", fontSize:9, color:"#888" }}>🔍 Ampliar</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background:"#0f0f0f", border:"1px solid #1e1e1e", borderRadius:8, padding:"10px 12px", marginBottom:14 }}>
        <div style={{ color:"#888", fontSize:10, fontWeight:700, marginBottom:6 }}>💡 Qué verificar en las fotos</div>
        {["Estado de los bordes (cortes, dobleces)","Superficie (raspaduras, marcas, brillos)","Centering de la carta (márgenes equilibrados)","Que sea la carta correcta (nombre, set, número)"].map((tip,i)=>(
          <div key={i} style={{ display:"flex", gap:6, marginBottom:4 }}>
            <span style={{ color:"#22c55e", fontSize:10 }}>→</span>
            <span style={{ color:"#555", fontSize:10 }}>{tip}</span>
          </div>
        ))}
      </div>

      {!decision ? (
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={()=>{setDecision("accept");onAccept();}} style={{ flex:1, background:"linear-gradient(135deg,#14532d,#166534)", border:"1px solid #22c55e", borderRadius:9, padding:"12px 0", color:"#4ade80", fontWeight:800, fontSize:14, cursor:"pointer" }}>
            ✅ Aceptar — la carta está bien
          </button>
          <button onClick={()=>{setDecision("reject");onReject();}} style={{ flex:0.6, background:"linear-gradient(135deg,#450a0a,#7f1d1d)", border:"1px solid #ef4444", borderRadius:9, padding:"12px 0", color:"#f87171", fontWeight:700, fontSize:13, cursor:"pointer" }}>
            ❌ Rechazar
          </button>
        </div>
      ) : (
        <div style={{ textAlign:"center", padding:"10px 0", color: decision==="accept"?"#4ade80":"#f87171", fontWeight:700, fontSize:14 }}>
          {decision==="accept" ? "✅ Aceptaste — coordinando envío..." : "❌ Rechazaste el intercambio"}
        </div>
      )}

      {/* Zoom modal */}
      {zoomed && (
        <div onClick={()=>setZoomed(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.95)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", cursor:"zoom-out" }}>
          <img src={zoomed} alt="zoom" style={{ maxWidth:"90vw", maxHeight:"90vh", objectFit:"contain", borderRadius:8, boxShadow:"0 0 40px rgba(0,0,0,0.8)" }}/>
        </div>
      )}
    </div>
  );
}


// ── MY CARDS & WANTS MANAGER ─────────────────────────────────────────────────
function MyCardsManager({ user }) {
  const [haves, setHaves] = useState([]);
  const [wants, setWants] = useState([]);
  const [activeTab, setActiveTab] = useState("haves");
  const [showAddHave, setShowAddHave] = useState(false);
  const [showAddWant, setShowAddWant] = useState(false);
  const [haveForm, setHaveForm] = useState({ name:"", set:"", number:"", grade:"NM", notes:"" });
  const [wantForm, setWantForm] = useState({ name:"", set:"", grade:"", notes:"" });

  const storageKey = `thebesttrade-users-${user}`;

  useEffect(() => {
    if (!user || !window.storage) return;
    window.storage.get(storageKey, true).then(r => {
      if (r?.value) {
        const d = JSON.parse(r.value);
        setHaves(d.haves || []);
        setWants(d.wants || []);
      }
    }).catch(() => {});
  }, [user]);

  const persist = async (newHaves, newWants) => {
    setHaves(newHaves);
    setWants(newWants);
    if (window.storage) {
      try { await window.storage.set(storageKey, JSON.stringify({ haves: newHaves, wants: newWants, user, updatedAt: new Date().toISOString() }), true); } catch {}
    }
  };

  const addHave = () => {
    if (!haveForm.name.trim()) return;
    persist([...haves, { ...haveForm, id: Date.now(), addedAt: new Date().toLocaleDateString() }], wants);
    setHaveForm({ name:"", set:"", number:"", grade:"NM", notes:"" });
    setShowAddHave(false);
  };

  const addWant = () => {
    if (!wantForm.name.trim()) return;
    persist(haves, [...wants, { ...wantForm, id: Date.now(), addedAt: new Date().toLocaleDateString() }]);
    setWantForm({ name:"", set:"", grade:"", notes:"" });
    setShowAddWant(false);
  };

  const removeHave = id => persist(haves.filter(h => h.id !== id), wants);
  const removeWant = id => persist(haves, wants.filter(w => w.id !== id));
  const matchedCard = name => ALL_CARDS.find(c => c.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(c.name.toLowerCase()));

  if (!user) return (
    <div style={{ textAlign:"center", color:"#444", padding:"60px 20px" }}>
      <div style={{ fontSize:40, marginBottom:12 }}>👤</div>
      <div style={{ fontSize:13 }}>Creá tu perfil primero para gestionar tus cartas.</div>
    </div>
  );

  return (
    <div>
      <div style={{ display:"flex", gap:8, marginBottom:18 }}>
        {[{id:"haves",icon:"🃏",l:`Mis cartas (${haves.length})`},{id:"wants",icon:"🔍",l:`Busco (${wants.length})`}].map(({id,icon,l})=>(
          <button key={id} onClick={()=>setActiveTab(id)} style={{ background:activeTab===id?"#fff":"transparent", color:activeTab===id?"#000":"#555", border:`1px solid ${activeTab===id?"#fff":"#1e1e1e"}`, borderRadius:9, padding:"8px 18px", fontSize:12, fontWeight:activeTab===id?800:400, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
            {icon} {l}
          </button>
        ))}
      </div>

      {activeTab === "haves" && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <div>
              <div style={{ color:"#fff", fontWeight:700, fontSize:15 }}>🃏 Cartas disponibles para intercambiar</div>
              <div style={{ color:"#555", fontSize:12, marginTop:2 }}>Estas son tus cartas físicas que ofrecés para tradear</div>
            </div>
            <button onClick={()=>setShowAddHave(v=>!v)} style={{ background:showAddHave?"#1a1a1a":"#fff", color:showAddHave?"#666":"#000", border:"none", borderRadius:9, padding:"9px 18px", fontWeight:800, fontSize:13, cursor:"pointer" }}>
              {showAddHave ? "✕ Cancelar" : "+ Agregar carta"}
            </button>
          </div>

          {showAddHave && (
            <div style={{ background:"#0a0a0a", border:"1px solid #1a1a1a", borderRadius:14, padding:20, marginBottom:18 }}>
              <div style={{ color:"#fff", fontWeight:700, fontSize:14, marginBottom:14 }}>📝 Agregar carta física</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
                <div>
                  <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Nombre *</div>
                  <input style={inp} value={haveForm.name} onChange={e=>setHaveForm({...haveForm,name:e.target.value})} placeholder="Ej: Charizard VMAX"/>
                </div>
                <div>
                  <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Condición</div>
                  <select style={sel} value={haveForm.grade} onChange={e=>setHaveForm({...haveForm,grade:e.target.value})}>
                    {GRADES.map(g=><option key={g.v} value={g.v}>{g.l}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
                <div>
                  <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Set</div>
                  <input style={inp} value={haveForm.set} onChange={e=>setHaveForm({...haveForm,set:e.target.value})} placeholder="Ej: Base Set"/>
                </div>
                <div>
                  <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Número</div>
                  <input style={inp} value={haveForm.number} onChange={e=>setHaveForm({...haveForm,number:e.target.value})} placeholder="Ej: 4/102"/>
                </div>
              </div>
              <div style={{ marginBottom:14 }}>
                <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Notas (opcional)</div>
                <input style={inp} value={haveForm.notes} onChange={e=>setHaveForm({...haveForm,notes:e.target.value})} placeholder="Ej: Tiene una pequeña marca en el borde"/>
              </div>
              <button onClick={addHave} style={{ background:"#fff", color:"#000", border:"none", borderRadius:9, padding:"10px 28px", fontWeight:800, fontSize:13, cursor:"pointer" }}>Agregar carta</button>
            </div>
          )}

          {haves.length === 0 ? (
            <div style={{ textAlign:"center", color:"#333", padding:"40px 20px" }}>
              <div style={{ fontSize:44, marginBottom:12 }}>🃏</div>
              <div style={{ fontSize:13 }}>Todavía no cargaste cartas para intercambiar.</div>
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {haves.map(h => {
                const mc = matchedCard(h.name);
                return (
                  <div key={h.id} style={{ background:"#0a0a0a", border:"1px solid #161616", borderRadius:12, padding:"14px 16px", display:"flex", gap:14, alignItems:"flex-start" }}>
                    <div style={{ flexShrink:0, width:60 }}>
                      {mc ? <TCGCard card={mc} large={false}/> : <div style={{ width:60, height:84, borderRadius:7, background:"#111", border:"1px solid #222", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🎴</div>}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5, flexWrap:"wrap" }}>
                        <span style={{ color:"#fff", fontWeight:800, fontSize:15 }}>{h.name}</span>
                        <GradeBadge grade={h.grade}/>
                      </div>
                      {(h.set||h.number) && <div style={{ color:"#666", fontSize:12, marginBottom:3 }}>{h.set}{h.set&&h.number?" · ":""}{h.number}</div>}
                      {h.notes && <div style={{ color:"#555", fontSize:12, fontStyle:"italic", marginBottom:3 }}>{h.notes}</div>}
                      {mc && <div style={{ color:"#fbbf24", fontSize:12, fontWeight:700 }}>Valor aprox: ${mc.price.toFixed(2)} USD</div>}
                      <div style={{ color:"#333", fontSize:10, marginTop:4 }}>Agregada el {h.addedAt}</div>
                    </div>
                    <button onClick={()=>removeHave(h.id)} style={{ background:"transparent", border:"1px solid #1e1e1e", borderRadius:6, padding:"4px 10px", color:"#444", fontSize:11, cursor:"pointer", flexShrink:0 }}>✕</button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === "wants" && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <div>
              <div style={{ color:"#fff", fontWeight:700, fontSize:15 }}>🔍 Cartas que busco</div>
              <div style={{ color:"#555", fontSize:12, marginTop:2 }}>Decile a la comunidad qué cartas físicas querés conseguir</div>
            </div>
            <button onClick={()=>setShowAddWant(v=>!v)} style={{ background:showAddWant?"#1a1a1a":"#fff", color:showAddWant?"#666":"#000", border:"none", borderRadius:9, padding:"9px 18px", fontWeight:800, fontSize:13, cursor:"pointer" }}>
              {showAddWant ? "✕ Cancelar" : "+ Agregar deseo"}
            </button>
          </div>

          {showAddWant && (
            <div style={{ background:"#0a0a0a", border:"1px solid #1a1a1a", borderRadius:14, padding:20, marginBottom:18 }}>
              <div style={{ color:"#fff", fontWeight:700, fontSize:14, marginBottom:14 }}>✨ Carta deseada</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
                <div>
                  <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Carta que buscás *</div>
                  <input style={inp} value={wantForm.name} onChange={e=>setWantForm({...wantForm,name:e.target.value})} placeholder="Ej: Pikachu VMAX"/>
                </div>
                <div>
                  <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Condición mínima</div>
                  <select style={sel} value={wantForm.grade} onChange={e=>setWantForm({...wantForm,grade:e.target.value})}>
                    <option value="">Cualquier condición</option>
                    {GRADES.map(g=><option key={g.v} value={g.v}>{g.l}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom:12 }}>
                <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Set preferido</div>
                <input style={inp} value={wantForm.set} onChange={e=>setWantForm({...wantForm,set:e.target.value})} placeholder="Ej: Base Set, cualquier set..."/>
              </div>
              <div style={{ marginBottom:14 }}>
                <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Notas</div>
                <input style={inp} value={wantForm.notes} onChange={e=>setWantForm({...wantForm,notes:e.target.value})} placeholder="Ej: Solo acepto Near Mint o mejor"/>
              </div>
              <button onClick={addWant} style={{ background:"#fff", color:"#000", border:"none", borderRadius:9, padding:"10px 28px", fontWeight:800, fontSize:13, cursor:"pointer" }}>Agregar</button>
            </div>
          )}

          {wants.length === 0 ? (
            <div style={{ textAlign:"center", color:"#333", padding:"40px 20px" }}>
              <div style={{ fontSize:44, marginBottom:12 }}>🔍</div>
              <div style={{ fontSize:13 }}>Todavía no agregaste cartas que buscás.</div>
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {wants.map(w => {
                const mc = matchedCard(w.name);
                return (
                  <div key={w.id} style={{ background:"#0a0a0a", border:"1px solid #1e3a5f", borderRadius:12, padding:"14px 16px", display:"flex", gap:14, alignItems:"flex-start" }}>
                    <div style={{ flexShrink:0, width:60 }}>
                      {mc ? <TCGCard card={mc} large={false}/> : <div style={{ width:60, height:84, borderRadius:7, background:"#0f1e3a", border:"1px solid #1e3a5f", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🔍</div>}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5, flexWrap:"wrap" }}>
                        <span style={{ color:"#fff", fontWeight:800, fontSize:15 }}>{w.name}</span>
                        {w.grade && <GradeBadge grade={w.grade}/>}
                      </div>
                      {w.set && <div style={{ color:"#666", fontSize:12, marginBottom:3 }}>Set: {w.set}</div>}
                      {w.notes && <div style={{ color:"#555", fontSize:12, fontStyle:"italic" }}>{w.notes}</div>}
                      {mc && <div style={{ color:"#fbbf24", fontSize:12, fontWeight:700 }}>Valor aprox: ${mc.price.toFixed(2)} USD</div>}
                    </div>
                    <button onClick={()=>removeWant(w.id)} style={{ background:"transparent", border:"1px solid #1e1e1e", borderRadius:6, padding:"4px 10px", color:"#444", fontSize:11, cursor:"pointer", flexShrink:0 }}>✕</button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── COMMUNITY BOARD: buscar usuarios + matches ────────────────────────────────
function CommunityBoard({ user }) {
  const [allUsers, setAllUsers] = useState({});
  const [searchQ, setSearchQ] = useState("");
  const [activeTab, setActiveTab] = useState("matches");
  const [tradeOffers, setTradeOffers] = useState([]);
  const [proposing, setProposing] = useState(null); // { toUser, theirCard }
  const [propForm, setPropForm] = useState({ myCard:"", myGrade:"NM", message:"" });
  const [chatOpen, setChatOpen] = useState(null);
  const [chatMsg, setChatMsg] = useState("");
  const chatRef = useRef(null);

  // Load all user cards from shared storage
  useEffect(() => {
    if (!window.storage) return;
    // Load known users by checking common usernames pattern
    window.storage.list("thebesttrade-users-", true).then(r => {
      const keys = r?.keys || [];
      Promise.all(keys.map(k => window.storage.get(k, true))).then(results => {
        const users = {};
        results.forEach((r, i) => {
          if (r?.value) {
            try {
              const d = JSON.parse(r.value);
              if (d.user && d.user !== user) users[d.user] = d;
            } catch {}
          }
        });
        setAllUsers(users);
      });
    }).catch(() => {});

    // Load trade offers
    window.storage.get("thebesttrade-trades-v2", true).then(r => {
      if (r?.value) setTradeOffers(JSON.parse(r.value));
    }).catch(() => {});
  }, [user]);

  useEffect(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, [chatOpen, tradeOffers]);

  const persistTrades = async next => {
    setTradeOffers(next);
    if (window.storage) try { await window.storage.set("thebesttrade-trades-v2", JSON.stringify(next), true); } catch {}
  };

  // Load my own data
  const [myData, setMyData] = useState({ haves:[], wants:[] });
  useEffect(() => {
    if (!user || !window.storage) return;
    window.storage.get(`thebesttrade-users-${user}`, true).then(r => {
      if (r?.value) setMyData(JSON.parse(r.value));
    }).catch(() => {});
  }, [user]);

  // AUTO-MATCH: yo tengo lo que vos querés Y vos tenés lo que yo quiero
  const matches = Object.entries(allUsers).map(([otherUser, otherData]) => {
    const theyHave = otherData.haves || [];
    const theyWant = otherData.wants || [];
    const myHaves  = myData.haves || [];
    const myWants  = myData.wants || [];

    // Cards I want that they have
    const iWant = myWants.filter(w => theyHave.some(h => h.name.toLowerCase().includes(w.name.toLowerCase()) || w.name.toLowerCase().includes(h.name.toLowerCase())));
    // Cards they want that I have
    const theyWantFromMe = theyWant.filter(w => myHaves.some(h => h.name.toLowerCase().includes(w.name.toLowerCase()) || w.name.toLowerCase().includes(h.name.toLowerCase())));

    return { user: otherUser, iWant, theyWantFromMe, theyHave, theyWant, mutualMatch: iWant.length > 0 && theyWantFromMe.length > 0 };
  }).filter(m => m.iWant.length > 0 || m.theyWantFromMe.length > 0);

  const sendProposal = () => {
    if (!propForm.myCard.trim() || !proposing) return;
    const offer = {
      id: Date.now(),
      from: user,
      to: proposing.toUser,
      myCard: propForm.myCard,
      myGrade: propForm.myGrade,
      theirCard: proposing.theirCard,
      message: propForm.message,
      status: "pending",
      messages: [],
      shipping: null,
      createdAt: new Date().toLocaleDateString(),
    };
    persistTrades([offer, ...tradeOffers]);
    setProposing(null);
    setPropForm({ myCard:"", myGrade:"NM", message:"" });
  };

  const respondTrade = (id, accept) => {
    persistTrades(tradeOffers.map(t => t.id !== id ? t : {
      ...t,
      status: accept ? "shipping" : "rejected",
      shipping: accept ? { fromStatus:"pending", toStatus:"pending", fromTracking:"", toTracking:"", fromMethod:"", toMethod:"" } : null,
    }));
  };

  const updateShipping = (id, data) => {
    const updated = tradeOffers.map(t => {
      if (t.id !== id) return t;
      const shipping = { ...(t.shipping||{}), ...data };
      const done = shipping.fromStatus==="delivered" && shipping.toStatus==="delivered";
      return { ...t, shipping, status: done ? "completed" : t.status };
    });
    persistTrades(updated);
  };

  const sendMsg = (id, text) => {
    persistTrades(tradeOffers.map(t => t.id!==id ? t : { ...t, messages:[...t.messages,{from:user,text,time:new Date().toLocaleTimeString()}] }));
  };

  const sendCallLink = (id, type) => {
    const c="abcdefghijklmnopqrstuvwxyz";
    const r=n=>Array.from({length:n},()=>c[Math.floor(Math.random()*c.length)]).join("");
    const link = type==="zoom"
      ? `VIDEOCALL:zoom:https://zoom.us/j/${Math.floor(Math.random()*9000000000+1000000000)}?pwd=${Math.random().toString(36).substring(2,8).toUpperCase()}:${user}`
      : type==="audio"
      ? `AUDIOCALL:meet:https://meet.google.com/${r(3)}-${r(4)}-${r(3)}:${user}`
      : `VIDEOCALL:meet:https://meet.google.com/${r(3)}-${r(4)}-${r(3)}:${user}`;
    sendMsg(id, link);
  };

  const myTrades = tradeOffers.filter(t => t.from===user || t.to===user);
  const matchedCard = name => ALL_CARDS.find(c => c.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(c.name.toLowerCase()));

  const STATUS_COLOR = { pending:"#f97316", accepted:"#22c55e", rejected:"#ef4444", shipping:"#3b82f6", completed:"#22c55e" };
  const STATUS_LABEL = { pending:"⏳ Esperando respuesta", accepted:"✅ Aceptado", rejected:"❌ Rechazado", shipping:"📦 En camino", completed:"🎉 Completado" };

  const filteredUsers = Object.entries(allUsers).filter(([u]) => !searchQ || u.toLowerCase().includes(searchQ.toLowerCase()) || (allUsers[u].haves||[]).some(h => h.name.toLowerCase().includes(searchQ.toLowerCase())));

  return (
    <div>
      <div style={{ display:"flex", gap:8, marginBottom:18, flexWrap:"wrap" }}>
        {[{id:"matches",icon:"🤝",l:"Matches automáticos"},{id:"search",icon:"🔎",l:"Buscar usuarios"},{id:"mytrades",icon:"📬",l:`Mis intercambios (${myTrades.length})`}].map(({id,icon,l})=>(
          <button key={id} onClick={()=>setActiveTab(id)} style={{ background:activeTab===id?"#fff":"transparent", color:activeTab===id?"#000":"#555", border:`1px solid ${activeTab===id?"#fff":"#1e1e1e"}`, borderRadius:9, padding:"8px 16px", fontSize:12, fontWeight:activeTab===id?800:400, cursor:"pointer", display:"flex", alignItems:"center", gap:5 }}>
            {icon} {l}
          </button>
        ))}
      </div>

      {/* ── MATCHES TAB ── */}
      {activeTab==="matches" && (
        <div>
          <div style={{ marginBottom:16 }}>
            <div style={{ color:"#fff", fontWeight:700, fontSize:15, marginBottom:4 }}>🤝 Matches automáticos</div>
            <div style={{ color:"#555", fontSize:12 }}>Usuarios donde hay un intercambio perfecto — vos tenés lo que ellos quieren y viceversa</div>
          </div>

          {!user && <div style={{ color:"#555", fontSize:13, padding:"20px 0" }}>Creá tu perfil y cargá tus cartas para ver matches.</div>}

          {user && matches.length === 0 && (
            <div style={{ textAlign:"center", color:"#333", padding:"40px 20px" }}>
              <div style={{ fontSize:44, marginBottom:12 }}>🤝</div>
              <div style={{ fontSize:13 }}>No hay matches todavía. Cargá tus cartas y deseos para que otros usuarios te encuentren.</div>
            </div>
          )}

          {matches.map(m => (
            <div key={m.user} style={{ background:"#0a0a0a", border:`1px solid ${m.mutualMatch?"#166534":"#1e3a5f"}`, borderRadius:14, padding:"16px 18px", marginBottom:12 }}>
              {/* User header */}
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:`linear-gradient(135deg,${m.mutualMatch?"#14532d":"#1e3a5f"},${m.mutualMatch?"#22c55e":"#3b82f6"})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:900, color:"#fff" }}>
                    {m.user.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ color:"#fff", fontWeight:700, fontSize:14 }}>{m.user}</div>
                    {m.mutualMatch && <div style={{ color:"#22c55e", fontSize:11, fontWeight:700 }}>🎯 Match perfecto bilateral</div>}
                  </div>
                </div>
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:12 }}>
                {/* What I want from them */}
                {m.iWant.length > 0 && (
                  <div style={{ background:"#0f1e0f", border:"1px solid #166534", borderRadius:10, padding:"10px 12px" }}>
                    <div style={{ color:"#22c55e", fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>✅ Tienen lo que buscás</div>
                    {m.iWant.map(w => {
                      const theirHave = m.theyHave.find(h => h.name.toLowerCase().includes(w.name.toLowerCase()) || w.name.toLowerCase().includes(h.name.toLowerCase()));
                      return (
                        <div key={w.id} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6, padding:"6px 8px", background:"rgba(34,197,94,0.08)", borderRadius:7 }}>
                          <span style={{ fontSize:14 }}>🎴</span>
                          <div style={{ flex:1 }}>
                            <div style={{ color:"#fff", fontSize:12, fontWeight:600 }}>{theirHave?.name || w.name}</div>
                            {theirHave?.grade && <GradeBadge grade={theirHave.grade}/>}
                          </div>
                          <button onClick={()=>{ setProposing({ toUser:m.user, theirCard:theirHave?.name||w.name }); }} style={{ background:"#14532d", border:"none", borderRadius:6, padding:"4px 10px", color:"#4ade80", fontSize:11, cursor:"pointer", fontWeight:700, flexShrink:0 }}>Proponer</button>
                        </div>
                      );
                    })}
                  </div>
                )}
                {/* What they want from me */}
                {m.theyWantFromMe.length > 0 && (
                  <div style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:10, padding:"10px 12px" }}>
                    <div style={{ color:"#60a5fa", fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>🔍 Buscan de tus cartas</div>
                    {m.theyWantFromMe.map(w => {
                      const myHave = myData.haves.find(h => h.name.toLowerCase().includes(w.name.toLowerCase()) || w.name.toLowerCase().includes(h.name.toLowerCase()));
                      return (
                        <div key={w.id} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6, padding:"6px 8px", background:"rgba(59,130,246,0.08)", borderRadius:7 }}>
                          <span style={{ fontSize:14 }}>🎴</span>
                          <div style={{ flex:1 }}>
                            <div style={{ color:"#fff", fontSize:12, fontWeight:600 }}>{myHave?.name || w.name}</div>
                            {myHave?.grade && <GradeBadge grade={myHave.grade}/>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── SEARCH TAB ── */}
      {activeTab==="search" && (
        <div>
          <div style={{ marginBottom:16 }}>
            <div style={{ color:"#fff", fontWeight:700, fontSize:15, marginBottom:8 }}>🔎 Buscar usuarios y cartas</div>
            <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="Buscar por usuario o nombre de carta..." style={{ ...inp, fontSize:14, padding:"11px 16px" }}/>
          </div>

          {filteredUsers.length === 0 && (
            <div style={{ textAlign:"center", color:"#333", padding:"40px 20px" }}>
              <div style={{ fontSize:44, marginBottom:12 }}>🔎</div>
              <div style={{ fontSize:13 }}>{Object.keys(allUsers).length===0?"No hay otros usuarios registrados todavía.":"No se encontraron resultados."}</div>
            </div>
          )}

          {filteredUsers.map(([otherUser, data]) => (
            <div key={otherUser} style={{ background:"#0a0a0a", border:"1px solid #161616", borderRadius:14, padding:"16px 18px", marginBottom:12 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                <div style={{ width:38, height:38, borderRadius:"50%", background:"linear-gradient(135deg,#E50914,#ff6b6b)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:900, color:"#fff" }}>
                  {otherUser.charAt(0).toUpperCase()}
                </div>
                <div style={{ color:"#fff", fontWeight:700, fontSize:15 }}>{otherUser}</div>
                <span style={{ color:"#555", fontSize:11, marginLeft:"auto" }}>{(data.haves||[]).length} cartas · {(data.wants||[]).length} deseos</span>
              </div>

              {(data.haves||[]).length > 0 && (
                <div style={{ marginBottom:10 }}>
                  <div style={{ color:"#888", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Cartas disponibles</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                    {(data.haves||[]).map(h => (
                      <div key={h.id} style={{ background:"#111", border:"1px solid #1e1e1e", borderRadius:8, padding:"6px 10px", display:"flex", alignItems:"center", gap:6 }}>
                        <span style={{ color:"#fff", fontSize:12, fontWeight:600 }}>{h.name}</span>
                        <GradeBadge grade={h.grade}/>
                        <button onClick={()=>setProposing({ toUser:otherUser, theirCard:h.name })} style={{ background:"#14532d", border:"none", borderRadius:5, padding:"2px 8px", color:"#4ade80", fontSize:10, cursor:"pointer", fontWeight:700 }}>Proponer</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(data.wants||[]).length > 0 && (
                <div>
                  <div style={{ color:"#888", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Buscan</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {(data.wants||[]).map(w => (
                      <span key={w.id} style={{ background:"#0f1e3a", border:"1px solid #1e3a5f", borderRadius:6, padding:"4px 10px", color:"#60a5fa", fontSize:11 }}>{w.name}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── MY TRADES TAB ── */}
      {activeTab==="mytrades" && (
        <div>
          <div style={{ color:"#fff", fontWeight:700, fontSize:15, marginBottom:14 }}>📬 Mis intercambios físicos</div>

          {myTrades.length === 0 && (
            <div style={{ textAlign:"center", color:"#333", padding:"40px 20px" }}>
              <div style={{ fontSize:44, marginBottom:12 }}>📬</div>
              <div style={{ fontSize:13 }}>Todavía no tenés intercambios. Encontrá un match y proponé uno.</div>
            </div>
          )}

          {myTrades.map(t => {
            const isFrom = t.from === user;
            const ship = t.shipping || {};
            const mySide = isFrom ? "from" : "to";
            const mc1 = matchedCard(t.myCard);
            const mc2 = matchedCard(t.theirCard);
            const isChatOpen = chatOpen === t.id;

            return (
              <div key={t.id} style={{ background:"#0a0a0a", border:`2px solid ${STATUS_COLOR[t.status]||"#161616"}22`, borderRadius:14, overflow:"hidden", marginBottom:14 }}>
                {/* Status bar */}
                <div style={{ height:3, background:STATUS_COLOR[t.status]||"#333" }}/>
                <div style={{ padding:"14px 16px" }}>
                  {/* Header */}
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                    <div>
                      <div style={{ color:"#fff", fontWeight:800, fontSize:14 }}>
                        {isFrom ? `→ Propuesta a ${t.to}` : `← Propuesta de ${t.from}`}
                      </div>
                      <span style={{ color:STATUS_COLOR[t.status], fontSize:11, fontWeight:700 }}>{STATUS_LABEL[t.status]||t.status}</span>
                    </div>
                    <span style={{ color:"#444", fontSize:11 }}>{t.createdAt}</span>
                  </div>

                  {/* Cards exchange visual */}
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14, background:"#0f0f0f", borderRadius:10, padding:"12px" }}>
                    <div style={{ textAlign:"center", flex:1 }}>
                      <div style={{ color:"#888", fontSize:9, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>Ofrecés</div>
                      <div style={{ display:"flex", justifyContent:"center", marginBottom:6 }}>
                        {mc1 ? <TCGCard card={mc1} large={false}/> : <div style={{ width:60, height:84, borderRadius:7, background:"#111", border:"1px solid #222", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🎴</div>}
                      </div>
                      <div style={{ color:"#fff", fontSize:11, fontWeight:700 }}>{t.myCard}</div>
                      <GradeBadge grade={t.myGrade}/>
                    </div>
                    <div style={{ fontSize:24, color:"#333" }}>⇄</div>
                    <div style={{ textAlign:"center", flex:1 }}>
                      <div style={{ color:"#888", fontSize:9, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>A cambio de</div>
                      <div style={{ display:"flex", justifyContent:"center", marginBottom:6 }}>
                        {mc2 ? <TCGCard card={mc2} large={false}/> : <div style={{ width:60, height:84, borderRadius:7, background:"#111", border:"1px solid #222", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🎴</div>}
                      </div>
                      <div style={{ color:"#fff", fontSize:11, fontWeight:700 }}>{t.theirCard}</div>
                    </div>
                  </div>

                  {t.message && <div style={{ color:"#666", fontSize:12, fontStyle:"italic", marginBottom:10, padding:"8px 12px", background:"#111", borderRadius:8 }}>"{t.message}"</div>}
                  {!isFrom && t.status==="pending" && (
                    <div style={{ display:"flex", gap:8, marginBottom:12 }}>
                      <button onClick={()=>respondTrade(t.id,true)} style={{ flex:1, background:"#14532d", border:"1px solid #166534", borderRadius:8, padding:"10px 0", color:"#4ade80", fontWeight:800, fontSize:13, cursor:"pointer" }}>✅ Aceptar intercambio</button>
                      <button onClick={()=>respondTrade(t.id,false)} style={{ flex:0.5, background:"#450a0a", border:"1px solid #991b1b", borderRadius:8, padding:"10px 0", color:"#f87171", fontWeight:700, fontSize:13, cursor:"pointer" }}>❌ Rechazar</button>
                    </div>
                  )}

                  {/* Shipping section */}
                  {(t.status==="shipping"||t.status==="completed") && (
                    <div style={{ background:"#0f0f0f", border:"1px solid #1e1e1e", borderRadius:12, padding:"14px", marginBottom:12 }}>
                      <div style={{ color:"#f97316", fontWeight:700, fontSize:13, marginBottom:12 }}>📦 Coordinación de envío postal</div>

                      {/* Safety tips */}
                      <div style={{ background:"#0a0a0a", border:"1px solid #1a1a1a", borderRadius:8, padding:"10px 12px", marginBottom:12 }}>
                        <div style={{ color:"#888", fontSize:10, fontWeight:700, marginBottom:6 }}>⚠️ Recomendaciones</div>
                        {["Empaquetá la carta en sleeve + toploader + sobre acolchado","Sacá foto antes de enviar como prueba","Siempre usá envío con seguimiento","Acordá con el otro usuario el método de envío por el chat"].map((tip,i)=>(
                          <div key={i} style={{ display:"flex", gap:6, marginBottom:4 }}><span style={{ color:"#f97316", fontSize:10 }}>→</span><span style={{ color:"#555", fontSize:10 }}>{tip}</span></div>
                        ))}
                      </div>

                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                        {/* My side */}
                        <div style={{ background:"#0a0a0a", border:"1px solid #1a1a1a", borderRadius:10, padding:"10px" }}>
                          <div style={{ color:"#888", fontSize:9, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Tu envío ({user})</div>
                          {(() => {
                            const myStatus = ship[`${mySide}Status`]||"pending";
                            const st = SHIP_STATUS_LIST.find(s=>s.v===myStatus);
                            return <div style={{ background:st?.color+"22", border:`1px solid ${st?.color}`, borderRadius:5, padding:"3px 8px", fontSize:10, fontWeight:700, color:st?.color, marginBottom:8, display:"inline-block" }}>{st?.l}</div>;
                          })()}
                          <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                            <select value={ship[`${mySide}Method`]||""} onChange={e=>updateShipping(t.id,{[`${mySide}Method`]:e.target.value})} style={{ ...inp, fontSize:10, padding:"5px 7px" }}>
                              <option value="">Método de envío...</option>
                              {SHIPPING_METHODS.map(m=><option key={m.v} value={m.v}>{m.l} — {m.est}</option>)}
                            </select>
                            <input value={ship[`${mySide}Tracking`]||""} onChange={e=>updateShipping(t.id,{[`${mySide}Tracking`]:e.target.value})} placeholder="N° de seguimiento" style={{ ...inp, fontSize:10, padding:"5px 7px" }}/>
                            <select value={ship[`${mySide}Status`]||"pending"} onChange={e=>updateShipping(t.id,{[`${mySide}Status`]:e.target.value})} style={{ ...sel, fontSize:10, padding:"5px 7px" }}>
                              {SHIP_STATUS_LIST.map(s=><option key={s.v} value={s.v}>{s.l}</option>)}
                            </select>
                          </div>
                        </div>

                        {/* Their side */}
                        <div style={{ background:"#0a0a0a", border:"1px solid #1a1a1a", borderRadius:10, padding:"10px" }}>
                          <div style={{ color:"#888", fontSize:9, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Envío de {isFrom?t.to:t.from}</div>
                          {(() => {
                            const theirSide = mySide==="from"?"to":"from";
                            const theirStatus = ship[`${theirSide}Status`]||"pending";
                            const st = SHIP_STATUS_LIST.find(s=>s.v===theirStatus);
                            return <div style={{ background:st?.color+"22", border:`1px solid ${st?.color}`, borderRadius:5, padding:"3px 8px", fontSize:10, fontWeight:700, color:st?.color, marginBottom:8, display:"inline-block" }}>{st?.l}</div>;
                          })()}
                          {ship[`${mySide==="from"?"to":"from"}Tracking`] && (
                            <div style={{ marginTop:6 }}>
                              <div style={{ color:"#555", fontSize:9, marginBottom:4 }}>N° seguimiento:</div>
                              <span style={{ color:"#ccc", fontSize:10, fontFamily:"monospace" }}>{ship[`${mySide==="from"?"to":"from"}Tracking`]}</span>
                              {ship[`${mySide==="from"?"to":"from"}Method`] && (() => {
                                const m = SHIPPING_METHODS.find(x=>x.v===ship[`${mySide==="from"?"to":"from"}Method`]);
                                return m?.url ? <a href={m.url} target="_blank" rel="noreferrer" style={{ display:"block", marginTop:5, background:"#1e3a5f", color:"#60a5fa", borderRadius:5, padding:"3px 8px", fontSize:10, textDecoration:"none", textAlign:"center" }}>Rastrear →</a> : null;
                              })()}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Progress */}
                      <div style={{ display:"flex", gap:0, marginTop:10 }}>
                        {SHIP_STATUS_LIST.map((st,i)=>{
                          const fromIdx = SHIP_STATUS_LIST.findIndex(s=>s.v===ship.fromStatus);
                          const toIdx   = SHIP_STATUS_LIST.findIndex(s=>s.v===ship.toStatus);
                          const active  = fromIdx>=i && toIdx>=i;
                          return <div key={st.v} style={{ flex:1, height:4, background:active?st.color:"#1a1a1a", borderRadius:i===0?"2px 0 0 2px":i===SHIP_STATUS_LIST.length-1?"0 2px 2px 0":"0", transition:"background 0.3s" }}/>;
                        })}
                      </div>
                    </div>
                  )}

                  {/* Chat + calls */}
                  <div style={{ display:"flex", gap:8, marginBottom: isChatOpen?10:0 }}>
                    <button onClick={()=>setChatOpen(isChatOpen?null:t.id)} style={{ background:"#111", border:"1px solid #222", borderRadius:7, padding:"6px 14px", color:"#888", fontSize:12, cursor:"pointer" }}>
                      💬 Chat {t.messages.length>0?`(${t.messages.length})`:""}
                    </button>
                    {(t.status==="shipping"||t.status==="pending"||t.status==="accepted") && (
                      <>
                        <button onClick={()=>sendCallLink(t.id,"meet")} style={{ background:"linear-gradient(135deg,#1a73e8,#0d5fc7)", border:"none", borderRadius:7, padding:"6px 12px", color:"#fff", fontSize:11, cursor:"pointer", fontWeight:700 }}>📹 Meet</button>
                        <button onClick={()=>sendCallLink(t.id,"zoom")} style={{ background:"linear-gradient(135deg,#2D8CFF,#1A5CCC)", border:"none", borderRadius:7, padding:"6px 12px", color:"#fff", fontSize:11, cursor:"pointer", fontWeight:700 }}>📞 Zoom</button>
                        <button onClick={()=>sendCallLink(t.id,"audio")} style={{ background:"linear-gradient(135deg,#34a853,#1e7a35)", border:"none", borderRadius:7, padding:"6px 12px", color:"#fff", fontSize:11, cursor:"pointer", fontWeight:700 }}>🎙️ Audio</button>
                      </>
                    )}
                  </div>

                  {isChatOpen && (
                    <div style={{ background:"#080808", border:"1px solid #1a1a1a", borderRadius:10, overflow:"hidden" }}>
                      <div ref={chatRef} style={{ maxHeight:180, overflowY:"auto", padding:"10px 12px", display:"flex", flexDirection:"column", gap:8 }}>
                        {t.messages.length===0 && <div style={{ color:"#333", fontSize:12, textAlign:"center" }}>Sin mensajes aún.</div>}
                        {t.messages.map((m,i)=>{
                          const isCall = m.text.startsWith("VIDEOCALL:") || m.text.startsWith("AUDIOCALL:");
                          if (isCall) {
                            const parts = m.text.split(":");
                            const type = parts[0]; const platform = parts[1];
                            const link = parts.slice(2,-1).join(":");
                            const caller = parts[parts.length-1];
                            const isVideo = type==="VIDEOCALL"; const isZoom = platform==="zoom";
                            const color = isZoom?"#2D8CFF":isVideo?"#1a73e8":"#34a853";
                            return (
                              <div key={i} style={{ background:`linear-gradient(135deg,${isZoom?"#0a1f44":"#0a1a38"},${isZoom?"#0d3a7a":"#1a2f5a"})`, border:`1.5px solid ${color}`, borderRadius:12, padding:"12px 14px" }}>
                                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                                  <span style={{ fontSize:20 }}>{isVideo?"📹":"🎙️"}</span>
                                  <div>
                                    <div style={{ color:"#fff", fontWeight:700, fontSize:13 }}>{isVideo?"Videollamada":"Llamada de audio"}</div>
                                    <div style={{ color:"#888", fontSize:10 }}>{isZoom?"Zoom":"Google Meet"} · Convocado por {caller}</div>
                                  </div>
                                </div>
                                <div style={{ display:"flex", gap:8 }}>
                                  <a href={link} target="_blank" rel="noreferrer" style={{ flex:1, background:color, color:"#fff", borderRadius:8, padding:"8px 0", textDecoration:"none", textAlign:"center", fontWeight:800, fontSize:12, display:"block" }}>✅ Unirse</a>
                                  <button style={{ background:"#1a1a1a", border:"1px solid #333", color:"#666", borderRadius:8, padding:"8px 12px", cursor:"pointer", fontSize:11 }}>❌</button>
                                </div>
                              </div>
                            );
                          }
                          return (
                            <div key={i} style={{ display:"flex", flexDirection:m.from===user?"row-reverse":"row", gap:8, alignItems:"flex-end" }}>
                              <div style={{ background:m.from===user?"#1e3a5f":"#1a1a1a", borderRadius:10, padding:"6px 10px", maxWidth:"78%" }}>
                                <div style={{ color:"#555", fontSize:9, marginBottom:2 }}>{m.from} · {m.time}</div>
                                <div style={{ color:"#ccc", fontSize:12 }}>{m.text}</div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div style={{ display:"flex", gap:8, padding:"8px 10px", borderTop:"1px solid #1a1a1a" }}>
                        <input value={chatMsg} onChange={e=>setChatMsg(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&chatMsg.trim()){sendMsg(t.id,chatMsg);setChatMsg("");}}} placeholder="Escribí un mensaje..." style={{ ...inp, flex:1, padding:"7px 10px", fontSize:12 }}/>
                        <button onClick={()=>{if(chatMsg.trim()){sendMsg(t.id,chatMsg);setChatMsg("");}}} style={{ background:"#2563eb", border:"none", borderRadius:7, padding:"7px 14px", color:"#fff", fontSize:12, cursor:"pointer" }}>→</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── PROPOSE MODAL ── */}
      {proposing && (
        <div onClick={()=>setProposing(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.88)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:20, backdropFilter:"blur(6px)" }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:"#0a0a0a", border:"1px solid #166534", borderRadius:16, maxWidth:480, width:"100%", padding:"24px" }}>
            <div style={{ color:"#fff", fontWeight:900, fontSize:18, marginBottom:4 }}>🤝 Proponer intercambio físico</div>
            <div style={{ color:"#555", fontSize:12, marginBottom:18 }}>A <span style={{ color:"#4ade80", fontWeight:700 }}>{proposing.toUser}</span> por su carta <span style={{ color:"#fbbf24", fontWeight:700 }}>{proposing.theirCard}</span></div>

            <div style={{ background:"#111", borderRadius:10, padding:"12px 14px", marginBottom:16, display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:24 }}>📤</span>
              <div>
                <div style={{ color:"#888", fontSize:10, textTransform:"uppercase", letterSpacing:1 }}>Querés</div>
                <div style={{ color:"#fbbf24", fontWeight:700, fontSize:14 }}>{proposing.theirCard}</div>
              </div>
              <span style={{ fontSize:20, color:"#333", margin:"0 8px" }}>⇄</span>
              <div>
                <div style={{ color:"#888", fontSize:10, textTransform:"uppercase", letterSpacing:1 }}>Ofrecés</div>
                <div style={{ color:"#4ade80", fontWeight:700, fontSize:14 }}>{propForm.myCard||"(tu carta)"}</div>
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
              <div>
                <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Tu carta a ofrecer *</div>
                <input style={inp} value={propForm.myCard} onChange={e=>setPropForm({...propForm,myCard:e.target.value})} placeholder="Ej: Pikachu VMAX"/>
              </div>
              <div>
                <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Condición de tu carta</div>
                <select style={sel} value={propForm.myGrade} onChange={e=>setPropForm({...propForm,myGrade:e.target.value})}>
                  {GRADES.map(g=><option key={g.v} value={g.v}>{g.l}</option>)}
                </select>
              </div>
            </div>
            <div style={{ marginBottom:18 }}>
              <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Mensaje (opcional)</div>
              <textarea style={{ ...inp, resize:"vertical", minHeight:60 }} value={propForm.message} onChange={e=>setPropForm({...propForm,message:e.target.value})} placeholder="Ej: La carta está en perfecto estado, la tengo en sleeve desde que la compré..."/>
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={sendProposal} style={{ flex:1, background:"#fff", color:"#000", border:"none", borderRadius:9, padding:"12px 0", fontWeight:800, fontSize:14, cursor:"pointer" }}>✅ Enviar propuesta</button>
              <button onClick={()=>setProposing(null)} style={{ background:"#1a1a1a", border:"1px solid #222", color:"#666", borderRadius:9, padding:"12px 18px", cursor:"pointer", fontSize:13 }}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── MARKETPLACE: COMPRA Y VENTA DE CARTAS FÍSICAS ────────────────────────────
function Marketplace({ user }) {
  const STORAGE_KEY = "thebesttrade-market-v1";
  const [listings, setListings] = useState([]);
  const [activeTab, setActiveTab] = useState("browse");
  const [showForm, setShowForm] = useState(false);
  const [filterType, setFilterType] = useState("all"); // all | sale | auction
  const [filterRarity, setFilterRarity] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQ, setSearchQ] = useState("");
  const [buyModal, setBuyModal] = useState(null);
  const [offerModal, setOfferModal] = useState(null);
  const [offerAmount, setOfferAmount] = useState("");
  const [form, setForm] = useState({
    name:"", set:"", number:"", grade:"NM", price:"", type:"sale",
    description:"", accepts_trade:false, auction_end:"",
  });
  const [listingPhotos, setListingPhotos] = useState({ front:null, back:null });

  useEffect(() => {
    if (!window.storage) return;
    window.storage.get(STORAGE_KEY, true).then(r => {
      if (r?.value) setListings(JSON.parse(r.value));
    }).catch(() => {});
  }, []);

  const persist = async next => {
    setListings(next);
    if (window.storage) try { await window.storage.set(STORAGE_KEY, JSON.stringify(next), true); } catch {}
  };

  const publish = () => {
    if (!form.name.trim() || !form.price || !user) return;
    // photos optional
    const listing = {
      ...form,
      id: Date.now(),
      seller: user,
      price: Number(form.price),
      createdAt: new Date().toLocaleDateString(),
      status: "active",
      offers: [],
      views: 0,
      photos: listingPhotos,
    };
    persist([listing, ...listings]);
    setForm({ name:"", set:"", number:"", grade:"NM", price:"", type:"sale", description:"", accepts_trade:false, auction_end:"" });
    setListingPhotos({ front:null, back:null });
    setShowForm(false);
    setActiveTab("mylistings");
  };

  const sendOffer = (listingId) => {
    if (!offerAmount || !user) return;
    const updated = listings.map(l => {
      if (l.id !== listingId) return l;
      const offer = { from: user, amount: Number(offerAmount), status:"pending", date: new Date().toLocaleDateString() };
      return { ...l, offers: [...(l.offers||[]), offer] };
    });
    persist(updated);
    setOfferModal(null);
    setOfferAmount("");
  };

  const respondOffer = (listingId, fromUser, accept) => {
    const updated = listings.map(l => {
      if (l.id !== listingId) return l;
      const newOffers = (l.offers||[]).map(o => o.from===fromUser ? {...o, status: accept?"accepted":"rejected"} : o);
      return { ...l, offers: newOffers, status: accept ? "reserved" : l.status };
    });
    persist(updated);
  };

  const markSold = id => persist(listings.map(l => l.id===id ? {...l, status:"sold"} : l));
  const deleteListing = id => persist(listings.filter(l => l.id!==id));

  const matchedCard = name => ALL_CARDS.find(c =>
    c.name.toLowerCase().includes(name.toLowerCase()) ||
    name.toLowerCase().includes(c.name.toLowerCase())
  );

  // Filter + sort
  let filtered = listings.filter(l => {
    if (filterType !== "all" && l.type !== filterType) return false;
    if (filterRarity && matchedCard(l.name)?.rarity !== filterRarity) return false;
    if (searchQ && !l.name.toLowerCase().includes(searchQ.toLowerCase()) && !l.seller.toLowerCase().includes(searchQ.toLowerCase())) return false;
    return true;
  });
  if (sortBy === "price_asc")  filtered = [...filtered].sort((a,b) => a.price - b.price);
  if (sortBy === "price_desc") filtered = [...filtered].sort((a,b) => b.price - a.price);
  if (sortBy === "newest")     filtered = [...filtered].sort((a,b) => b.id - a.id);

  const myListings = listings.filter(l => l.seller === user);
  const allRarities = [...new Set(ALL_CARDS.map(c => c.rarity))].sort();

  const GRADE_COLOR = { PSA10:"#FFD700", PSA9:"#C0C0C0", NM:"#22c55e", LP:"#84cc16", MP:"#f97316", HP:"#ef4444", DMG:"#6b7280" };
  const TYPE_BADGE = { sale:{ bg:"#14532d", color:"#4ade80", l:"💰 Venta directa" }, auction:{ bg:"#1e3a5f", color:"#60a5fa", l:"🔨 Subasta" } };
  const STATUS_STYLE = { active:{ color:"#22c55e", l:"Activo" }, sold:{ color:"#6b7280", l:"Vendido" }, reserved:{ color:"#f97316", l:"Reservado" } };

  return (
    <div>
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div>
          <div style={{ color:"#fff", fontWeight:900, fontSize:18 }}>🛒 Mercado de cartas físicas</div>
          <div style={{ color:"#555", fontSize:12, marginTop:2 }}>Comprá y vendé cartas TCG físicas con envío postal</div>
        </div>
        {user && (
          <button onClick={()=>setShowForm(v=>!v)} style={{ background:showForm?"#1a1a1a":"#fff", color:showForm?"#666":"#000", border:"none", borderRadius:9, padding:"9px 18px", fontWeight:800, fontSize:13, cursor:"pointer" }}>
            {showForm ? "✕ Cancelar" : "+ Publicar carta"}
          </button>
        )}
      </div>

      {/* Publish form */}
      {showForm && user && (
        <div style={{ background:"#0a0a0a", border:"1px solid #1a1a1a", borderRadius:14, padding:22, marginBottom:20 }}>
          <div style={{ color:"#fff", fontWeight:800, fontSize:15, marginBottom:16 }}>📋 Publicar carta a la venta</div>

          {/* Type selector */}
          <div style={{ display:"flex", gap:10, marginBottom:16 }}>
            {[{v:"sale",l:"💰 Precio fijo"},{v:"auction",l:"🔨 Subasta / Oferta libre"}].map(({v,l})=>(
              <button key={v} onClick={()=>setForm({...form,type:v})} style={{ flex:1, background:form.type===v?"#fff":"#111", color:form.type===v?"#000":"#555", border:`1px solid ${form.type===v?"#fff":"#222"}`, borderRadius:9, padding:"10px 0", fontWeight:form.type===v?800:400, fontSize:13, cursor:"pointer" }}>
                {l}
              </button>
            ))}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
            <div>
              <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Nombre de la carta *</div>
              <input style={inp} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Ej: Charizard VMAX"/>
            </div>
            <div>
              <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Condición *</div>
              <select style={sel} value={form.grade} onChange={e=>setForm({...form,grade:e.target.value})}>
                {GRADES.map(g=><option key={g.v} value={g.v}>{g.l}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:12 }}>
            <div>
              <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>
                {form.type==="sale" ? "Precio (USD) *" : "Precio base (USD)"}
              </div>
              <input style={inp} type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="0.00"/>
            </div>
            <div>
              <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Set</div>
              <input style={inp} value={form.set} onChange={e=>setForm({...form,set:e.target.value})} placeholder="Ej: Base Set"/>
            </div>
            <div>
              <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Número</div>
              <input style={inp} value={form.number} onChange={e=>setForm({...form,number:e.target.value})} placeholder="Ej: 4/102"/>
            </div>
          </div>

          <div style={{ marginBottom:12 }}>
            <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Descripción del estado físico</div>
            <textarea style={{ ...inp, resize:"vertical", minHeight:60 }} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describí el estado real de la carta: bordes, superficie, centering..."/>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
            <label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", background:"#111", border:"1px solid #1e1e1e", borderRadius:8, padding:"8px 14px" }}>
              <input type="checkbox" checked={form.accepts_trade} onChange={e=>setForm({...form,accepts_trade:e.target.checked})} style={{ width:15, height:15, cursor:"pointer" }}/>
              <span style={{ color:"#ccc", fontSize:13 }}>🔄 También acepto intercambios</span>
            </label>
          </div>

          <button onClick={publish} style={{ background:"#fff", color:"#000", border:"none", borderRadius:9, padding:"12px 32px", fontWeight:800, fontSize:14, cursor:"pointer", width:"100%" }}>
            🚀 Publicar ahora
          </button>
        </div>
      )}

      {/* Sub-tabs */}
      <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
        {[{id:"browse",l:`🛍️ Explorar (${listings.filter(l=>l.status==="active").length})`},{id:"mylistings",l:`📋 Mis publicaciones (${myListings.length})`}].map(({id,l})=>(
          <button key={id} onClick={()=>setActiveTab(id)} style={{ background:activeTab===id?"#fff":"transparent", color:activeTab===id?"#000":"#555", border:`1px solid ${activeTab===id?"#fff":"#1e1e1e"}`, borderRadius:9, padding:"7px 16px", fontSize:12, fontWeight:activeTab===id?800:400, cursor:"pointer" }}>
            {l}
          </button>
        ))}
      </div>

      {/* BROWSE TAB */}
      {activeTab === "browse" && (
        <div>
          {/* Filters */}
          <div style={{ background:"#0a0a0a", border:"1px solid #1a1a1a", borderRadius:12, padding:"14px 16px", marginBottom:16, display:"flex", gap:10, flexWrap:"wrap", alignItems:"center" }}>
            <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="🔍 Buscar carta o vendedor..." style={{ ...inp, flex:2, minWidth:160, padding:"8px 12px", fontSize:12 }}/>
            <select value={filterType} onChange={e=>setFilterType(e.target.value)} style={{ ...sel, flex:1, minWidth:120, padding:"8px 10px", fontSize:12 }}>
              <option value="all">Todos los tipos</option>
              <option value="sale">💰 Precio fijo</option>
              <option value="auction">🔨 Subasta</option>
            </select>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{ ...sel, flex:1, minWidth:140, padding:"8px 10px", fontSize:12 }}>
              <option value="newest">Más recientes</option>
              <option value="price_asc">Precio: menor a mayor</option>
              <option value="price_desc">Precio: mayor a menor</option>
            </select>
            {(searchQ||filterType!=="all"||sortBy!=="newest") && (
              <button onClick={()=>{setSearchQ("");setFilterType("all");setSortBy("newest");}} style={{ background:"#1a1a1a", border:"1px solid #222", borderRadius:8, padding:"8px 12px", color:"#666", fontSize:11, cursor:"pointer" }}>✕ Limpiar</button>
            )}
          </div>

          {filtered.filter(l=>l.status==="active").length === 0 && (
            <div style={{ textAlign:"center", color:"#333", padding:"40px 20px" }}>
              <div style={{ fontSize:44, marginBottom:12 }}>🛒</div>
              <div style={{ fontSize:13 }}>No hay cartas a la venta en este momento.</div>
              {user && <div style={{ fontSize:12, color:"#444", marginTop:8 }}>¡Sé el primero en publicar!</div>}
            </div>
          )}

          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {filtered.filter(l=>l.status==="active").map(listing => {
              const mc = matchedCard(listing.name);
              const tb = TYPE_BADGE[listing.type] || TYPE_BADGE.sale;
              const gc = GRADE_COLOR[listing.grade] || "#888";
              const marketPrice = mc?.price || 0;
              const diff = marketPrice > 0 ? ((listing.price - marketPrice) / marketPrice * 100).toFixed(0) : null;

              return (
                <div key={listing.id} style={{ background:"#0a0a0a", border:"1px solid #161616", borderRadius:14, overflow:"hidden" }}>
                  {/* Top accent */}
                  <div style={{ height:3, background:`linear-gradient(90deg,${tb.bg === "#14532d" ? "#22c55e" : "#3b82f6"},transparent)` }}/>
                  <div style={{ padding:"16px 18px", display:"flex", gap:14, alignItems:"flex-start" }}>

                    {/* Card preview */}
                    <div style={{ flexShrink:0, width:75 }}>
                      {mc ? <TCGCard card={mc} large={false}/> :
                        <div style={{ width:75, height:105, borderRadius:8, background:"#111", border:"1px solid #222", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:4 }}>
                          <span style={{ fontSize:26 }}>🎴</span>
                          <span style={{ color:"#444", fontSize:7, textAlign:"center", padding:"0 4px" }}>{listing.name}</span>
                        </div>
                      }
                    </div>

                    <div style={{ flex:1, minWidth:0 }}>
                      {/* Title row */}
                      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:6, gap:8, flexWrap:"wrap" }}>
                        <div>
                          <div style={{ color:"#fff", fontWeight:900, fontSize:16, marginBottom:4 }}>{listing.name}</div>
                          <div style={{ display:"flex", gap:6, flexWrap:"wrap", alignItems:"center" }}>
                            <span style={{ background:tb.bg, color:tb.color, borderRadius:5, padding:"2px 8px", fontSize:10, fontWeight:700 }}>{tb.l}</span>
                            <span style={{ background:gc+"22", color:gc, border:`1px solid ${gc}`, borderRadius:5, padding:"2px 8px", fontSize:10, fontWeight:700 }}>{listing.grade}</span>
                            {listing.accepts_trade && <span style={{ background:"#1e3a5f", color:"#60a5fa", borderRadius:5, padding:"2px 8px", fontSize:10, fontWeight:700 }}>🔄 Acepta trade</span>}
                          </div>
                        </div>
                        {/* Price */}
                        <div style={{ textAlign:"right", flexShrink:0 }}>
                          <div style={{ color:"#fbbf24", fontWeight:900, fontSize:22, letterSpacing:-0.5 }}>${listing.price.toFixed(2)}</div>
                          <div style={{ color:"#555", fontSize:10 }}>USD</div>
                          {diff !== null && (
                            <div style={{ color: Number(diff) > 15 ? "#ef4444" : Number(diff) < -15 ? "#22c55e" : "#888", fontSize:10, marginTop:1 }}>
                              {Number(diff) > 0 ? `+${diff}%` : `${diff}%`} vs mercado
                            </div>
                          )}
                        </div>
                      </div>

                      {(listing.set||listing.number) && (
                        <div style={{ color:"#555", fontSize:12, marginBottom:4 }}>{listing.set}{listing.set&&listing.number?" · ":""}{listing.number}</div>
                      )}
                      {listing.description && (
                        <div style={{ color:"#666", fontSize:12, fontStyle:"italic", marginBottom:6 }}>"{listing.description}"</div>
                      )}

                      {/* Market price reference */}
                      {mc && (
                        <div style={{ display:"flex", gap:14, marginBottom:8 }}>
                          {[{l:"Valor TCG",v:`$${mc.price.toFixed(2)}`},{l:"PSA 10",v:`$${(mc.price*8).toFixed(0)}`},{l:"NM",v:`$${mc.price.toFixed(0)}`}].map(({l,v})=>(
                            <div key={l} style={{ textAlign:"center" }}>
                              <div style={{ color:"#444", fontSize:9 }}>{l}</div>
                              <div style={{ color:"#888", fontSize:11, fontWeight:600 }}>{v}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div style={{ color:"#444", fontSize:11, marginBottom:10 }}>
                        👤 <span style={{ color:"#666" }}>{listing.seller}</span> · {listing.createdAt}
                        {listing.offers?.length > 0 && <span style={{ color:"#60a5fa", marginLeft:8 }}>{listing.offers.length} oferta{listing.offers.length!==1?"s":""}</span>}
                      </div>

                      {/* Action buttons */}
                      {/* Show listing photos */}
                      {listing.photos?.front && (
                        <div style={{ display:"flex", gap:8, marginBottom:10 }}>
                          <PhotoThumb label="Frente" src={listing.photos.front}/>
                          <PhotoThumb label="Reverso" src={listing.photos.back}/>
                        </div>
                      )}

                      {user && user !== listing.seller && (
                        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                          {listing.type === "sale" ? (
                            <button onClick={()=>setBuyModal(listing)} style={{ background:"linear-gradient(135deg,#fbbf24,#f59e0b)", border:"none", borderRadius:9, padding:"9px 20px", color:"#000", fontWeight:800, fontSize:13, cursor:"pointer" }}>
                              💰 Comprar — ${listing.price.toFixed(2)}
                            </button>
                          ) : (
                            <button onClick={()=>{setOfferModal(listing);setOfferAmount(listing.price.toString());}} style={{ background:"linear-gradient(135deg,#3b82f6,#2563eb)", border:"none", borderRadius:9, padding:"9px 20px", color:"#fff", fontWeight:800, fontSize:13, cursor:"pointer" }}>
                              🔨 Hacer oferta
                            </button>
                          )}
                          {listing.type === "sale" && (
                            <button onClick={()=>{setOfferModal(listing);setOfferAmount(listing.price.toString());}} style={{ background:"#1a1a1a", border:"1px solid #2a2a2a", borderRadius:9, padding:"9px 16px", color:"#888", fontSize:12, cursor:"pointer" }}>
                              💬 Contraoferta
                            </button>
                          )}
                        </div>
                      )}
                      {user === listing.seller && <div style={{ color:"#555", fontSize:12 }}>Esta es tu publicación</div>}
                      {!user && <div style={{ color:"#555", fontSize:12 }}>Creá tu perfil para comprar</div>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MY LISTINGS TAB */}
      {activeTab === "mylistings" && (
        <div>
          {!user && <div style={{ color:"#555", fontSize:13, padding:"20px 0" }}>Creá tu perfil para publicar cartas.</div>}
          {user && myListings.length === 0 && (
            <div style={{ textAlign:"center", color:"#333", padding:"40px 20px" }}>
              <div style={{ fontSize:44, marginBottom:12 }}>📋</div>
              <div style={{ fontSize:13 }}>Todavía no publicaste cartas. ¡Empezá a vender!</div>
            </div>
          )}
          {myListings.map(listing => {
            const mc = matchedCard(listing.name);
            const ss = STATUS_STYLE[listing.status] || STATUS_STYLE.active;
            const pendingOffers = (listing.offers||[]).filter(o=>o.status==="pending");

            return (
              <div key={listing.id} style={{ background:"#0a0a0a", border:`1px solid ${ss.color}33`, borderRadius:14, padding:"16px 18px", marginBottom:12 }}>
                <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                  <div style={{ flexShrink:0, width:70 }}>
                    {mc ? <TCGCard card={mc} large={false}/> :
                      <div style={{ width:70, height:98, borderRadius:7, background:"#111", border:"1px solid #222", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🎴</div>
                    }
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                      <div>
                        <div style={{ color:"#fff", fontWeight:800, fontSize:15 }}>{listing.name}</div>
                        <div style={{ display:"flex", gap:6, marginTop:4 }}>
                          <span style={{ color:ss.color, background:ss.color+"22", border:`1px solid ${ss.color}`, borderRadius:5, padding:"2px 8px", fontSize:10, fontWeight:700 }}>{ss.l}</span>
                          <span style={{ color:GRADE_COLOR[listing.grade]||"#888", fontSize:10, fontWeight:700 }}>{listing.grade}</span>
                        </div>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ color:"#fbbf24", fontWeight:900, fontSize:18 }}>${listing.price.toFixed(2)} USD</div>
                        <div style={{ color:"#555", fontSize:10 }}>{listing.type==="sale"?"Precio fijo":"Subasta"}</div>
                      </div>
                    </div>

                    {/* Pending offers */}
                    {pendingOffers.length > 0 && (
                      <div style={{ background:"#111", border:"1px solid #1e1e1e", borderRadius:10, padding:"10px 12px", marginBottom:10 }}>
                        <div style={{ color:"#fbbf24", fontSize:11, fontWeight:700, marginBottom:8 }}>🔔 {pendingOffers.length} oferta{pendingOffers.length!==1?"s":""} pendiente{pendingOffers.length!==1?"s":""}</div>
                        {pendingOffers.map((o,i)=>(
                          <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"6px 0", borderBottom:i<pendingOffers.length-1?"1px solid #1a1a1a":"none" }}>
                            <div>
                              <span style={{ color:"#ccc", fontSize:12, fontWeight:600 }}>👤 {o.from}</span>
                              <span style={{ color:"#fbbf24", fontSize:13, fontWeight:800, marginLeft:10 }}>${Number(o.amount).toFixed(2)}</span>
                              <span style={{ color:"#555", fontSize:10, marginLeft:6 }}>· {o.date}</span>
                            </div>
                            <div style={{ display:"flex", gap:6 }}>
                              <button onClick={()=>respondOffer(listing.id,o.from,true)} style={{ background:"#14532d", border:"none", borderRadius:6, padding:"4px 12px", color:"#4ade80", fontSize:11, cursor:"pointer", fontWeight:700 }}>✓ Aceptar</button>
                              <button onClick={()=>respondOffer(listing.id,o.from,false)} style={{ background:"#450a0a", border:"none", borderRadius:6, padding:"4px 10px", color:"#f87171", fontSize:11, cursor:"pointer" }}>✕</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div style={{ display:"flex", gap:8 }}>
                      {listing.status==="active" && <button onClick={()=>markSold(listing.id)} style={{ background:"#1a1a1a", border:"1px solid #2a2a2a", borderRadius:7, padding:"6px 14px", color:"#888", fontSize:12, cursor:"pointer" }}>✅ Marcar vendida</button>}
                      <button onClick={()=>deleteListing(listing.id)} style={{ background:"transparent", border:"1px solid #1e1e1e", borderRadius:7, padding:"6px 12px", color:"#444", fontSize:11, cursor:"pointer" }}>Eliminar</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* BUY MODAL */}
      {buyModal && (
        <div onClick={()=>setBuyModal(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.92)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:20, backdropFilter:"blur(8px)" }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:"#0a0a0a", border:"2px solid #fbbf24", borderRadius:16, maxWidth:440, width:"100%", padding:"24px" }}>
            <div style={{ color:"#fbbf24", fontWeight:900, fontSize:20, marginBottom:4 }}>💰 Confirmar compra</div>
            <div style={{ color:"#555", fontSize:12, marginBottom:20 }}>El pago y el envío se coordinan directamente con el vendedor</div>

            <div style={{ background:"#111", borderRadius:12, padding:"16px", marginBottom:18 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ color:"#888", fontSize:12 }}>Carta</span>
                <span style={{ color:"#fff", fontWeight:700, fontSize:13 }}>{buyModal.name}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ color:"#888", fontSize:12 }}>Condición</span>
                <span style={{ color:GRADE_COLOR[buyModal.grade]||"#888", fontWeight:700, fontSize:13 }}>{buyModal.grade}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ color:"#888", fontSize:12 }}>Vendedor</span>
                <span style={{ color:"#ccc", fontSize:13 }}>👤 {buyModal.seller}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", paddingTop:10, borderTop:"1px solid #1e1e1e" }}>
                <span style={{ color:"#888", fontSize:12 }}>Precio total</span>
                <span style={{ color:"#fbbf24", fontWeight:900, fontSize:20 }}>${buyModal.price.toFixed(2)} USD</span>
              </div>
            </div>

            <div style={{ background:"#0f1e0f", border:"1px solid #166534", borderRadius:10, padding:"12px 14px", marginBottom:18 }}>
              <div style={{ color:"#4ade80", fontWeight:700, fontSize:12, marginBottom:8 }}>📋 Próximos pasos</div>
              {[
                "Contactá al vendedor por el chat de TheBestPokTrade",
                "Acordá el método de pago (transferencia, MercadoPago, etc.)",
                "Una vez confirmado el pago, el vendedor envía la carta",
                "Confirmá la recepción para completar la compra",
              ].map((s,i)=>(
                <div key={i} style={{ display:"flex", gap:8, marginBottom:5 }}>
                  <span style={{ color:"#22c55e", fontWeight:700, fontSize:11, flexShrink:0 }}>{i+1}.</span>
                  <span style={{ color:"#555", fontSize:11 }}>{s}</span>
                </div>
              ))}
            </div>

            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>{
                // Create a direct trade/purchase offer
                const offer = { from:user, amount:buyModal.price, status:"pending", date:new Date().toLocaleDateString() };
                const updated = listings.map(l => l.id===buyModal.id ? {...l, offers:[...(l.offers||[]),offer]} : l);
                persist(updated);
                setBuyModal(null);
                setActiveTab("mylistings");
              }} style={{ flex:1, background:"linear-gradient(135deg,#fbbf24,#f59e0b)", color:"#000", border:"none", borderRadius:9, padding:"12px 0", fontWeight:800, fontSize:14, cursor:"pointer" }}>
                ✅ Confirmar compra
              </button>
              <button onClick={()=>setBuyModal(null)} style={{ background:"#1a1a1a", border:"1px solid #222", color:"#666", borderRadius:9, padding:"12px 18px", cursor:"pointer" }}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {/* OFFER MODAL */}
      {offerModal && (
        <div onClick={()=>setOfferModal(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.92)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:20, backdropFilter:"blur(8px)" }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:"#0a0a0a", border:"2px solid #3b82f6", borderRadius:16, maxWidth:400, width:"100%", padding:"24px" }}>
            <div style={{ color:"#60a5fa", fontWeight:900, fontSize:18, marginBottom:4 }}>
              {offerModal.type==="auction" ? "🔨 Hacer oferta" : "💬 Contraoferta"}
            </div>
            <div style={{ color:"#555", fontSize:12, marginBottom:18 }}>
              Para: <span style={{ color:"#fff" }}>{offerModal.name}</span> de <span style={{ color:"#ccc" }}>{offerModal.seller}</span>
            </div>

            <div style={{ marginBottom:8 }}>
              <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Precio publicado</div>
              <div style={{ color:"#888", fontSize:16, fontWeight:700 }}>${offerModal.price.toFixed(2)} USD</div>
            </div>

            <div style={{ marginBottom:18 }}>
              <div style={{ color:"#555", fontSize:10, textTransform:"uppercase", letterSpacing:1, marginBottom:5 }}>Tu oferta (USD) *</div>
              <input style={{ ...inp, fontSize:18, fontWeight:700, color:"#60a5fa", textAlign:"center" }} type="number" value={offerAmount} onChange={e=>setOfferAmount(e.target.value)} placeholder="0.00"/>
            </div>

            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>sendOffer(offerModal.id)} style={{ flex:1, background:"linear-gradient(135deg,#3b82f6,#2563eb)", border:"none", borderRadius:9, padding:"12px 0", color:"#fff", fontWeight:800, fontSize:14, cursor:"pointer" }}>
                Enviar oferta
              </button>
              <button onClick={()=>setOfferModal(null)} style={{ background:"#1a1a1a", border:"1px solid #222", color:"#666", borderRadius:9, padding:"12px 18px", cursor:"pointer" }}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ── GLOBAL CHAT ──────────────────────────────────────────────────────────────
// Each conversation is stored at key: thebesttrade-chat-{userA}-{userB} (sorted)
// Inbox: thebesttrade-inbox-{user} → list of known contacts

function GlobalChat({ user }) {
  const [contacts, setContacts] = useState([]);
  const [activeChat, setActiveChat] = useState(null); // username string
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [newContact, setNewContact] = useState("");
  const [showAddContact, setShowAddContact] = useState(false);
  const [contactError, setContactError] = useState("");
  const chatRef = useRef(null);

  const chatKey = (a, b) => {
    const sorted = [a, b].sort();
    return `thebesttrade-chat-${sorted[0]}-${sorted[1]}`;
  };

  const inboxKey = (u) => `thebesttrade-inbox-${u}`;

  // Load contacts (inbox)
  const loadContacts = async () => {
    if (!window.storage || !user) return;
    try {
      const r = await window.storage.get(inboxKey(user), true);
      if (r?.value) setContacts(JSON.parse(r.value));
    } catch {}
  };

  // Load messages for active chat
  const loadMessages = async (otherUser) => {
    if (!window.storage || !user) return;
    try {
      const r = await window.storage.get(chatKey(user, otherUser), true);
      setMessages(r?.value ? JSON.parse(r.value) : []);
    } catch { setMessages([]); }
  };

  useEffect(() => { loadContacts(); }, [user]);
  useEffect(() => {
    if (activeChat) loadMessages(activeChat);
  }, [activeChat]);
  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  // Poll for new messages every 3s when chat is open
  useEffect(() => {
    if (!activeChat) return;
    const interval = setInterval(() => loadMessages(activeChat), 3000);
    return () => clearInterval(interval);
  }, [activeChat]);

  const persistMessages = async (otherUser, msgs) => {
    if (!window.storage) return;
    try { await window.storage.set(chatKey(user, otherUser), JSON.stringify(msgs), true); } catch {}
  };

  const persistContacts = async (list) => {
    setContacts(list);
    if (!window.storage) return;
    try { await window.storage.set(inboxKey(user), JSON.stringify(list), true); } catch {}
    // Also add self to other user's contact list so they see the conversation
  };

  const addContact = async () => {
    const name = newContact.trim();
    if (!name) return;
    if (name === user) { setContactError("No podés chatear con vos mismo"); return; }
    if (contacts.find(c => c.username === name)) { setContactError("Ya tenés esta conversación"); return; }
    setContactError("");
    const updated = [...contacts, { username:name, lastMsg:"", lastTime:"", unread:0 }];
    await persistContacts(updated);
    setNewContact("");
    setShowAddContact(false);
    setActiveChat(name);
  };

  const sendMessage = async () => {
    if (!newMsg.trim() || !activeChat) return;
    const msg = { from:user, text:newMsg.trim(), time:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}), date:new Date().toLocaleDateString(), id:Date.now() };
    const updated = [...messages, msg];
    setMessages(updated);
    setNewMsg("");
    await persistMessages(activeChat, updated);
    // Update contact last message
    const updatedContacts = contacts.map(c => c.username===activeChat ? {...c, lastMsg:msg.text, lastTime:msg.time} : c);
    await persistContacts(updatedContacts);
    // Also ensure other user has us in their contact list
    if (window.storage) {
      try {
        const r = await window.storage.get(inboxKey(activeChat), true);
        const theirContacts = r?.value ? JSON.parse(r.value) : [];
        if (!theirContacts.find(c => c.username === user)) {
          theirContacts.unshift({ username:user, lastMsg:msg.text, lastTime:msg.time, unread:1 });
          await window.storage.set(inboxKey(activeChat), JSON.stringify(theirContacts), true);
        } else {
          const updated2 = theirContacts.map(c => c.username===user ? {...c, lastMsg:msg.text, lastTime:msg.time, unread:(c.unread||0)+1} : c);
          await window.storage.set(inboxKey(activeChat), JSON.stringify(updated2), true);
        }
      } catch {}
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const sendCallLink = async (type) => {
    if (!activeChat) return;
    const c = "abcdefghijklmnopqrstuvwxyz";
    const r = n => Array.from({length:n},()=>c[Math.floor(Math.random()*c.length)]).join("");
    let text;
    if (type === "meet")  text = `VIDEOCALL:meet:https://meet.google.com/${r(3)}-${r(4)}-${r(3)}:${user}`;
    if (type === "zoom")  text = `VIDEOCALL:zoom:https://zoom.us/j/${Math.floor(Math.random()*9e9+1e9)}?pwd=${Math.random().toString(36).substring(2,8).toUpperCase()}:${user}`;
    if (type === "audio") text = `AUDIOCALL:meet:https://meet.google.com/${r(3)}-${r(4)}-${r(3)}:${user}`;
    const msg = { from:user, text, time:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}), date:new Date().toLocaleDateString(), id:Date.now() };
    const updated = [...messages, msg];
    setMessages(updated);
    await persistMessages(activeChat, updated);
  };

  if (!user) return (
    <div style={{textAlign:"center",color:"#444",padding:"60px 20px"}}>
      <div style={{fontSize:44,marginBottom:12}}>💬</div>
      <div style={{fontSize:13}}>Creá tu perfil para usar el chat.</div>
    </div>
  );

  return (
    <div style={{display:"flex",height:"calc(100vh - 160px)",minHeight:500,gap:0,background:"#060606",borderRadius:14,overflow:"hidden",border:"1px solid #161616"}}>

      {/* ── SIDEBAR: contacts ── */}
      <div style={{width:220,flexShrink:0,borderRight:"1px solid #111",display:"flex",flexDirection:"column",background:"#080808"}}>
        {/* Sidebar header */}
        <div style={{padding:"14px 14px 10px",borderBottom:"1px solid #111",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{color:"#fff",fontWeight:800,fontSize:14}}>💬 Mensajes</div>
          <button onClick={()=>setShowAddContact(v=>!v)} style={{background:"#fff",border:"none",borderRadius:6,width:26,height:26,fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#000",fontWeight:900}}>+</button>
        </div>

        {/* Add contact input */}
        {showAddContact && (
          <div style={{padding:"10px 12px",borderBottom:"1px solid #111",background:"#0f0f0f"}}>
            <div style={{color:"#555",fontSize:9,textTransform:"uppercase",letterSpacing:1,marginBottom:5}}>Usuario a contactar</div>
            <div style={{display:"flex",gap:6}}>
              <input
                value={newContact}
                onChange={e=>setNewContact(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&addContact()}
                placeholder="Nombre de usuario..."
                style={{...inp,flex:1,padding:"6px 9px",fontSize:11}}
              />
              <button onClick={addContact} style={{background:"#2563eb",border:"none",borderRadius:6,padding:"6px 10px",color:"#fff",fontSize:11,cursor:"pointer",fontWeight:700}}>→</button>
            </div>
            {contactError && <div style={{color:"#ef4444",fontSize:10,marginTop:4}}>{contactError}</div>}
          </div>
        )}

        {/* Contact list */}
        <div style={{flex:1,overflowY:"auto"}}>
          {contacts.length === 0 && (
            <div style={{padding:"20px 12px",textAlign:"center",color:"#333",fontSize:11}}>
              <div style={{fontSize:28,marginBottom:8}}>💬</div>
              Presioná + para iniciar una conversación
            </div>
          )}
          {contacts.map(c => (
            <div
              key={c.username}
              onClick={()=>setActiveChat(c.username)}
              style={{
                padding:"10px 12px",
                borderBottom:"1px solid #0e0e0e",
                cursor:"pointer",
                background: activeChat===c.username ? "#111" : "transparent",
                borderLeft: activeChat===c.username ? "3px solid #E50914" : "3px solid transparent",
                transition:"all 0.15s",
              }}
            >
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:34,height:34,borderRadius:"50%",background:"linear-gradient(135deg,#E50914,#ff6b6b)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:"#fff",flexShrink:0}}>
                  {c.username.charAt(0).toUpperCase()}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{color:"#fff",fontWeight:600,fontSize:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span>{c.username}</span>
                    {c.unread > 0 && <span style={{background:"#E50914",borderRadius:"50%",width:16,height:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,color:"#fff",flexShrink:0}}>{c.unread}</span>}
                  </div>
                  {c.lastMsg && <div style={{color:"#444",fontSize:10,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:130,marginTop:1}}>{c.lastMsg}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MAIN CHAT AREA ── */}
      {!activeChat ? (
        <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"#333"}}>
          <div style={{fontSize:52,marginBottom:16}}>💬</div>
          <div style={{fontSize:15,fontWeight:600,color:"#444",marginBottom:6}}>Seleccioná una conversación</div>
          <div style={{fontSize:12,color:"#333"}}>o presioná + para chatear con alguien</div>
        </div>
      ) : (
        <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0}}>
          {/* Chat header */}
          <div style={{padding:"12px 16px",borderBottom:"1px solid #111",background:"#0a0a0a",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#E50914,#ff6b6b)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#fff"}}>
                {activeChat.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{color:"#fff",fontWeight:700,fontSize:14}}>{activeChat}</div>
                <div style={{color:"#444",fontSize:10}}>TheBestPokTrade</div>
              </div>
            </div>
            {/* Call buttons */}
            <div style={{display:"flex",gap:6}}>
              <button onClick={()=>sendCallLink("meet")} style={{background:"#1a1a1a",border:"1px solid #222",borderRadius:7,padding:"5px 10px",color:"#60a5fa",fontSize:11,cursor:"pointer",fontWeight:600}} title="Google Meet">📹 Meet</button>
              <button onClick={()=>sendCallLink("zoom")} style={{background:"#1a1a1a",border:"1px solid #222",borderRadius:7,padding:"5px 10px",color:"#60a5fa",fontSize:11,cursor:"pointer",fontWeight:600}} title="Zoom">📞 Zoom</button>
              <button onClick={()=>sendCallLink("audio")} style={{background:"#1a1a1a",border:"1px solid #222",borderRadius:7,padding:"5px 10px",color:"#4ade80",fontSize:11,cursor:"pointer",fontWeight:600}} title="Solo audio">🎙️</button>
              <button onClick={()=>{ loadMessages(activeChat); }} style={{background:"#1a1a1a",border:"1px solid #222",borderRadius:7,padding:"5px 10px",color:"#888",fontSize:11,cursor:"pointer"}} title="Actualizar">🔄</button>
            </div>
          </div>

          {/* Messages */}
          <div ref={chatRef} style={{flex:1,overflowY:"auto",padding:"16px",display:"flex",flexDirection:"column",gap:10}}>
            {messages.length === 0 && (
              <div style={{textAlign:"center",color:"#333",padding:"40px 0"}}>
                <div style={{fontSize:36,marginBottom:10}}>👋</div>
                <div style={{fontSize:12}}>Iniciá la conversación con {activeChat}</div>
              </div>
            )}
            {messages.map((m, i) => {
              const isMe = m.from === user;
              const isCall = m.text.startsWith("VIDEOCALL:") || m.text.startsWith("AUDIOCALL:");
              const showDate = i === 0 || messages[i-1].date !== m.date;

              if (isCall) {
                const parts = m.text.split(":");
                const type = parts[0]; const platform = parts[1];
                const link = parts.slice(2,-1).join(":");
                const caller = parts[parts.length-1];
                const isVideo = type === "VIDEOCALL"; const isZoom = platform === "zoom";
                const color = isZoom ? "#2D8CFF" : isVideo ? "#1a73e8" : "#34a853";
                return (
                  <div key={m.id} style={{display:"flex",justifyContent:"center"}}>
                    <div style={{background:`linear-gradient(135deg,${isZoom?"#0a1f44":"#0a1a38"},${isZoom?"#0d3a7a":"#1a2f5a"})`,border:`1.5px solid ${color}`,borderRadius:14,padding:"12px 16px",maxWidth:320,width:"100%"}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                        <span style={{fontSize:22}}>{isVideo?"📹":"🎙️"}</span>
                        <div>
                          <div style={{color:"#fff",fontWeight:700,fontSize:13}}>{isVideo?"Videollamada":"Llamada de audio"}</div>
                          <div style={{color:"#888",fontSize:10}}>{isZoom?"Zoom":"Google Meet"} · {caller}</div>
                        </div>
                      </div>
                      <div style={{display:"flex",gap:8}}>
                        <a href={link} target="_blank" rel="noreferrer" style={{flex:1,background:color,color:"#fff",borderRadius:8,padding:"8px 0",textDecoration:"none",textAlign:"center",fontWeight:800,fontSize:12,display:"block"}}>✅ Unirse</a>
                        <button style={{background:"#1a1a1a",border:"1px solid #333",color:"#666",borderRadius:8,padding:"8px 12px",cursor:"pointer",fontSize:11}}>❌</button>
                      </div>
                      <div style={{color:"#444",fontSize:9,marginTop:6,textAlign:"right"}}>{m.time}</div>
                    </div>
                  </div>
                );
              }

              return (
                <div key={m.id}>
                  {showDate && (
                    <div style={{textAlign:"center",margin:"8px 0"}}>
                      <span style={{background:"#111",color:"#444",fontSize:10,borderRadius:20,padding:"3px 12px"}}>{m.date}</span>
                    </div>
                  )}
                  <div style={{display:"flex",flexDirection:isMe?"row-reverse":"row",gap:8,alignItems:"flex-end"}}>
                    {!isMe && (
                      <div style={{width:26,height:26,borderRadius:"50%",background:"linear-gradient(135deg,#E50914,#ff6b6b)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:900,color:"#fff",flexShrink:0,marginBottom:2}}>
                        {m.from.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div style={{maxWidth:"70%"}}>
                      <div style={{
                        background: isMe ? "linear-gradient(135deg,#1e3a5f,#2563eb)" : "#141414",
                        borderRadius: isMe ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                        padding:"9px 13px",
                        border: isMe ? "none" : "1px solid #1e1e1e",
                      }}>
                        <div style={{color:"#fff",fontSize:13,lineHeight:1.45,wordBreak:"break-word"}}>{m.text}</div>
                      </div>
                      <div style={{color:"#333",fontSize:9,marginTop:3,textAlign:isMe?"right":"left",paddingLeft:isMe?0:4,paddingRight:isMe?4:0}}>
                        {m.time}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input bar */}
          <div style={{padding:"12px 14px",borderTop:"1px solid #111",background:"#080808",flexShrink:0}}>
            <div style={{display:"flex",gap:8,alignItems:"flex-end"}}>
              <textarea
                value={newMsg}
                onChange={e=>setNewMsg(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Mensaje para ${activeChat}... (Enter para enviar)`}
                rows={1}
                style={{
                  ...inp,
                  flex:1,
                  resize:"none",
                  padding:"10px 14px",
                  fontSize:13,
                  lineHeight:1.4,
                  maxHeight:100,
                  overflowY:"auto",
                  borderRadius:12,
                }}
              />
              <button
                onClick={sendMessage}
                disabled={!newMsg.trim()}
                style={{
                  background: newMsg.trim() ? "linear-gradient(135deg,#2563eb,#1d4ed8)" : "#111",
                  border:"none",
                  borderRadius:12,
                  width:44,height:44,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  color: newMsg.trim() ? "#fff" : "#333",
                  fontSize:18,
                  cursor: newMsg.trim() ? "pointer" : "not-allowed",
                  flexShrink:0,
                  transition:"all 0.15s",
                }}
              >→</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ── EXPLORE TAB ───────────────────────────────────────────────────────────────
function ExploreTab({ onSelect, collection, onToggle }) {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [cards, setCards] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ rarity:"", type:"", priceMin:"", priceMax:"", sort:"" });

  const doSearch = (name, f = filters) => {
    const q = name !== undefined ? name : query;
    setSearched(true);
    setCards(searchCards(q, f));
  };

  const inCol = c => collection.some(x => x.id === c.id);

  const allRarities = [...new Set(ALL_CARDS.map(c=>c.rarity))].sort();
  const allTypes = [...new Set(ALL_CARDS.map(c=>c.type))].sort();

  return (
    <div>
      {/* Search bar */}
      <div style={{display:"flex",gap:10,marginBottom:12,maxWidth:560}}>
        <input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doSearch()} placeholder="Ej: Charizard, Pikachu, Mewtwo..." style={{flex:1,background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:10,color:"#fff",padding:"11px 16px",fontSize:14,outline:"none"}}/>
        <button onClick={()=>doSearch()} style={{background:"#fff",color:"#000",border:"none",borderRadius:10,padding:"11px 24px",fontWeight:800,fontSize:13,cursor:"pointer"}}>Buscar</button>
        <button onClick={()=>setShowFilters(v=>!v)} style={{background:showFilters?"#1e3a5f":"#111",border:`1px solid ${showFilters?"#2563eb":"#222"}`,borderRadius:10,padding:"11px 16px",color:showFilters?"#60a5fa":"#666",cursor:"pointer",fontSize:13}}>⚙️</button>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div style={{background:"#0a0a0a",border:"1px solid #1a1a1a",borderRadius:12,padding:16,marginBottom:16,display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:10}}>
          <div>
            <div style={{color:"#555",fontSize:10,textTransform:"uppercase",letterSpacing:1,marginBottom:5}}>Rareza</div>
            <select style={sel} value={filters.rarity} onChange={e=>{const f={...filters,rarity:e.target.value};setFilters(f);if(searched)doSearch(undefined,f);}}>
              <option value="">Todas</option>
              {allRarities.map(r=><option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <div style={{color:"#555",fontSize:10,textTransform:"uppercase",letterSpacing:1,marginBottom:5}}>Tipo</div>
            <select style={sel} value={filters.type} onChange={e=>{const f={...filters,type:e.target.value};setFilters(f);if(searched)doSearch(undefined,f);}}>
              <option value="">Todos</option>
              {allTypes.map(t=><option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <div style={{color:"#555",fontSize:10,textTransform:"uppercase",letterSpacing:1,marginBottom:5}}>Precio mín. (USD)</div>
            <input style={inp} type="number" value={filters.priceMin} onChange={e=>{const f={...filters,priceMin:e.target.value};setFilters(f);if(searched)doSearch(undefined,f);}} placeholder="0"/>
          </div>
          <div>
            <div style={{color:"#555",fontSize:10,textTransform:"uppercase",letterSpacing:1,marginBottom:5}}>Precio máx. (USD)</div>
            <input style={inp} type="number" value={filters.priceMax} onChange={e=>{const f={...filters,priceMax:e.target.value};setFilters(f);if(searched)doSearch(undefined,f);}} placeholder="999"/>
          </div>
          <div>
            <div style={{color:"#555",fontSize:10,textTransform:"uppercase",letterSpacing:1,marginBottom:5}}>Ordenar por</div>
            <select style={sel} value={filters.sort} onChange={e=>{const f={...filters,sort:e.target.value};setFilters(f);if(searched)doSearch(undefined,f);}}>
              <option value="">Relevancia</option>
              <option value="price_asc">Precio: menor a mayor</option>
              <option value="price_desc">Precio: mayor a menor</option>
              <option value="name">Nombre A-Z</option>
            </select>
          </div>
          <div style={{display:"flex",alignItems:"flex-end"}}>
            <button onClick={()=>{const f={rarity:"",type:"",priceMin:"",priceMax:"",sort:""};setFilters(f);if(searched)doSearch(undefined,f);}} style={{background:"#1a1a1a",border:"1px solid #222",borderRadius:8,padding:"9px 16px",color:"#666",fontSize:12,cursor:"pointer",width:"100%"}}>Limpiar filtros</button>
          </div>
        </div>
      )}

      {/* Popular */}
      <div style={{marginBottom:20}}>
        <div style={{color:"#333",fontSize:11,marginBottom:10,textTransform:"uppercase",letterSpacing:1}}>Populares:</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{POPULAR.map(n=><button key={n} onClick={()=>{setQuery(n);doSearch(n);}} style={{background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:20,padding:"7px 16px",fontSize:12,color:"#888",cursor:"pointer"}}>{n}</button>)}</div>
      </div>

      {!searched && <div style={{textAlign:"center",color:"#222",padding:"40px 20px"}}><div style={{fontSize:60,marginBottom:14}}>🎴</div><div style={{fontSize:13,color:"#2a2a2a"}}>Escribí un Pokémon y presioná Buscar</div></div>}
      {searched && cards.length===0 && <div style={{textAlign:"center",color:"#444",padding:"40px 20px"}}><div style={{fontSize:38,marginBottom:12}}>😔</div><div style={{fontSize:13}}>No se encontraron cartas. Probá sin filtros activos.</div></div>}
      {cards.length>0 && (
        <div>
          <div style={{color:"#444",fontSize:12,marginBottom:12}}>{cards.length} carta{cards.length!==1?"s":""} encontrada{cards.length!==1?"s":""}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(158px, 1fr))",gap:18}}>
            {cards.map(c=><CardTile key={c.id} card={c} onSelect={onSelect} inCollection={inCol(c)} onToggle={onToggle}/>)}
          </div>
        </div>
      )}
    </div>
  );
}

// ── PROFILE TAB ───────────────────────────────────────────────────────────────
function ProfileTab({ user, setUser, collection, onSelect, onToggle, history }) {
  const [editName, setEditName] = useState(false);
  const [nameInput, setNameInput] = useState(user||"");

  const inCol = c => collection.some(x=>x.id===c.id);
  const totalValue = collection.reduce((s,c)=>s+c.price,0);

  return (
    <div>
      {/* User card */}
      <div style={{background:"#0a0a0a",border:"1px solid #1a1a1a",borderRadius:14,padding:"20px 22px",marginBottom:20}}>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:16}}>
          <div style={{width:60,height:60,borderRadius:"50%",background:"linear-gradient(135deg,#E50914,#ff6b6b)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:900,color:"#fff",flexShrink:0}}>
            {user?user.charAt(0).toUpperCase():"?"}
          </div>
          <div style={{flex:1}}>
            {editName ? (
              <div style={{display:"flex",gap:8}}>
                <input value={nameInput} onChange={e=>setNameInput(e.target.value)} style={{...inp,flex:1,padding:"7px 12px",fontSize:14}} placeholder="Tu nombre de usuario"/>
                <button onClick={()=>{if(nameInput.trim()){setUser(nameInput.trim());setEditName(false);}}} style={{background:"#fff",border:"none",borderRadius:8,padding:"7px 16px",color:"#000",fontWeight:700,cursor:"pointer"}}>Guardar</button>
              </div>
            ) : (
              <div>
                <div style={{color:"#fff",fontWeight:800,fontSize:18}}>{user||"Sin nombre"}</div>
                <button onClick={()=>{setNameInput(user||"");setEditName(true);}} style={{background:"transparent",border:"none",color:"#555",fontSize:12,cursor:"pointer",padding:0,marginTop:2}}>✏️ Editar nombre</button>
              </div>
            )}
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
          {[
            {label:"Cartas",value:collection.length},
            {label:"Valor total",value:`$${totalValue.toFixed(0)}`},
            {label:"Intercambios",value:history.length},
          ].map(({label,value})=>(
            <div key={label} style={{background:"#111",borderRadius:10,padding:"12px 14px",textAlign:"center"}}>
              <div style={{color:"#fff",fontWeight:900,fontSize:20}}>{value}</div>
              <div style={{color:"#555",fontSize:11,marginTop:2}}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Collection */}
      <div style={{marginBottom:24}}>
        <h4 style={{margin:"0 0 14px",color:"#fff",fontSize:15,fontWeight:700}}>📦 Mi Colección ({collection.length})</h4>
        {collection.length===0
          ? <div style={{textAlign:"center",color:"#333",padding:"30px 20px",fontSize:13}}>Todavía no agregaste cartas. Buscá un Pokémon y presioná +</div>
          : <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(158px,1fr))",gap:16}}>{collection.map(c=><CardTile key={c.id} card={c} onSelect={onSelect} inCollection={true} onToggle={onToggle}/>)}</div>
        }
      </div>

      {/* History */}
      <div>
        <h4 style={{margin:"0 0 14px",color:"#fff",fontSize:15,fontWeight:700}}>📜 Historial de Intercambios ({history.length})</h4>
        {history.length===0
          ? <div style={{textAlign:"center",color:"#333",padding:"30px 20px",fontSize:13}}>Todavía no completaste ningún intercambio.</div>
          : (
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {history.map((h,i)=>(
                <div key={i} style={{background:"#0a0a0a",border:"1px solid #1a3a5f",borderRadius:12,padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
                  <div>
                    <div style={{color:"#fff",fontWeight:700,fontSize:13}}>{h.card}</div>
                    <div style={{color:"#555",fontSize:11,marginTop:2}}>Intercambiado con {h.proposals.find(p=>p.status==="accepted")?.from||"?"} · {h.completedAt}</div>
                  </div>
                  <span style={{background:"#1e3a5f",color:"#60a5fa",borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700}}>✓ Completado</span>
                </div>
              ))}
            </div>
          )
        }
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
function CardDetailPage({ card, onBack, inCollection, onToggle }) {
  const [tab, setTab] = useState("card");
  useEffect(() => { setTab("card"); }, [card]);
  if (!card) return null;

  const R = RARITIES[card.rarity] || RARITIES["Common"];
  const Ty = TYPES[card.type] || TYPES.colorless;
  const stats = [{k:"hp",l:"HP"},{k:"atk",l:"Ataque"},{k:"def",l:"Defensa"},{k:"spatk",l:"At. Esp."},{k:"spdef",l:"Def. Esp."},{k:"spd",l:"Velocidad"}];

  return (
    <div style={{ minHeight:"100vh", background:"#060606", color:"#fff" }}>
      {/* Sticky top bar */}
      <div style={{ position:"sticky", top:0, zIndex:50, background:"rgba(6,6,6,0.98)", borderBottom:"1px solid #1a1a1a", padding:"12px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={{ background:"#1a1a1a", border:"1px solid #2a2a2a", borderRadius:8, padding:"8px 16px", cursor:"pointer", color:"#ccc", fontSize:13, fontWeight:600 }}>
            ← Volver
          </button>
          <div>
            <div style={{ color:"#fff", fontWeight:900, fontSize:18 }}>{card.name}</div>
            <div style={{ display:"flex", gap:5, marginTop:3 }}>
              <span style={{ background:Ty.ec, color:"#fff", borderRadius:3, padding:"1px 7px", fontSize:10, fontWeight:800, textTransform:"uppercase" }}>{Ty.sym} {card.type}</span>
              <span style={{ background:R.gold, color:"#1a0a00", borderRadius:3, padding:"1px 7px", fontSize:10, fontWeight:700 }}>{card.rarity}</span>
            </div>
          </div>
        </div>
        <button onClick={() => onToggle(card)} style={{ background:inCollection?"#14532d":"#1a1a1a", border:`1px solid ${inCollection?"#166534":"#2a2a2a"}`, borderRadius:8, padding:"8px 16px", color:inCollection?"#4ade80":"#888", fontSize:12, fontWeight:700, cursor:"pointer" }}>
          {inCollection ? "✓ En colección" : "+ Colección"}
        </button>
      </div>
      <div style={{ height:4, background:`linear-gradient(90deg,${Ty.c1},${R.gold},${Ty.c3})` }}/>

      {/* Tab bar */}
      <div style={{ display:"flex", gap:8, padding:"14px 20px", borderBottom:"1px solid #0e0e0e", background:"rgba(6,6,6,0.9)" }}>
        {[{id:"card",icon:"🎴",l:"Carta"},{id:"pokemon",icon:"⚡",l:"Pokémon"}].map(({id,icon,l})=>(
          <button key={id} onClick={()=>setTab(id)} style={{ background:tab===id?"#fff":"transparent", color:tab===id?"#000":"#555", border:`1px solid ${tab===id?"#fff":"#1e1e1e"}`, borderRadius:9, padding:"8px 18px", fontSize:12, fontWeight:tab===id?800:400, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
            {icon} {l}
          </button>
        ))}
      </div>

      <div style={{ padding:"24px 20px" }}>

        {tab==="card" && (
          <div style={{ display:"flex", gap:32, alignItems:"flex-start", flexWrap:"wrap" }}>
            <div style={{ flexShrink:0 }}><TCGCard card={card} large={true}/></div>
            <div style={{ flex:1, minWidth:260, display:"flex", flexDirection:"column", gap:14 }}>
              <div style={{ background:"#0f0f0f", border:`2px solid ${R.gold}44`, borderRadius:14, padding:"20px 22px" }}>
                <div style={{ color:"#555", fontSize:11, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>Precio de mercado</div>
                <div style={{ color:R.gold, fontSize:42, fontWeight:900, letterSpacing:-2, textShadow:`0 0 20px ${R.gold}44` }}>${card.price.toFixed(2)}</div>
                <div style={{ color:"#333", fontSize:11, marginTop:4 }}>USD · Mercado TCG internacional</div>
                <div style={{ marginTop:14, paddingTop:14, borderTop:"1px solid #1a1a1a", display:"flex", gap:20 }}>
                  {[{l:"PSA 10",mult:8},{l:"PSA 9",mult:3},{l:"NM",mult:1},{l:"LP",mult:0.6}].map(({l,mult})=>(
                    <div key={l} style={{ textAlign:"center" }}>
                      <div style={{ color:"#666", fontSize:10 }}>{l}</div>
                      <div style={{ color:"#fff", fontWeight:700, fontSize:14 }}>${(card.price*mult).toFixed(0)}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background:"#0f0f0f", border:"1px solid #1e1e1e", borderRadius:14, padding:"18px 22px", display:"flex", flexDirection:"column", gap:12 }}>
                {[
                  {l:"¿Es buena carta?", v:card.isGoodCard?"✅ Poderosa / valiosa":"⚠️ Común / bajo valor", vc:card.isGoodCard?"#22c55e":"#f97316"},
                  {l:"Set", v:card.set, vc:"#ccc"},
                  {l:"Serie", v:card.series, vc:"#888"},
                  {l:"Número", v:card.number, vc:"#ccc"},
                  {l:"HP", v:card.hp, vc:"#ccc"},
                  {l:"Holográfica", v:R.foil?"✨ Sí":"No", vc:R.foil?"#fbbf24":"#555"},
                ].map(({l,v,vc})=>(
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingBottom:10, borderBottom:"1px solid #111" }}>
                    <span style={{ color:"#555", fontSize:12, textTransform:"uppercase", letterSpacing:0.5 }}>{l}</span>
                    <span style={{ color:vc, fontWeight:600, fontSize:13 }}>{v}</span>
                  </div>
                ))}
              </div>
              {card.abilities?.length > 0 && (
                <div style={{ background:"#0f0f0f", border:"1px solid #1e1e1e", borderRadius:14, padding:"18px 22px" }}>
                  <div style={{ color:"#555", fontSize:11, textTransform:"uppercase", letterSpacing:1, marginBottom:12 }}>Ataques</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                    {card.abilities.map((a,i)=>(
                      <div key={a} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", background:"#111", borderRadius:8, padding:"10px 14px" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <span style={{ fontSize:14 }}>{Ty.sym.repeat(i+2)}</span>
                          <span style={{ color:"#fff", fontWeight:700, fontSize:14 }}>{a}</span>
                        </div>
                        <span style={{ color:"#fff", fontWeight:900, fontSize:16 }}>{Math.round(card.hp*(i===0?0.38:0.62))}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {tab==="pokemon" && (
          <div style={{ display:"flex", gap:28, alignItems:"flex-start", flexWrap:"wrap" }}>
            <div style={{ flexShrink:0 }}><TCGCard card={card} large={true}/></div>
            <div style={{ flex:1, minWidth:260, display:"flex", flexDirection:"column", gap:14 }}>
              <div style={{ background:"#0f0f0f", border:"1px solid #1e1e1e", borderRadius:14, padding:"20px 22px" }}>
                <div style={{ color:"#555", fontSize:11, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>¿Aparece en el anime?</div>
                <div style={{ color:card.appearsInAnime?"#22c55e":"#ef4444", fontWeight:900, fontSize:18 }}>{card.appearsInAnime?"✅ Sí aparece en el anime":"❌ No hay registros"}</div>
                <div style={{ color:"#555", fontSize:13, marginTop:8 }}>Generación <span style={{ color:"#aaa", fontWeight:700, fontSize:16 }}>{card.animeGen}</span></div>
              </div>
              <div style={{ background:"#0f0f0f", border:"1px solid #1e1e1e", borderRadius:14, padding:"20px 22px" }}>
                <div style={{ color:"#555", fontSize:11, textTransform:"uppercase", letterSpacing:1, marginBottom:16 }}>Estadísticas base</div>
                {stats.map(s=><StatBar key={s.k} name={s.k} value={card.stats[s.k]} label={s.l}/>)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("explore");
  const [user, setUser] = useState("");
  const [collection, setCollection] = useState([]);
  const [selected, setSelected] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(()=>{
    const u = localStorage.getItem("thebesttrade-user");
    if(u) setUser(u);
    const h = JSON.parse(localStorage.getItem("thebesttrade-hist")||"[]");
    setHistory(h);
  },[]);

  const saveUser = name => { setUser(name); localStorage.setItem("thebesttrade-user", name); };
  const inCol = c => collection.some(x=>x.id===c.id);
  const toggleCol = c => setCollection(p => inCol(c) ? p.filter(x=>x.id!==c.id) : [...p,c]);

  // ── Full page takeover when card selected ──
  if (selected) {
    return (
      <div style={{width:"100%",minHeight:"100vh",background:"#060606",color:"#fff",fontFamily:"'Outfit','DM Sans',sans-serif"}}>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&display=swap" rel="stylesheet"/>
        <CardDetailPage card={selected} onBack={()=>setSelected(null)} inCollection={inCol(selected)} onToggle={toggleCol}/>
      </div>
    );
  }

  const TABS = [{id:"explore",icon:"🔍",label:"Explorar"},{id:"mycards",icon:"🃏",label:"Mis Cartas"},{id:"community",icon:"🤝",label:"Comunidad"},{id:"market",icon:"🛒",label:"Mercado"},{id:"chat",icon:"💬",label:"Chat"},{id:"profile",icon:"👤",label:"Perfil"}];

  return (
    <div style={{minHeight:"100vh",background:"#060606",color:"#fff",fontFamily:"'Outfit','DM Sans','Helvetica Neue',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&display=swap" rel="stylesheet"/>
      <header style={{borderBottom:"1px solid #111",padding:"14px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:50,background:"rgba(6,6,6,0.95)",backdropFilter:"blur(10px)"}}>
        <div>
          <div style={{fontSize:22,fontWeight:900,letterSpacing:-1,lineHeight:1}}>THE<span style={{color:"#E50914"}}>BEST</span>POK<span style={{color:"#E50914"}}>TRADE</span></div>
          <div style={{fontSize:10,color:"#333",letterSpacing:1,textTransform:"uppercase",marginTop:2}}>Buscá, valorá e intercambiá tus cartas</div>
        </div>
        {user ? (
          <div style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}} onClick={()=>setTab("profile")}>
            <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#E50914,#ff6b6b)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#fff"}}>{user.charAt(0).toUpperCase()}</div>
            <span style={{color:"#888",fontSize:12}}>{user}</span>
          </div>
        ) : (
          <button onClick={()=>setTab("profile")} style={{background:"#E50914",border:"none",borderRadius:8,padding:"7px 16px",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>Crear perfil</button>
        )}
      </header>
      <div style={{padding:"14px 24px",display:"flex",gap:8,borderBottom:"1px solid #0e0e0e"}}>
        {TABS.map(({id,icon,label})=>(
          <button key={id} onClick={()=>setTab(id)} style={{background:tab===id?"#fff":"transparent",color:tab===id?"#000":"#555",border:`1px solid ${tab===id?"#fff":"#1e1e1e"}`,borderRadius:9,padding:"8px 18px",fontSize:12,fontWeight:tab===id?800:400,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
            {icon} {label}
            {id==="profile"&&collection.length>0&&<span style={{background:"#E50914",borderRadius:"50%",width:16,height:16,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,color:"#fff"}}>{collection.length}</span>}
          </button>
        ))}
      </div>
      <main style={{padding: tab==="chat" ? "0" : "24px"}}>
        {tab==="explore" && <ExploreTab onSelect={setSelected} collection={collection} onToggle={toggleCol}/>}
        {tab==="mycards" && <MyCardsManager user={user}/>}
        {tab==="community" && <CommunityBoard user={user}/>}
        {tab==="market" && <Marketplace user={user}/>}
        {tab==="chat" && <GlobalChat user={user}/>}
        {tab==="profile" && <ProfileTab user={user} setUser={saveUser} collection={collection} onSelect={setSelected} onToggle={toggleCol} history={history}/>}
      </main>
    </div>
  );
}
