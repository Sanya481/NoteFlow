export const PinIcon = ({ active = false, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={active ? '#ff5252' : 'none'}
    stroke={active ? '#ff5252' : '#666'}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 17l-5-5V8a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v4l-5 5z" />
    <line x1="12" y1="22" x2="12" y2="17" />
  </svg>
);
