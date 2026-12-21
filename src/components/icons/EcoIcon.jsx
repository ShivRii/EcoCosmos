
import { useId } from 'react'

const themes = {
  overview: ['#8BE5FF', '#2586D8', '#123D83'],
  earth: ['#9AF5D2', '#20BDA0', '#07556D'],
  space: ['#E2C4FF', '#9870F5', '#49318E'],
  quiz: ['#FFE6A0', '#F5AC38', '#A65A16'],
  ai: ['#A5F5FF', '#45BDEB', '#6655D9'],
  lifetime: ['#C9C7FF', '#8582E8', '#3D438E'],
  achievements: ['#B5FFE9', '#39D6B0', '#087C76'],
  profile: ['#B9E5FF', '#59A8E5', '#28558D'],
  logo: ['#B5F5FF', '#42B8E8', '#3567B9'],

  climate: ['#B9F5A7', '#56C66C', '#176B48'],
  temperature: ['#FFD0A0', '#F17B48', '#A63C35'],
  airQuality: ['#B5F5E9', '#42C9B2', '#176D78'],
  co2: ['#D2C5FF', '#9276E8', '#51439B'],
  atmosphere: ['#B4E8FF', '#5DADEB', '#315A9D'],
  globe: ['#A6F1E8', '#35BBAE', '#17677B'],
  asteroid: ['#FFD6AE', '#D98B62', '#784C58'],
  solar: ['#FFEBA3', '#F5B83F', '#B66A20'],
  satellite: ['#D6E5FF', '#789BD9', '#435A9C'],
  planet: ['#E8C5FF', '#A27BE8', '#65439D'],
  orbit: ['#C7D5FF', '#788EEB', '#414D9E'],
  research: ['#C5F2FF', '#5DBDDC', '#286B9B'],
  data: ['#B9D8FF', '#648FE5', '#354D9D'],
  discovery: ['#FFF0A8', '#E8B94F', '#A76C25'],
  book: ['#C5F4DF', '#57C49C', '#23765E'],
  settings: ['#D6E0F0', '#879BB8', '#465A79'],
  notification: ['#FFD0DB', '#E8799B', '#99466D'],
  search: ['#C4EDFF', '#65B8E5', '#326B9E'],
  map: ['#B8F2C8', '#52BD7B', '#26704F'],
  wind: ['#B5F4FF', '#54C8E6', '#267B9C'],
  leaf: ['#C7F5A9', '#72C65B', '#347A42'],
  rocket: ['#FFD2B6', '#EF8B69', '#A64C58'],
  telescope: ['#D9D0FF', '#9789E8', '#514A9A'],
  calendar: ['#C5E6FF', '#6DADE0', '#385D9B'],
}

