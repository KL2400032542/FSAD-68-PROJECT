export default function Blob({ color1 = '#8b5cf6', color2 = '#e879f9', size = 420, style = {} }) {
  const id = `bg${color1.replace('#', '')}`
  return (
    <div style={{ width: size, height: size, flexShrink: 0, ...style }}>
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', animation: 'blob-rotate 18s linear infinite' }}>
        <defs>
          <radialGradient id={id} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color1} stopOpacity="0.9" />
            <stop offset="60%" stopColor={color2} stopOpacity="0.7" />
            <stop offset="100%" stopColor={color1} stopOpacity="0.2" />
          </radialGradient>
        </defs>
        <path fill={`url(#${id})`}
          d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-1C87,14.2,81.4,28.4,73.4,41.1C65.4,53.8,55,65,42.6,72.5C30.2,80,15.1,83.8,0.2,83.5C-14.7,83.1,-29.4,78.6,-43.5,71.4C-57.6,64.2,-71,54.2,-78.5,41C-86,27.7,-87.6,11.1,-84.8,-4.2C-82,-19.5,-74.7,-33.5,-65.4,-45.7C-56.1,-57.9,-44.7,-68.3,-31.8,-75.9C-18.9,-83.5,-4.5,-88.4,8.3,-87.3C21.1,-86.2,30.6,-83.6,44.7,-76.4Z"
          transform="translate(100 100)" />
      </svg>
    </div>
  )
}