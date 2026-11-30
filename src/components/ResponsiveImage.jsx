import { imageMeta } from '../data/imageMeta'

/**
 * Responsive image with AVIF → WebP → JPEG fallback chain.
 *
 * - serves width-appropriate derivatives via srcset/sizes
 * - ships intrinsic width/height so the browser reserves space (no layout shift)
 * - keeps a single JPEG original as the final fallback
 *
 * Props:
 *  name        key from src/data/imageMeta.js (file name without extension)
 *  alt         alt text — pass "" for purely decorative images
 *  sizes       responsive sizes attribute matching the layout
 *  priority    true for above-the-fold images (eager + high fetch priority)
 *  className   classes applied to the <img> (sizing / object-fit)
 */
export default function ResponsiveImage({
  name,
  alt,
  sizes = '100vw',
  priority = false,
  className = '',
  ...rest
}) {
  const meta = imageMeta[name]

  // Graceful fallback if metadata is missing
  if (!meta) {
    return (
      <img
        src={`/images/${name}.jpg`}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...rest}
      />
    )
  }

  const withAvif = meta.sources.filter((source) => source.avif)
  const withWebp = meta.sources.filter((source) => source.webp)
  const buildSrcSet = (list, key) => list.map((source) => `${source[key]} ${source.width}w`).join(', ')
  const largest = meta.sources[meta.sources.length - 1]

  return (
    <picture style={{ display: 'contents' }}>
      {withAvif.length > 0 && (
        <source type="image/avif" srcSet={buildSrcSet(withAvif, 'avif')} sizes={sizes} />
      )}
      {withWebp.length > 0 && (
        <source type="image/webp" srcSet={buildSrcSet(withWebp, 'webp')} sizes={sizes} />
      )}
      <img
        src={`/images/${name}.jpg`}
        srcSet={buildSrcSet(meta.sources, 'webp')}
        sizes={sizes}
        width={meta.width}
        height={meta.height}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : undefined}
        decoding="async"
        {...rest}
      />
    </picture>
  )
}
