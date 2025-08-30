    import { useEffect } from 'react'

    export default function Modal({ open, onClose, title, children, footer }) {
      useEffect(() => {
        const handler = (e) => e.key === 'Escape' && onClose?.()
        if (open) window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
      }, [open, onClose])

      if (!open) return null
      return (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40" onClick={onClose}>
          <div className="card w-full max-w-2xl p-6 bg-white" onClick={(e) => e.stopPropagation()}>
            {title && <div className="text-lg font-semibold pb-3 border-b">{title}</div>}
            <div className="py-4">{children}</div>
            {footer && <div className="pt-3 border-t flex justify-end gap-2">{footer}</div>}
          </div>
        </div>
      )
    }