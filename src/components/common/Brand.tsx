export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="3.6" fill="currentColor" />
      {[0, 60, 120, 180, 240, 300].map(angle => <circle key={angle} cx="20" cy="10.6" r="2.7" fill="currentColor" transform={`rotate(${angle} 20 20)`} />)}
      {[30, 90, 150, 210, 270, 330].map(angle => <circle key={angle} cx="20" cy="4" r="3.5" fill="#ffb31f" transform={`rotate(${angle} 20 20)`} />)}
    </svg>
  );
}

export function Brand() {
  return <a className="brand" href="/" aria-label="Synchronic home"><BrandMark /><span>Synchronic</span></a>;
}
