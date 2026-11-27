import { useEffect, useRef } from 'react'

/**
 * Colour-graded image / video. Videos only play while on screen (saves CPU/battery).
 * `grade` picks the look: 'wine' (default), 'amber', 'noir'.
 */
export default function Media({ src, poster, alt = '', className = '', grade = 'wine', innerRef, eager = false }) {
  const vid = useRef(null)
  const isVideo = src.endsWith('.mp4')

  useEffect(() => {
    if (!isVideo) return
    const v = vid.current
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { rootMargin: '200px' }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [isVideo])

  return (
    <div className={`graded graded--${grade} ${className}`}>
      <div className="graded__inner" ref={innerRef}>
        {isVideo ? (
          <video ref={vid} src={src} poster={poster} muted loop playsInline preload={eager ? 'auto' : 'metadata'} aria-label={alt} />
        ) : (
          <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} />
        )}
      </div>
    </div>
  )
}
