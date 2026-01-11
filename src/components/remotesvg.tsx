import { cache } from 'react'

type Props = {
  src: string
  className?: string
  width?: number | string
  height?: number | string
  title?: string
  alt?: string           // ← new prop
}

const getSvgContent = cache(async (url: string) => {
  const res = await fetch(url, {
    next: { revalidate: 3600 },
  })

  if (!res.ok) throw new Error(`Failed to fetch SVG: ${res.status}`)

  const text = await res.text()
  return text
})

export default async function RemoteSvg({
  src,
  className = '',
  width = '100%',
  height = '100%',
  title,
  alt = '',              // default empty = decorative image
}: Props) {
  let svgContent: string

  try {
    svgContent = await getSvgContent(src)
  } catch (error) {
    console.error(error)
    return <div className="text-red-500">Failed to load SVG</div>
  }

  // Important: We remove possible outer <svg> width/height attributes
  // so we can control size purely via CSS
  const cleanedSvg = svgContent
    .replace(/width="[^"]*"/g, '')
    .replace(/height="[^"]*"/g, '')

  const accessibilityProps = alt
    ? {
        role: 'img' as const,
        'aria-label': alt,
      }
    : {
        role: 'img' as const,
        'aria-hidden': 'true' as const, // decorative image
      }

  return (
    <div
      className={className}
      style={{ width, height }}
      title={title}
      {...accessibilityProps}
      dangerouslySetInnerHTML={{ __html: cleanedSvg }}
    />
  )
}