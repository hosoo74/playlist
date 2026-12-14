import type { ReactNode } from 'react'

export default function EmptyState({ message, children }: { message?: string; children?: ReactNode }) {
  return (
    <div className="empty-state">
      {message && <p className="empty-message">{message}</p>}
      {children}
    </div>
  )
}
