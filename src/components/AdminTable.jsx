import { useEffect, useRef, useState } from 'react'

export function TableRow({ values, actions, id, highlight = false }) {
  const row = useRef(null)
  const [highlighted, setHighlighted] = useState(highlight)
  useEffect(() => {
    if (!highlight) return
    row.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    const timeout = window.setTimeout(() => setHighlighted(false), 3000)
    return () => window.clearTimeout(timeout)
  }, [highlight])

  return (
    <tr id={id} ref={row} className={highlighted ? 'highlight-row' : undefined}>
      {values.map((value, index) => (
        <td key={index}>{value}</td>
      ))}
      {actions && (
        <td>
          <div className="action-buttons">{actions}</div>
        </td>
      )}
    </tr>
  )
}

export function EmptyRow({ columns, resource }) {
  return (
    <tr>
      <td colSpan={columns}>
        {resource.error?.message || (resource.loading ? 'Loading...' : 'No records found.')}
      </td>
    </tr>
  )
}
