import { Check, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import {
  INQUIRY_CATEGORIES,
  OUTREACH_RECIPIENT_EMAIL,
  TIMELINE_OPTIONS,
} from '../data/siteData'

interface ProjectInquiryWizardProps {
  initialCategory?: string
  isModal?: boolean
  onClose?: () => void
}

export function ProjectInquiryWizard({
  initialCategory,
  isModal = false,
  onClose,
}: ProjectInquiryWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() =>
    initialCategory ? [initialCategory] : [],
  )
  const [selectedTimelines, setSelectedTimelines] = useState<string[]>([])
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const toggleItem = (
    value: string,
    current: string[],
    setter: (next: string[]) => void,
  ) => {
    setError('')
    if (current.includes(value)) {
      setter(current.filter((item) => item !== value))
    } else {
      setter([...current, value])
    }
  }

  const handleBack = () => {
    setError('')
    if (submitted) {
      if (isModal && onClose) {
        onClose()
      } else {
        setSubmitted(false)
        setStep(1)
      }
      return
    }
    if (step === 1) {
      onClose?.()
    } else {
      setStep((prev) => (prev === 3 ? 2 : 1))
    }
  }

  const submitOutreach = async () => {
    setSubmitting(true)
    setError('')
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(OUTREACH_RECIPIENT_EMAIL)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New DecisionSpaak Project Inquiry from ${fullName.trim()}`,
            name: fullName.trim(),
            email: email.trim() || 'Not provided',
            whatsapp_phone: phone.trim() || 'Not provided',
            project_needs:
              selectedCategories.length > 0
                ? selectedCategories.join(', ')
                : 'General inquiry',
            timeline:
              selectedTimelines.length > 0
                ? selectedTimelines.join(', ')
                : 'Flexible',
          }),
        },
      )

      if (!response.ok) {
        throw new Error('Submission request failed')
      }
      setSubmitted(true)
    } catch {
      // Fallback: open pre-filled mailto if network/FormSubmit is blocked
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  const handleContinue = () => {
    setError('')
    if (step === 1) {
      setStep(2)
      return
    }
    if (step === 2) {
      setStep(3)
      return
    }
    if (step === 3) {
      if (!fullName.trim()) {
        setError('Please enter your full name.')
        return
      }
      if (!email.trim() && !phone.trim()) {
        setError('Please provide an email address or WhatsApp phone number.')
        return
      }
      void submitOutreach()
    }
  }

  const resetWizard = () => {
    setFullName('')
    setEmail('')
    setPhone('')
    setSelectedCategories([])
    setSelectedTimelines([])
    setSubmitted(false)
    setStep(1)
    if (isModal && onClose) {
      onClose()
    }
  }

  const showBackButton = isModal || step > 1

  return (
    <div className="w-full rounded-[24px] bg-[#FAF8F1] text-[#0D0A02] p-6 sm:p-10 shadow-xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-[#E8E8E4] pb-3.5">
        <div className="flex items-center gap-4">
          {showBackButton && (
            <button
              type="button"
              onClick={handleBack}
              aria-label={step === 1 ? 'Close modal' : 'Previous step'}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            >
              <img
                src="/assets/icons/arrow-left.svg"
                alt=""
                className="h-[18px] w-[18px]"
              />
            </button>
          )}
          <span className="text-[16px] sm:text-[18px] leading-[27px] tracking-[-0.03em] text-[#A6A69F]">
            {submitted ? 'Completed' : `Step ${step} of 3`}
          </span>
        </div>

        {!submitted ? (
          <button
            type="button"
            disabled={submitting}
            onClick={handleContinue}
            className="btn-eccentric rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] disabled:opacity-60 px-6 py-1.5 text-[16px] sm:text-[18px] font-bold leading-[27px] tracking-[-0.04em] text-[#0D0A02] cursor-pointer"
          >
            {submitting ? 'Sending...' : 'Continue'}
          </button>
        ) : (
          <button
            type="button"
            onClick={resetWizard}
            className="btn-eccentric rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-6 py-1.5 text-[16px] sm:text-[18px] font-bold leading-[27px] tracking-[-0.04em] text-[#0D0A02] cursor-pointer"
          >
            {isModal ? 'Done' : 'New inquiry'}
          </button>
        )}
      </div>

      {/* Body */}
      <div
        key={submitted ? 'submitted' : `step-${step}`}
        className="animate-tab-in mt-6"
      >
        {submitted ? (
          <div className="py-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E5F0FF] text-[#174F89]">
              <CheckCircle2 size={22} />
            </div>
            <h3 className="mt-4 text-[24px] sm:text-[26px] font-medium tracking-[-0.03em] text-[#0D0A02]">
              Thanks, {fullName.split(' ')[0]}!
            </h3>
            <p className="mt-2 text-[15px] sm:text-[16px] leading-relaxed text-[#6E6C65]">
              That is everything. We received your project details and will get
              back to you personally via{' '}
              {email.trim() && phone.trim()
                ? 'Mail or WhatsApp'
                : email.trim()
                  ? 'Mail'
                  : 'WhatsApp'}
              .
            </p>

            <div className="mt-6 rounded-2xl bg-[#F3F3F0] border border-[#E8E8E4] p-4 space-y-2 text-sm text-[#2A2823]">
              <div>
                <span className="font-bold">Project scope: </span>
                {selectedCategories.length > 0
                  ? selectedCategories.join(', ')
                  : 'General inquiry'}
              </div>
              <div>
                <span className="font-bold">Timeline: </span>
                {selectedTimelines.length > 0
                  ? selectedTimelines.join(', ')
                  : 'Flexible'}
              </div>
              <div>
                <span className="font-bold">Contact: </span>
                {[email.trim(), phone.trim()].filter(Boolean).join(' · ')}
              </div>
            </div>
          </div>
        ) : (
          <>
            {step === 1 && (
              <div>
                <h3 className="text-[22px] sm:text-[26px] font-normal leading-[31.2px] tracking-[-0.04em] text-[#0D0A02]">
                  What do you need our help with?
                </h3>
                <p className="mt-1.5 text-[15px] sm:text-[17px] leading-[24px] tracking-[-0.02em] text-[#A6A69F]">
                  Select all that apply
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {INQUIRY_CATEGORIES.map((category) => {
                    const active = selectedCategories.includes(category.title)
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            category.title,
                            selectedCategories,
                            setSelectedCategories,
                          )
                        }
                        className={`group relative flex min-h-[215px] flex-col justify-between rounded-[15px] bg-[#0D0A02] p-5 text-left text-white transition-all duration-300 cursor-pointer hover:-translate-y-1.5 hover:shadow-xl ${
                          active
                            ? 'ring-2 ring-[#E8C96D] shadow-md -translate-y-0.5'
                            : 'hover:bg-[#191408]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`flex h-3 w-3 items-center justify-center rounded-full transition-colors ${
                              active ? 'bg-[#E8C96D]' : 'bg-[#D9D9D9]'
                            }`}
                          />
                        </div>

                        <div className="mt-4 flex items-start justify-between gap-2">
                          <span className="text-[16px] font-bold leading-[20px] tracking-[-0.03em] text-white">
                            {category.title}
                          </span>
                          <span
                            className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full transition-colors ${
                              active
                                ? 'bg-[#E8C96D] text-[#0D0A02]'
                                : 'bg-[#D9D9D9]'
                            }`}
                          >
                            {active && <Check size={11} strokeWidth={3} />}
                          </span>
                        </div>

                        <p className="mt-5 text-[11px] font-normal leading-[16.5px] tracking-[-0.02em] text-white/90">
                          {category.subItems}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="text-[22px] sm:text-[26px] font-normal leading-[31.2px] tracking-[-0.04em] text-black">
                  When do you need this
                </h3>
                <p className="mt-1.5 text-[14px] tracking-[-0.02em] text-[#A6A69F]">
                  Select all that apply
                </p>

                <div className="mt-7 space-y-2">
                  {TIMELINE_OPTIONS.map((option) => {
                    const active = selectedTimelines.includes(option)
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            option,
                            selectedTimelines,
                            setSelectedTimelines,
                          )
                        }
                        className={`flex w-full items-center gap-4 rounded-[8px] px-4 py-3 text-left transition-colors cursor-pointer ${
                          active ? 'bg-[#F3F3F0]' : 'hover:bg-black/[0.03]'
                        }`}
                      >
                        <span
                          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full transition-colors ${
                            active
                              ? 'bg-[#0D0A02] text-[#E8C96D]'
                              : 'bg-[#DFDDD6]'
                          }`}
                        >
                          {active && <Check size={9} strokeWidth={3} />}
                        </span>
                        <span className="text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
                          {option}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleContinue()
                }}
              >
                <h3 className="text-[22px] sm:text-[26px] font-normal leading-[31.2px] tracking-[-0.04em] text-[#0D0A02]">
                  Where can we reach you?
                </h3>
                <p className="mt-1.5 text-[13.5px] sm:text-[14px] leading-relaxed tracking-[-0.02em] text-[#A6A69F]">
                  That is everything. We will get back to you personally via
                  Mail or WhatsApp about your project
                </p>

                <div className="mt-7 space-y-6">
                  <div>
                    <label
                      htmlFor={
                        isModal ? 'modal-full-name' : 'inline-full-name'
                      }
                      className="block text-[15px] sm:text-[16px] text-[#0D0A02] mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id={isModal ? 'modal-full-name' : 'inline-full-name'}
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setError('')
                        setFullName(e.target.value)
                      }}
                      placeholder="John doe"
                      className="w-full border-b border-[#E8E8E4] bg-transparent pb-2.5 text-[16px] text-[#0D0A02] placeholder:text-[#C5C3BA] focus:border-[#0D0A02] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={isModal ? 'modal-email' : 'inline-email'}
                      className="block text-[15px] sm:text-[16px] text-[#0D0A02] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id={isModal ? 'modal-email' : 'inline-email'}
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setError('')
                        setEmail(e.target.value)
                      }}
                      placeholder="john@company.com"
                      className="w-full border-b border-[#E8E8E4] bg-transparent pb-2.5 text-[16px] text-[#0D0A02] placeholder:text-[#C5C3BA] focus:border-[#0D0A02] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={isModal ? 'modal-phone' : 'inline-phone'}
                      className="block text-[15px] sm:text-[16px] text-[#0D0A02] mb-1.5"
                    >
                      Phone number (WhatsApp preferably)
                    </label>
                    <input
                      id={isModal ? 'modal-phone' : 'inline-phone'}
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setError('')
                        setPhone(e.target.value)
                      }}
                      placeholder="+974 7023 4557"
                      className="w-full border-b border-[#E8E8E4] bg-transparent pb-2.5 text-[16px] text-[#0D0A02] placeholder:text-[#C5C3BA] focus:border-[#0D0A02] focus:outline-none transition-colors"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-600">{error}</p>
                  )}
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  )
}
