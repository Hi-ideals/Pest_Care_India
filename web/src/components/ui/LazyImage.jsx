export function LazyImage({ src, alt = '', className = '', fallback = '/placeholder.svg', ...props }) {
  return (
    <img
      src={src || fallback}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={(e) => {
        if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
      }}
      {...props}
    />
  );
}
