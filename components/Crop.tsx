/** An image cropped exactly as in Figma: a fixed-ratio box with the photo offset inside it (percentages from Figma). */
export default function Crop({ src, alt = '', ratio, h, l, t, w, className, style }: { src: string; alt?: string; ratio?: string; h?: number; l?: number; t?: number; w?: number; className?: string; style?: React.CSSProperties }) {
  const custom = h !== undefined;
  return (
    <div className={'crop' + (className ? ' ' + className : '')} style={{ aspectRatio: ratio, ...style }}>
      <img src={src} alt={alt} loading="lazy" style={custom ? { position: 'absolute', height: `${h}%`, left: `${l}%`, top: `${t}%`, width: `${w}%`, maxWidth: 'none' } : { width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
  );
}