export default function EcoIcon({
  name = 'overview',
  size = 28,
  className = '',
}) {
  const uid = useId().replace(/:/g, '')
  const [light, mid, dark] = themes[name] || themes.overview

  const common = {
    fill: 'none',
    stroke: light,
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`shrink-0 overflow-visible ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-body`} x1="12" y1="8" x2="52" y2="58">
          <stop stopColor={light} />
          <stop offset=".48" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${uid}-shine`} x1="15" y1="10" x2="48" y2="52">
          <stop stopColor="white" stopOpacity=".85" />
          <stop offset="1" stopColor={light} stopOpacity=".05" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`}>
          <stop stopColor={mid} stopOpacity=".4" />
          <stop offset="1" stopColor={mid} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="32" r="29" fill={`url(#${uid}-glow)`} />

      {name === 'overview' && (
        <g>
          <rect x="12" y="13" width="40" height="38" rx="10"
            fill={`url(#${uid}-body)`} stroke={light} strokeOpacity=".8" />
          <path d="M20 23h9v9h-9zM35 23h9v9h-9zM20 37h9v7h-9zM35 37h9v7h-9z"
            fill="#071B37" fillOpacity=".65" stroke={light} strokeOpacity=".65" />
          <path d="M16 18h22" stroke="white" strokeOpacity=".5" strokeWidth="2" />
          <path d="M8 32h4m40 0h4" {...common} />
        </g>
      )}

      {name === 'earth' && (
        <g>
          <circle cx="32" cy="32" r="20" fill={`url(#${uid}-body)`}
            stroke={light} strokeWidth="1.4" />
          <path d="M16 26l8-7 6 2 2 7-6 3-3 7-7-3zm18-8 7 2 5 7-6 3-4-4-5-1zM34 39l8-3 6 5-5 7-8-2z"
            fill="#B7F7D9" fillOpacity=".8" />
          <ellipse cx="32" cy="32" rx="27" ry="10"
            transform="rotate(-24 32 32)" stroke={light} strokeOpacity=".8" strokeWidth="1.5" />
          <path d="M20 17c7-5 17-6 24-1" stroke="white" strokeOpacity=".65" strokeWidth="2" />
          <circle cx="49" cy="16" r="2" fill="white" />
        </g>
      )}

      {name === 'space' && (
        <g>
          <ellipse cx="32" cy="34" rx="27" ry="10"
            transform="rotate(-22 32 34)" stroke={light} strokeWidth="4" strokeOpacity=".8" />
          <circle cx="32" cy="31" r="14" fill={`url(#${uid}-body)`}
            stroke={light} strokeWidth="1.5" />
          <path d="M22 23c5-5 13-7 19-3" stroke="white" strokeOpacity=".7" strokeWidth="2" />
          <path d="M8 15l2-4 2 4 4 2-4 2-2 4-2-4-4-2z" fill={light} />
          <circle cx="53" cy="46" r="2" fill="white" />
        </g>
      )}

      {name === 'quiz' && (
        <g>
          <path d="M19 14h26a4 4 0 014 4v31H15V18a4 4 0 014-4z"
            fill={`url(#${uid}-body)`} stroke={light} />
          <path d="M24 14v-3h16v3" stroke="white" strokeWidth="2" />
          <path d="M23 26h18M23 34h18M23 42h11" stroke="#402B12"
            strokeWidth="3" strokeLinecap="round" />
          <path d="m20 26 2 2 4-5m-6 11 2 2 4-5"
            stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M45 43l3 3 7-9" stroke={light} strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {name === 'ai' && (
        <g>
          <circle cx="32" cy="32" r="20" fill={`url(#${uid}-body)`}
            fillOpacity=".3" stroke={light} strokeWidth="1.5" />
          <ellipse cx="32" cy="32" rx="26" ry="11" stroke={light}
            strokeWidth="1.5" transform="rotate(55 32 32)" />
          <ellipse cx="32" cy="32" rx="26" ry="11" stroke={light}
            strokeWidth="1.5" transform="rotate(-55 32 32)" />
          <circle cx="32" cy="32" r="8" fill={`url(#${uid}-body)`}
            stroke="white" strokeOpacity=".8" />
          <circle cx="32" cy="32" r="3" fill="white" />
          <circle cx="10" cy="21" r="2.5" fill={light} />
          <circle cx="53" cy="21" r="2.5" fill={light} />
          <circle cx="32" cy="5" r="2" fill="white" />
        </g>
      )}

      {name === 'lifetime' && (
        <g>
          <path d="M12 48l14-20 9 10 8-17 10 27H12z"
            fill={`url(#${uid}-body)`} stroke={light} />
          <path d="M26 28l4 5 5-1-4-4zM43 21l3 6 4 1-4-7z"
            fill="white" fillOpacity=".65" />
          <path d="M13 52h39" stroke={light} strokeWidth="2" />
          <circle cx="18" cy="15" r="2" fill="white" />
          <circle cx="47" cy="12" r="1.5" fill={light} />
        </g>
      )}

      {name === 'achievements' && (
        <g>
          <path d="M22 12h20v10c0 11-5 17-10 17s-10-6-10-17z"
            fill={`url(#${uid}-body)`} stroke={light} />
          <path d="M22 18H13v5c0 8 5 12 12 12M42 18h9v5c0 8-5 12-12 12"
            stroke={light} strokeWidth="3" />
          <path d="M32 39v8m-9 5h18l-3-5H26z" fill={mid} stroke={light} />
          <path d="m32 17 2.5 5 5.5.8-4 4 .9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-4 5.5-.8z"
            fill="#FFF1B9" />
        </g>
      )}

      {name === 'profile' && (
        <g>
          <circle cx="32" cy="23" r="11" fill={`url(#${uid}-body)`}
            stroke={light} />
          <path d="M13 53c1-12 8-18 19-18s18 6 19 18"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="1.8" />
          <path d="M23 19c3-7 13-8 18-1" stroke="white"
            strokeOpacity=".65" strokeWidth="2" />
          <circle cx="48" cy="14" r="2" fill="white" />
        </g>
      )}

      {name === 'logo' && (
        <g>
          <circle cx="32" cy="32" r="21" fill={`url(#${uid}-body)`}
            fillOpacity=".35" stroke={light} strokeWidth="1.5" />
          <ellipse cx="32" cy="32" rx="28" ry="11"
            transform="rotate(-32 32 32)" stroke={light} strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="28" ry="11"
            transform="rotate(32 32 32)" stroke="white" strokeOpacity=".5" />
          <circle cx="32" cy="32" r="7" fill={`url(#${uid}-body)`}
            stroke="white" strokeOpacity=".8" />
          <circle cx="32" cy="32" r="2.5" fill="white" />
        </g>
      )}

      {name === 'climate' && (
        <g>
          <path d="M32 9v8m0 30v8M9 32h8m30 0h8M16 16l6 6m20 20 6 6m0-32-6 6m-20 20-6 6"
            stroke={light} strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="32" r="15" fill={`url(#${uid}-body)`} stroke={light} />
          <path d="M21 34c7-12 16-12 23-7-3 11-11 17-23 7z"
            fill="#D7FFC4" />
          <path d="M25 39c4-6 9-10 15-13" stroke={dark} strokeWidth="2" />
        </g>
      )}

      {name === 'temperature' && (
        <g>
          <path d="M27 12a7 7 0 0114 0v25a12 12 0 11-14 0z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <path d="M34 18v27" stroke="white" strokeWidth="4" strokeLinecap="round" />
          <circle cx="34" cy="45" r="6" fill="#FFF0D4" />
          <path d="M44 19h7m-7 8h5m-5 8h7" stroke={light} strokeWidth="2" />
        </g>
      )}

      {name === 'airQuality' && (
        <g>
          <path d="M9 23h27c9 0 9-12 1-12-4 0-6 2-7 5M9 33h40c9 0 8 12 0 12-4 0-6-2-7-5M9 43h17"
            stroke={light} strokeWidth="3" strokeLinecap="round" />
          <circle cx="51" cy="18" r="4" fill={mid} />
          <circle cx="17" cy="52" r="3" fill={light} />
        </g>
      )}

      {name === 'co2' && (
        <g>
          <path d="M20 14h24l7 12-7 24H20l-7-24z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="1.5" />
          <circle cx="24" cy="26" r="4" fill="#E8E1FF" />
          <circle cx="40" cy="26" r="4" fill="#E8E1FF" />
          <circle cx="32" cy="41" r="5" fill="#E8E1FF" />
          <path d="M27 28l3 9m7-9-3 9" stroke={dark} strokeWidth="2" />
          <path d="M18 54h28" stroke={light} strokeWidth="2" />
        </g>
      )}

      {name === 'atmosphere' && (
        <g>
          <circle cx="32" cy="32" r="12" fill={`url(#${uid}-body)`}
            stroke={light} />
          <ellipse cx="32" cy="32" rx="25" ry="18" stroke={light} strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="29" ry="23" stroke={light} strokeOpacity=".45" />
          <path d="M13 20c9-9 28-12 39-4M10 42c9 11 29 14 43 5"
            stroke="white" strokeOpacity=".7" strokeWidth="2" />
        </g>
      )}

      {name === 'globe' && (
        <g>
          <circle cx="32" cy="32" r="22" fill={`url(#${uid}-body)`}
            stroke={light} strokeWidth="2" />
          <path d="M10 32h44M32 10c-13 12-13 32 0 44M32 10c13 12 13 32 0 44"
            stroke="white" strokeOpacity=".8" strokeWidth="1.6" />
          <path d="M14 21c11 5 25 5 36 0M14 43c11-5 25-5 36 0"
            stroke={light} strokeWidth="1.5" />
        </g>
      )}

      {name === 'asteroid' && (
        <g>
          <path d="M17 18l12-7 13 5 10 12-4 16-14 10-16-6-7-15z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <path d="m17 18 10 9-4 11-12 0m18-20 5 12 16-2M23 38l11 16m4-39-5 12"
            stroke={dark} strokeWidth="2" />
          <path d="M22 19l8-4m11 8 7 5" stroke="white" strokeOpacity=".6" strokeWidth="2" />
        </g>
      )}

      {name === 'solar' && (
        <g>
          <circle cx="32" cy="32" r="13" fill={`url(#${uid}-body)`}
            stroke={light} strokeWidth="2" />
          <path d="M32 5v10m0 34v10M5 32h10m34 0h10M13 13l7 7m24 24 7 7m0-38-7 7M20 44l-7 7"
            stroke={light} strokeWidth="3" strokeLinecap="round" />
          <path d="M26 27c4-5 11-5 14 0" stroke="white" strokeWidth="2" />
        </g>
      )}

      {name === 'satellite' && (
        <g>
          <path d="M26 26l12 12m-9-17 14 14m-19-8 14 14"
            stroke={light} strokeWidth="2" />
          <rect x="24" y="24" width="16" height="16" rx="3"
            transform="rotate(45 32 32)" fill={`url(#${uid}-body)`}
            stroke={light} />
          <path d="M13 13l10 10-7 7-10-10zm38 38L41 41l7-7 10 10z"
            fill={mid} stroke={light} strokeWidth="1.5" />
          <path d="M32 9v8m15 15h8" stroke="white" strokeWidth="2" />
        </g>
      )}

      {name === 'planet' && (
        <g>
          <circle cx="32" cy="31" r="17" fill={`url(#${uid}-body)`}
            stroke={light} strokeWidth="1.5" />
          <path d="M17 26c9-8 23-8 30-1M18 38c9 6 21 6 29-1"
            stroke="white" strokeOpacity=".65" strokeWidth="2" />
          <ellipse cx="32" cy="34" rx="29" ry="8"
            transform="rotate(-18 32 34)" stroke={light} strokeWidth="3" />
          <circle cx="17" cy="15" r="2" fill="white" />
        </g>
      )}

      {name === 'orbit' && (
        <g>
          <circle cx="32" cy="32" r="7" fill={`url(#${uid}-body)`}
            stroke={light} />
          <ellipse cx="32" cy="32" rx="26" ry="11"
            transform="rotate(45 32 32)" stroke={light} strokeWidth="2.5" />
          <ellipse cx="32" cy="32" rx="26" ry="11"
            transform="rotate(-45 32 32)" stroke={light} strokeWidth="2.5" />
          <circle cx="13" cy="13" r="4" fill={mid} stroke={light} />
          <circle cx="51" cy="13" r="3" fill="white" />
        </g>
      )}

      {name === 'research' && (
        <g>
          <path d="M24 12h16m-12 0v17L17 47a5 5 0 004 7h22a5 5 0 004-7L36 29V12"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <path d="M21 43h22M25 37c5-4 10 5 15 0" stroke="white" strokeWidth="2" />
          <circle cx="29" cy="43" r="2" fill={light} />
          <circle cx="38" cy="39" r="2" fill={light} />
        </g>
      )}

      {name === 'data' && (
        <g>
          <rect x="10" y="11" width="44" height="42" rx="7"
            fill={`url(#${uid}-body)`} stroke={light} />
          <path d="M18 43V34h7v9m7 0V25h7v18m7 0V17h5v26"
            fill="#102C59" stroke="white" strokeWidth="1.5" />
          <path d="M17 19h12" stroke="white" strokeWidth="2" />
        </g>
      )}

      {name === 'discovery' && (
        <g>
          <path d="M32 7l6 17 18 2-14 11 5 18-15-10-15 10 5-18L8 26l18-2z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="1.5" />
          <circle cx="32" cy="31" r="6" fill="white" fillOpacity=".85" />
          <path d="M9 12l3 3m40-3-3 3M7 48l4-2m42 2-4-2"
            stroke={light} strokeWidth="2" />
        </g>
      )}

      {name === 'book' && (
        <g>
          <path d="M9 15c9-4 17-2 23 3v34c-7-6-15-7-23-3z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="1.7" />
          <path d="M55 15c-9-4-17-2-23 3v34c7-6 15-7 23-3z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="1.7" />
          <path d="M15 23c5-2 10-1 13 2m-13 6c5-2 10-1 13 2m20-10c-5-2-10-1-13 2m13 6c-5-2-10-1-13 2"
            stroke="white" strokeOpacity=".7" strokeWidth="1.5" />
        </g>
      )}

      {name === 'settings' && (
        <g>
          <path d="M27 9h10l2 7 6 3 7-2 5 9-5 5v3l5 5-5 9-7-2-6 3-2 7H27l-2-7-6-3-7 2-5-9 5-5v-3l-5-5 5-9 7 2 6-3z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="1.5" />
          <circle cx="32" cy="33" r="9" fill={dark} stroke="white" strokeWidth="2" />
          <circle cx="32" cy="33" r="3" fill={light} />
        </g>
      )}

      {name === 'notification' && (
        <g>
          <path d="M18 43V28a14 14 0 0128 0v15l5 6H13z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <path d="M26 53c2 5 10 5 12 0" stroke="white" strokeWidth="2" />
          <circle cx="48" cy="14" r="6" fill="#FF829F" stroke="white" />
        </g>
      )}

      {name === 'search' && (
        <g>
          <circle cx="27" cy="27" r="17" fill={`url(#${uid}-body)`}
            stroke={light} strokeWidth="2.5" />
          <path d="m40 40 14 14" stroke={light} strokeWidth="7" strokeLinecap="round" />
          <path d="M19 25c2-7 10-11 16-6" stroke="white" strokeWidth="2" />
        </g>
      )}

      {name === 'map' && (
        <g>
          <path d="m8 17 15-7 18 7 15-7v37l-15 7-18-7-15 7z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <path d="M23 10v37m18-30v37" stroke="white" strokeOpacity=".7" strokeWidth="2" />
          <path d="M32 19c-7 0-11 5-11 11 0 8 11 19 11 19s11-11 11-19c0-6-4-11-11-11z"
            fill={dark} stroke="white" strokeWidth="1.5" />
          <circle cx="32" cy="30" r="4" fill={light} />
        </g>
      )}

      {name === 'wind' && (
        <g>
          <path d="M8 22h34c9 0 9-12 1-12-4 0-6 2-7 5M8 32h44c9 0 8 12 0 12-4 0-6-2-7-5M8 42h18"
            stroke={light} strokeWidth="3" strokeLinecap="round" />
          <path d="M16 52h14" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {name === 'leaf' && (
        <g>
          <path d="M51 10C20 10 9 24 13 41c3 13 17 15 28 5 10-9 10-25 10-36z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <path d="M14 51c10-15 19-23 32-34M26 37l-2-11m9 2 10 2"
            stroke="white" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {name === 'rocket' && (
        <g>
          <path d="M32 7c12 7 17 19 14 32L32 52 18 39C15 26 20 14 32 7z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <circle cx="32" cy="26" r="6" fill={dark} stroke="white" strokeWidth="2" />
          <path d="M18 35 9 44l12 1m25-10 9 9-12 1M25 49l7 9 7-9"
            fill={mid} stroke={light} strokeWidth="2" />
        </g>
      )}

      {name === 'telescope' && (
        <g>
          <path d="m16 15 26 10-7 17-26-10z"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <path d="m42 25 9 4-7 17-9-4z" fill={dark} stroke={light} strokeWidth="2" />
          <path d="m25 39-9 17m18-14 7 14m-17-7h19"
            stroke={light} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="14" cy="10" r="2" fill="white" />
          <circle cx="51" cy="13" r="2" fill={light} />
        </g>
      )}

      {name === 'calendar' && (
        <g>
          <rect x="10" y="14" width="44" height="39" rx="7"
            fill={`url(#${uid}-body)`} stroke={light} strokeWidth="2" />
          <path d="M10 26h44M22 9v11m20-11v11"
            stroke="white" strokeWidth="3" strokeLinecap="round" />
          <path d="M19 34h5m7 0h5m7 0h3M19 43h5m7 0h5"
            stroke={dark} strokeWidth="3" strokeLinecap="round" />
          <rect x="38" y="39" width="8" height="8" rx="2" fill="white" />
        </g>
      )}
    </svg>
  )
}
