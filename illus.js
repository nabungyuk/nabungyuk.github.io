/* NabungYuk: ilustrasi progres yang tersusun bertahap (SVG). */
(function (root) {
  "use strict";
  var K = "#3A3550", LAV = "#B9A7F2", MINT = "#7FD1AE", PEACH = "#FFB38A", YEL = "#FFD54F", CORAL = "#FF8A65", TEAL = "#4DB6AC", STICKY = "#FFF1B8", PAPER = "#FFFDF7", MINT2 = "#9FE1CB";
  var S = ' stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

  var PARTS = {
    laptop: [
      '<path d="M30 118 L170 118 L182 132 Q183 136 178 136 L22 136 Q17 136 18 132 Z" fill="#D9D3F5"' + S + '/>',
      '<rect x="44" y="34" width="112" height="84" rx="8" fill="' + LAV + '"' + S + '/>',
      '<rect x="53" y="43" width="94" height="66" rx="4" fill="' + K + '"' + S + '/>',
      '<g><rect x="53" y="43" width="94" height="66" rx="4" fill="' + MINT + '"' + S + '/><path d="M100 92 C86 82 80 74 86 67 C91 62 97 64 100 69 C103 64 109 62 114 67 C120 74 114 82 100 92 Z" fill="' + PAPER + '"' + S + '/></g>'
    ],
    hp: [
      '<rect x="64" y="18" width="72" height="128" rx="14" fill="' + LAV + '"' + S + '/>',
      '<rect x="73" y="32" width="54" height="96" rx="6" fill="' + K + '"' + S + '/>',
      '<g><rect x="89" y="23" width="22" height="4" rx="2" fill="' + K + '"/><circle cx="100" cy="137" r="4.5" fill="' + PAPER + '"' + S + '/></g>',
      '<g><rect x="73" y="32" width="54" height="96" rx="6" fill="' + STICKY + '"' + S + '/><rect x="81" y="42" width="16" height="16" rx="4" fill="' + CORAL + '"/><rect x="103" y="42" width="16" height="16" rx="4" fill="' + TEAL + '"/><rect x="81" y="64" width="16" height="16" rx="4" fill="' + LAV + '"/><rect x="103" y="64" width="16" height="16" rx="4" fill="' + MINT + '"/><rect x="81" y="94" width="38" height="8" rx="4" fill="' + PEACH + '"/></g>'
    ],
    motor: [
      '<g><circle cx="50" cy="116" r="24" fill="' + K + '"' + S + '/><circle cx="50" cy="116" r="10" fill="' + PAPER + '"' + S + '/></g>',
      '<g><circle cx="152" cy="116" r="24" fill="' + K + '"' + S + '/><circle cx="152" cy="116" r="10" fill="' + PAPER + '"' + S + '/></g>',
      '<g><path d="M50 116 L78 90 L126 90 L152 116" fill="none"' + S + ' stroke-width="5"/><path d="M66 96 Q74 70 110 72 L136 74 Q144 78 140 88 L126 100 L80 102 Z" fill="' + CORAL + '"' + S + '/></g>',
      '<g><rect x="72" y="60" width="44" height="11" rx="5.5" fill="' + K + '"' + S + '/><path d="M136 76 L144 50 L160 48" fill="none"' + S + ' stroke-width="5"/><circle cx="150" cy="64" r="7" fill="' + YEL + '"' + S + '/></g>'
    ],
    liburan: [
      '<rect x="56" y="46" width="88" height="94" rx="12" fill="' + TEAL + '"' + S + '/>',
      '<path d="M84 46 L84 28 Q84 22 90 22 L110 22 Q116 22 116 28 L116 46" fill="none"' + S + ' stroke-width="6"/>',
      '<g><rect x="56" y="68" width="88" height="9" fill="' + PAPER + '"' + S + '/><rect x="56" y="106" width="88" height="9" fill="' + PAPER + '"' + S + '/></g>',
      '<g><circle cx="80" cy="91" r="8" fill="' + YEL + '"' + S + '/><path d="M120 82 L123 88 L130 89 L125 94 L126 101 L120 97 L114 101 L115 94 L110 89 L117 88 Z" fill="' + CORAL + '"' + S + '/><circle cx="72" cy="146" r="5" fill="' + K + '"/><circle cx="128" cy="146" r="5" fill="' + K + '"/></g>'
    ],
    pendidikan: [
      '<rect x="40" y="114" width="120" height="22" rx="4" fill="' + CORAL + '"' + S + '/>',
      '<rect x="50" y="92" width="104" height="22" rx="4" fill="' + TEAL + '"' + S + '/>',
      '<rect x="44" y="70" width="112" height="22" rx="4" fill="' + YEL + '"' + S + '/>',
      '<g><rect x="80" y="44" width="40" height="18" rx="3" fill="' + K + '"' + S + '/><path d="M100 22 L150 40 L100 58 L50 40 Z" fill="' + LAV + '"' + S + '/><path d="M146 42 L146 66" fill="none" stroke="' + PEACH + '" stroke-width="4" stroke-linecap="round"/><circle cx="146" cy="68" r="4" fill="' + PEACH + '"/></g>'
    ],
    darurat: [
      '<path d="M100 74 L100 128 Q100 140 88 140 Q78 140 78 130" fill="none"' + S + ' stroke-width="6"/>',
      '<path d="M22 76 Q26 26 100 22 L100 76 Q90 68 80 76 Q70 68 61 76 Q51 68 41 76 Q31 68 22 76 Z" fill="' + LAV + '"' + S + '/>',
      '<path d="M178 76 Q174 26 100 22 L100 76 Q110 68 120 76 Q130 68 139 76 Q149 68 159 76 Q169 68 178 76 Z" fill="' + MINT + '"' + S + '/>',
      '<g><circle cx="100" cy="18" r="5" fill="' + K + '"/><path d="M30 104 Q24 114 30 118 Q36 114 30 104 Z" fill="' + MINT2 + '"' + S + '/><path d="M168 98 Q162 108 168 112 Q174 108 168 98 Z" fill="' + MINT2 + '"' + S + '/><path d="M150 130 Q145 138 150 141 Q155 138 150 130 Z" fill="' + MINT2 + '"' + S + '/></g>'
    ],
    usaha: [
      '<rect x="34" y="108" width="132" height="32" rx="4" fill="' + STICKY + '"' + S + '/>',
      '<g><rect x="40" y="62" width="120" height="46" fill="' + PAPER + '"' + S + '/><rect x="52" y="72" width="40" height="28" rx="3" fill="' + MINT2 + '"' + S + '/><rect x="110" y="72" width="36" height="36" rx="3" fill="' + LAV + '"' + S + '/></g>',
      '<g><rect x="30" y="40" width="140" height="24" rx="3" fill="' + CORAL + '"' + S + '/><rect x="58" y="40" width="14" height="24" fill="' + PAPER + '"/><rect x="93" y="40" width="14" height="24" fill="' + PAPER + '"/><rect x="128" y="40" width="14" height="24" fill="' + PAPER + '"/><rect x="30" y="40" width="140" height="24" rx="3" fill="none"' + S + '/></g>',
      '<g><rect x="68" y="14" width="64" height="20" rx="5" fill="' + YEL + '"' + S + '/><circle cx="100" cy="24" r="5" fill="' + PEACH + '"' + S + '/></g>'
    ]
  };
  var SPARK = '<g fill="' + YEL + '" stroke="' + K + '" stroke-width="2" stroke-linejoin="round"><path d="M24 22 L27 31 L36 34 L27 37 L24 46 L21 37 L12 34 L21 31 Z"/><path d="M178 34 L180 40 L186 42 L180 44 L178 50 L176 44 L170 42 L176 40 Z"/><path d="M176 112 L178 119 L185 121 L178 123 L176 130 L174 123 L167 121 L174 119 Z"/></g>';
  var STYLE = '<style>.nyo *{fill:none!important;stroke:#B3A7D8!important;stroke-width:2.5!important;stroke-dasharray:6 5}</style>';

  function jar(stage, ikon) {
    var lv = [MINT, PEACH, YEL, LAV], out = '<defs><clipPath id="jc"><rect x="59" y="43" width="82" height="98" rx="13"/></clipPath></defs>';
    out += '<rect x="56" y="40" width="88" height="104" rx="16" fill="' + PAPER + '"' + S + '/>';
    out += '<g clip-path="url(#jc)">';
    for (var i = 0; i < stage; i++) out += '<rect x="56" y="' + (118 - i * 25) + '" width="88" height="26" fill="' + lv[i] + '"/>';
    out += '</g><rect x="56" y="40" width="88" height="104" rx="16" fill="none"' + S + '/>';
    out += '<rect x="64" y="26" width="72" height="16" rx="5" fill="' + LAV + '"' + S + '/>';
    if (ikon) out += '<text x="100" y="98" text-anchor="middle" font-size="34">' + ikon + '</text>';
    return out;
  }
  function svg(kat, stage, ikon, size) {
    var inner = "";
    if (kat === "lainnya") inner = jar(stage, ikon);
    else {
      var p = PARTS[kat] || PARTS.laptop;
      for (var i = 0; i < 4; i++) inner += i < stage ? p[i] : '<g class="nyo">' + p[i] + "</g>";
    }
    if (stage >= 4) inner += SPARK;
    var w = size ? ' width="' + size + '" height="' + Math.round(size * 0.8) + '"' : "";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160"' + w + ' class="ill" aria-hidden="true">' + STYLE + inner + "</svg>";
  }
  function stageOf(pct) { return pct >= 100 ? 4 : pct >= 75 ? 3 : pct >= 50 ? 2 : pct >= 25 ? 1 : 0; }

  var KATEGORI = [
    { key: "laptop", label: "Laptop" }, { key: "hp", label: "HP" }, { key: "motor", label: "Motor" }, { key: "liburan", label: "Liburan" },
    { key: "pendidikan", label: "Pendidikan" }, { key: "darurat", label: "Dana darurat" }, { key: "usaha", label: "Modal usaha" }, { key: "lainnya", label: "Lainnya" }
  ];
  var IKON = ["🎁", "📷", "👟", "📚", "🏠", "❤️", "⭐", "👜"];
  var SYMBOL = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="100 96 340 326" aria-hidden="true"><rect x="128" y="178" width="228" height="60" rx="22" fill="#A895EC" stroke="#3A3550" stroke-width="14"/><path d="M236 206 C196 202 170 172 168 134 C206 134 234 160 236 206 Z" fill="#7FD1AE"/><path d="M252 202 C252 154 282 114 332 104 C334 152 302 192 252 202 Z" fill="#7FD1AE"/><path d="M244 226 C238 192 218 166 196 150" fill="none" stroke="#3A3550" stroke-width="11" stroke-linecap="round"/><path d="M248 226 C258 184 280 150 312 128" fill="none" stroke="#3A3550" stroke-width="11" stroke-linecap="round"/><rect x="112" y="214" width="278" height="196" rx="30" fill="#B9A7F2" stroke="#3A3550" stroke-width="14"/><rect x="330" y="274" width="96" height="64" rx="26" fill="#B9A7F2" stroke="#3A3550" stroke-width="14"/><circle cx="364" cy="306" r="11" fill="#3A3550"/><polygon points="212.0,252.0 230.2,292.9 274.8,297.6 241.5,327.6 250.8,371.4 212.0,349.0 173.2,371.4 182.5,327.6 149.2,297.6 193.8,292.9" fill="#FFB38A" stroke="#FFB38A" stroke-width="16" stroke-linejoin="round"/></svg>';

  var api = { svg: svg, stageOf: stageOf, KATEGORI: KATEGORI, IKON: IKON, SYMBOL: SYMBOL };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.NI = api;
})(this);
