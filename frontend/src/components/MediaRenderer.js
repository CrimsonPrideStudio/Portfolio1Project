import { resolveMediaUrl } from "../lib/media.js";

export default function MediaRenderer({ src, alt, className = "", style, loading = "lazy" }) {
  if (!src) return null;

  const resolvedSrc = resolveMediaUrl(src);
  const isVideo = src.match(/\.(mp4|webm|ogg)$/i);

  if (isVideo) {
    return (
      <video
        src={resolvedSrc}
        className={className}
        style={style}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={resolvedSrc} alt={alt || ""} className={className} style={style} loading={loading} />;
}
