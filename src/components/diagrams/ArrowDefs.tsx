interface ArrowDefsProps {
  readonly prefix: string
}

const COLORS = [
  { key: 'ink', fill: 'var(--svg-ink)' },
  { key: 'muted', fill: 'var(--svg-muted)' },
  { key: 'force', fill: 'var(--svg-force)' },
  { key: 'velocity', fill: 'var(--svg-velocity)' },
  { key: 'field', fill: 'var(--svg-field)' },
] as const

export function ArrowDefs({ prefix }: ArrowDefsProps) {
  return (
    <defs>
      {COLORS.map(({ key, fill }) => (
        <marker
          key={key}
          id={`${prefix}-${key}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.8 L 8.8 5 L 1 8.2 z" fill={fill} />
        </marker>
      ))}
    </defs>
  )
}
