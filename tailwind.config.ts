import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],
 theme:{extend:{colors:{ink:'#14202B',steel:'#5B6B78',mist:'#EEF1F3',ultra:'#2340C8',signal:'#F2B705'},
 fontFamily:{display:['var(--font-display)','sans-serif'],body:['var(--font-body)','sans-serif']}}},plugins:[]} satisfies Config;
