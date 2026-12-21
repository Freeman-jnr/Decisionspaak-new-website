import { useEffect } from 'react'
import { ProjectInquiryWizard } from './ProjectInquiryWizard'

interface GetInTouchModalProps {
  initialTopic?: string
  onClose: () => void
}

export function GetInTouchModal({
  initialTopic,
  onClose,
}: GetInTouchModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Get in touch inquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="animate-modal-enter w-full max-w-[628px] my-auto">
        <ProjectInquiryWizard
          initialCategory={initialTopic}
          isModal
          onClose={onClose}
        />
      </div>
    </div>
  )
}
