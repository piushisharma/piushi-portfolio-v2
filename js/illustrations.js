/**
 * Custom pastel editorial SVG previews for each project card.
 * Designed to match the lavender, blush, cream, and sage scrapbook palette.
 */

export const PROJECT_ILLUSTRATIONS = {
  llm: `
    <svg viewBox="0 0 640 300" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LLM Pipeline Explorer visual preview">
      <rect width="640" height="300" rx="22" fill="#F3EFFB"/>
      <defs>
        <pattern id="llmDots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#C9BBE8" opacity="0.55"/>
        </pattern>
      </defs>
      <rect width="640" height="300" rx="22" fill="url(#llmDots)"/>

      <!-- Soft pastel clouds -->
      <circle cx="95" cy="54" r="34" fill="#FDF2F5" opacity="0.9"/>
      <circle cx="545" cy="248" r="46" fill="#EFF6F1" opacity="0.9"/>

      <!-- Step 1: Input card -->
      <g transform="translate(26, 92)">
        <rect width="128" height="106" rx="16" fill="#FFFDFB" stroke="#D8CCF2" stroke-width="2"/>
        <rect x="14" y="14" width="52" height="14" rx="7" fill="#F7D7E0"/>
        <text x="40" y="24" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8.5" font-weight="600" fill="#7D3E53">INPUT</text>
        <rect x="14" y="39" width="100" height="9" rx="4.5" fill="#E9E1F9"/>
        <rect x="14" y="55" width="84" height="9" rx="4.5" fill="#E9E1F9"/>
        <rect x="14" y="71" width="66" height="9" rx="4.5" fill="#F7D7E0" opacity="0.7"/>
        <text x="64" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#6D5E82">"hello world"</text>
      </g>

      <!-- Arrow 1 -->
      <path d="M161 145h22" stroke="#9B86D6" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 4"/>
      <path d="M177 139l7 6-7 6" stroke="#9B86D6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Step 2: Token chips -->
      <g transform="translate(192, 82)">
        <rect width="144" height="126" rx="16" fill="#FFFDFB" stroke="#D8CCF2" stroke-width="2"/>
        <rect x="14" y="14" width="64" height="14" rx="7" fill="#E9E1F9"/>
        <text x="46" y="24" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8.5" font-weight="600" fill="#5D4696">TOKENS</text>

        <rect x="14" y="40" width="52" height="24" rx="9" fill="#FDF2F5" stroke="#F0B8C9" stroke-width="1.4"/>
        <text x="40" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#352D3D">hi #01</text>

        <rect x="74" y="40" width="56" height="24" rx="9" fill="#EFF6F1" stroke="#B6D6BF" stroke-width="1.4"/>
        <text x="102" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#352D3D">ai #02</text>

        <rect x="14" y="72" width="64" height="24" rx="9" fill="#F3EFFB" stroke="#CBBBE8" stroke-width="1.4"/>
        <text x="46" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#352D3D">code #03</text>

        <rect x="84" y="72" width="46" height="24" rx="9" fill="#FBF0D1" stroke="#E5CF90" stroke-width="1.4"/>
        <text x="107" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#352D3D">♡ #04</text>

        <text x="72" y="114" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8.5" fill="#786D84">vocab → numeric IDs</text>
      </g>

      <!-- Arrow 2 -->
      <path d="M343 145h22" stroke="#9B86D6" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 4"/>
      <path d="M359 139l7 6-7 6" stroke="#9B86D6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Step 3: Embedding plot -->
      <g transform="translate(374, 48)">
        <rect width="238" height="196" rx="18" fill="#FFFDFB" stroke="#CBE0D0" stroke-width="2"/>
        <rect x="16" y="14" width="112" height="16" rx="8" fill="#EFF6F1"/>
        <text x="72" y="25" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8.5" font-weight="600" fill="#4A6D55">EMBEDDING SPACE (3D)</text>

        <!-- Axes -->
        <line x1="34" y1="158" x2="210" y2="158" stroke="#D8CCF2" stroke-width="1.5"/>
        <line x1="34" y1="54" x2="34" y2="158" stroke="#D8CCF2" stroke-width="1.5"/>
        <line x1="34" y1="158" x2="72" y2="128" stroke="#D8CCF2" stroke-width="1.5" stroke-dasharray="3 3"/>

        <!-- Similarity lines -->
        <line x1="92" y1="88" x2="128" y2="74" stroke="#B55C78" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.65"/>
        <line x1="128" y1="74" x2="112" y2="108" stroke="#B55C78" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.65"/>
        <line x1="168" y1="120" x2="190" y2="104" stroke="#4A6D55" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.65"/>

        <!-- Cluster halo -->
        <ellipse cx="110" cy="90" rx="38" ry="26" fill="#F7D7E0" opacity="0.32"/>
        <ellipse cx="180" cy="112" rx="28" ry="22" fill="#CBE0D0" opacity="0.35"/>

        <!-- Dots -->
        <circle cx="92" cy="88" r="7" fill="#E89BB2" stroke="#FFFDFB" stroke-width="2"/>
        <circle cx="128" cy="74" r="6" fill="#B55C78" stroke="#FFFDFB" stroke-width="2"/>
        <circle cx="112" cy="108" r="6.5" fill="#9B86D6" stroke="#FFFDFB" stroke-width="2"/>
        <circle cx="168" cy="120" r="6.5" fill="#73A181" stroke="#FFFDFB" stroke-width="2"/>
        <circle cx="190" cy="104" r="5.5" fill="#4A6D55" stroke="#FFFDFB" stroke-width="2"/>
        <circle cx="64" cy="132" r="5" fill="#BFAEEB" stroke="#FFFDFB" stroke-width="2"/>

        <text x="110" y="140" text-anchor="middle" font-family="Caveat, cursive" font-size="14" fill="#B55C78">similar meaning!</text>
        <text x="120" y="178" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#786D84">cosine similarity · nearest sentences</text>
      </g>

      <!-- Decorative sparkles -->
      <path d="M210 38c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8Z" fill="#B55C78" opacity="0.7"/>
      <path d="M350 248c1 4 2.5 5.5 6.5 6.5-4 1-5.5 2.5-6.5 6.5-1-4-2.5-5.5-6.5-6.5 4-1 5.5-2.5 6.5-6.5Z" fill="#9B86D6" opacity="0.7"/>
      <circle cx="58" cy="242" r="4" fill="#CBE0D0"/>
      <circle cx="290" cy="246" r="3" fill="#F7D7E0"/>
    </svg>
  `,

  detective: `
    <svg viewBox="0 0 420 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Digital Detective visual preview">
      <rect width="420" height="230" rx="20" fill="#EFF6F1"/>
      <defs>
        <pattern id="detGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#CBE0D0" stroke-width="0.7" opacity="0.6"/>
        </pattern>
      </defs>
      <rect width="420" height="230" rx="20" fill="url(#detGrid)"/>

      <!-- Terminal window -->
      <g transform="translate(34, 34)">
        <rect width="268" height="158" rx="14" fill="#FFFDFB" stroke="#9FC2A9" stroke-width="1.8"/>
        <rect width="268" height="28" rx="14" fill="#DCECE0"/>
        <rect y="16" width="268" height="12" fill="#DCECE0"/>
        <circle cx="18" cy="14" r="4.5" fill="#F0B8C9"/>
        <circle cx="33" cy="14" r="4.5" fill="#F3D999"/>
        <circle cx="48" cy="14" r="4.5" fill="#97C1A3"/>
        <text x="142" y="18" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#4A6D55">snai // detective.sh</text>

        <text x="16" y="54" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#4A6D55">$ python3 number_converter.py</text>
        <text x="16" y="75" font-family="JetBrains Mono, monospace" font-size="10" fill="#5D5368">dec: 42  →  bin: 101010</text>
        <text x="16" y="94" font-family="JetBrains Mono, monospace" font-size="10" fill="#5D5368">hex: 0x2A  ·  utf-8 verified</text>
        <line x1="16" y1="109" x2="246" y2="109" stroke="#E9E1F9" stroke-width="1.5"/>
        <text x="16" y="129" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#7B63BA">$ git checkout -b update-about</text>
        <text x="16" y="146" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#B55C78">✓ missions 00 → 08 complete</text>
      </g>

      <!-- Folder tab badge -->
      <g transform="translate(278, 126) rotate(5)">
        <rect width="106" height="68" rx="12" fill="#FBF0D1" stroke="#DFCA91" stroke-width="1.6"/>
        <text x="53" y="27" text-anchor="middle" font-family="Caveat, cursive" font-size="17" font-weight="700" fill="#5E4D24">Case File #08</text>
        <text x="53" y="45" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#6F5E34">OS · CLI · DNS</text>
        <text x="53" y="57" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#6F5E34">Git · Binary</text>
      </g>

      <!-- Magnifying glass doodle -->
      <g transform="translate(310, 34)">
        <circle cx="30" cy="30" r="22" fill="#F3EFFB" stroke="#7B63BA" stroke-width="3"/>
        <circle cx="30" cy="30" r="14" fill="#FFFDFB" opacity="0.7"/>
        <path d="M47 47l18 18" stroke="#352D3D" stroke-width="5" stroke-linecap="round"/>
        <path d="M23 23a8 8 0 0 1 11-1" stroke="#B55C78" stroke-width="2" stroke-linecap="round"/>
      </g>

      <path d="M22 18c.8 3.5 2 4.7 5.5 5.5-3.5.8-4.7 2-5.5 5.5-.8-3.5-2-4.7-5.5-5.5 3.5-.8 4.7-2 5.5-5.5Z" fill="#7B63BA" opacity="0.65"/>
    </svg>
  `,

  firstcommit: `
    <svg viewBox="0 0 420 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FirstCommit visual preview">
      <rect width="420" height="230" rx="20" fill="#FDF2F5"/>
      <circle cx="54" cy="196" r="40" fill="#F3EFFB" opacity="0.8"/>
      <circle cx="378" cy="42" r="32" fill="#EFF6F1" opacity="0.85"/>

      <!-- Retro pastel browser window -->
      <g transform="translate(46, 28)">
        <rect width="328" height="174" rx="16" fill="#FFFDFB" stroke="#E8B8C7" stroke-width="2"/>
        <rect width="328" height="30" rx="16" fill="#F7D7E0"/>
        <rect y="16" width="328" height="14" fill="#F7D7E0"/>
        <circle cx="18" cy="15" r="4.5" fill="#FFFDFB"/>
        <circle cx="33" cy="15" r="4.5" fill="#FFFDFB" opacity="0.75"/>
        <circle cx="48" cy="15" r="4.5" fill="#FFFDFB" opacity="0.55"/>
        <text x="164" y="19" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#7D3E53">firstcommit.os // guide</text>

        <!-- Sidebar file tree -->
        <rect x="14" y="42" width="96" height="118" rx="10" fill="#F3EFFB"/>
        <rect x="24" y="54" width="52" height="7" rx="3.5" fill="#9B86D6"/>
        <rect x="30" y="70" width="60" height="6" rx="3" fill="#C9BBE8"/>
        <rect x="30" y="84" width="48" height="6" rx="3" fill="#C9BBE8"/>
        <rect x="30" y="98" width="66" height="6" rx="3" fill="#E89BB2"/>
        <rect x="30" y="112" width="54" height="6" rx="3" fill="#C9BBE8"/>
        <rect x="24" y="132" width="76" height="18" rx="6" fill="#FFFDFB" stroke="#D8CCF2"/>
        <text x="62" y="144" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" font-weight="600" fill="#5D4696">10-step map</text>

        <!-- Main content cards -->
        <rect x="122" y="42" width="192" height="52" rx="10" fill="#EFF6F1" stroke="#CBE0D0"/>
        <text x="136" y="61" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#352D3D">Explain any GitHub repo</text>
        <text x="136" y="77" font-family="DM Sans, sans-serif" font-size="8.5" fill="#4A6D55">plain-English stack + folder guide</text>

        <rect x="122" y="102" width="92" height="58" rx="10" fill="#FBF0D1" stroke="#E5CF90"/>
        <text x="168" y="124" text-anchor="middle" font-family="Caveat, cursive" font-size="15" font-weight="700" fill="#5E4D24">good first</text>
        <text x="168" y="142" text-anchor="middle" font-family="Caveat, cursive" font-size="15" font-weight="700" fill="#5E4D24">issues!</text>

        <rect x="222" y="102" width="92" height="58" rx="10" fill="#F3EFFB" stroke="#D8CCF2"/>
        <circle cx="242" cy="122" r="6" fill="#9B86D6"/>
        <path d="M242 128v16M242 136h18" stroke="#9B86D6" stroke-width="2" stroke-linecap="round"/>
        <circle cx="266" cy="136" r="5" fill="#E89BB2"/>
        <text x="278" y="125" font-family="JetBrains Mono, monospace" font-size="8" fill="#5D4696">PR #1</text>
        <text x="268" y="151" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="7.5" fill="#6D5E82">first commit ♡</text>
      </g>

      <path d="M380 184c1 4 2.5 5.5 6.5 6.5-4 1-5.5 2.5-6.5 6.5-1-4-2.5-5.5-6.5-6.5 4-1 5.5-2.5 6.5-6.5Z" fill="#B55C78" opacity="0.7"/>
    </svg>
  `,

  opensource: `
    <svg viewBox="0 0 420 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Web Dev for Beginners open source fork preview">
      <rect width="420" height="230" rx="20" fill="#F3EFFB"/>
      <circle cx="366" cy="186" r="46" fill="#FDF2F5" opacity="0.8"/>

      <!-- Open notebook -->
      <g transform="translate(52, 42)">
        <rect width="140" height="146" rx="14" fill="#FFFDFB" stroke="#D8CCF2" stroke-width="2"/>
        <rect x="136" width="140" height="146" rx="14" fill="#FFFDFB" stroke="#D8CCF2" stroke-width="2"/>
        <line x1="138" y1="6" x2="138" y2="140" stroke="#C9BBE8" stroke-width="2" stroke-dasharray="5 5"/>

        <!-- Left page: HTML/CSS lessons -->
        <rect x="18" y="20" width="94" height="12" rx="6" fill="#E9E1F9"/>
        <rect x="18" y="42" width="100" height="6" rx="3" fill="#E9E1F9"/>
        <rect x="18" y="56" width="84" height="6" rx="3" fill="#E9E1F9"/>
        <rect x="18" y="70" width="92" height="6" rx="3" fill="#F7D7E0"/>
        <rect x="18" y="92" width="100" height="34" rx="8" fill="#EFF6F1" stroke="#CBE0D0"/>
        <text x="68" y="113" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#4A6D55">&lt;learn-web /&gt;</text>

        <!-- Right page: Branch / PR diagram -->
        <text x="206" y="30" text-anchor="middle" font-family="Caveat, cursive" font-size="16" font-weight="700" fill="#5D4696">my fork &amp; PRs</text>
        <line x1="168" y1="48" x2="168" y2="128" stroke="#9B86D6" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M168 106c0-20 34-18 34-38" stroke="#E89BB2" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="168" cy="52" r="5.5" fill="#9B86D6"/>
        <circle cx="168" cy="122" r="5.5" fill="#9B86D6"/>
        <circle cx="202" cy="68" r="5.5" fill="#E89BB2"/>

        <rect x="216" y="58" width="44" height="16" rx="8" fill="#FDF2F5" stroke="#F0B8C9"/>
        <text x="238" y="69" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#B55C78">PR #38</text>
        <rect x="182" y="88" width="76" height="16" rx="8" fill="#EFF6F1" stroke="#CBE0D0"/>
        <text x="220" y="99" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" font-weight="600" fill="#4A6D55">5 open PRs</text>
        <text x="220" y="124" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="7.5" fill="#786D84">forked curriculum</text>
      </g>

      <!-- Floating heart / star sticker -->
      <g transform="translate(332, 34) rotate(8)">
        <rect width="56" height="36" rx="10" fill="#FBF0D1" stroke="#E5CF90" stroke-width="1.5"/>
        <text x="28" y="23" text-anchor="middle" font-family="Caveat, cursive" font-size="14" font-weight="700" fill="#5E4D24">docs ♡</text>
      </g>
    </svg>
  `,

  placeholder: `
    <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Future SnAI coursework placeholder">
      <rect width="420" height="200" rx="18" fill="#FDF9F4"/>
      <rect x="12" y="12" width="396" height="176" rx="14" stroke="#D8CCF2" stroke-width="2" stroke-dasharray="7 7"/>
      <circle cx="210" cy="78" r="28" fill="#F3EFFB"/>
      <path d="M210 62c1.2 6.8 3.2 8.8 10 10-6.8 1.2-8.8 3.2-10 10-1.2-6.8-3.2-8.8-10-10 6.8-1.2 8.8-3.2 10-10Z" fill="#9B86D6"/>
      <circle cx="234" cy="60" r="4" fill="#F7D7E0"/>
      <circle cx="186" cy="96" r="3.5" fill="#CBE0D0"/>
      <text x="210" y="132" text-anchor="middle" font-family="Caveat, cursive" font-size="22" font-weight="700" fill="#5D4696">room for the next SnAI project ♡</text>
      <text x="210" y="156" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#786D84">add inside data/projects.js whenever ready</text>
    </svg>
  `
};
