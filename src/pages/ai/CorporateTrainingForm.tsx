import { Check, Loader2, Users } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Reveal } from '../../components/Motion'

const TRAINING_OPTIONS = [
  'Corporate AI Training',
  'Business Analytics & Intelligence',
  'Innovation & Design Thinking',
  'AI Ethics',
  'Innovation Strategy',
  'Custom Training Programme',
  'Not sure / Need recommendation',
]

const PARTICIPANT_RANGES = [
  '1–10',
  '11–25',
  '26–50',
  '51–100',
  '101–250',
  '250+',
  'Not sure yet',
]

const TRAINING_FORMATS = ['On-site', 'Virtual', 'Hybrid', 'Not sure yet']

const START_TIMELINES = [
  'As soon as possible',
  'Within 1 month',
  '1–3 months',
  '3–6 months',
  'More than 6 months',
  'Not sure yet',
]

interface FormState {
  firstName: string
  lastName: string
  workEmail: string
  phoneNumber: string
  organization: string
  jobTitle: string
  country: string
  participants: string
  trainingAreas: string[]
  trainingFormat: string
  startTimeline: string
  goals: string
  additionalInfo: string
}

const INITIAL_FORM: FormState = {
  firstName: '',
  lastName: '',
  workEmail: '',
  phoneNumber: '',
  organization: '',
  jobTitle: '',
  country: '',
  participants: '',
  trainingAreas: [],
  trainingFormat: '',
  startTimeline: '',
  goals: '',
  additionalInfo: '',
}

export function CorporateTrainingForm({ isDark = false }: { isDark?: boolean }) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm focus:border-[#E8C96D] focus:outline-none focus:ring-2 focus:ring-[#E8C96D]/25 transition-colors ${
    isDark
      ? 'border-[#2C2618] bg-[#0D0A02] text-[#FEFCF6] placeholder:text-[#A6A69F]'
      : 'border-[#E8E8E4] bg-[#FAFAF8] text-[#0D0A02] placeholder:text-[#A6A69F]'
  }`

  const labelClass = `block text-sm font-medium ${isDark ? 'text-[#FEFCF6]' : 'text-[#0D0A02]'}`
  const starClass = isDark ? 'text-[#E8C96D]' : 'text-[#B5922A]'

  const toggleTrainingArea = (area: string) => {
    setForm((prev) => {
      const exists = prev.trainingAreas.includes(area)
      const next = exists
        ? prev.trainingAreas.filter((a) => a !== area)
        : [...prev.trainingAreas, area]
      return { ...prev, trainingAreas: next }
    })
    setErrors((prev) => ({ ...prev, trainingAreas: undefined }))
  }

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.firstName.trim()) nextErrors.firstName = 'First name is required'
    if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid work email address'
    }
    if (!form.phoneNumber.trim()) nextErrors.phoneNumber = 'Phone number is required'
    if (!form.organization.trim()) nextErrors.organization = 'Organisation / Company name is required'
    if (!form.jobTitle.trim()) nextErrors.jobTitle = 'Job title is required'
    if (!form.country.trim()) nextErrors.country = 'Country is required'
    if (!form.participants) {
      nextErrors.participants = 'Please select the approximate number of participants'
    }
    if (form.trainingAreas.length === 0) {
      nextErrors.trainingAreas = 'Please select at least one training area'
    }
    if (form.goals.trim().length < 10) {
      nextErrors.goals = 'Please tell us more about what your team should achieve'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    setSubmitError(false)
    setSubmitSuccess(false)

    try {
      const formData = new FormData()
      Object.entries(form).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          formData.append(key, value.join(', '))
        } else {
          formData.append(key, value)
        }
      })

      const response = await fetch('https://formsubmit.co/ajax/training@decisionspaak.com', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setSubmitSuccess(true)
        setForm(INITIAL_FORM)
      } else {
        setSubmitError(true)
      }
    } catch {
      setSubmitError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="apply"
      className={`px-6 sm:px-10 lg:px-20 py-24 md:py-32 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#14110A]' : 'bg-[#FAF8F1]'
      }`}
    >
      <div className="mx-auto max-w-[1000px] relative">
        <Reveal className="max-w-2xl mx-auto mb-12 text-center">
          <span
            className={`inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${
              isDark ? 'text-[#E8C96D]' : 'text-[#B5922A]'
            }`}
          >
            <Users className="h-4 w-4" /> Corporate Training
          </span>
          <h2
            className={`mt-4 text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] ${
              isDark ? 'text-[#FEFCF6]' : 'text-[#0D0A02]'
            }`}
          >
            Speak With <span className="text-[#E8C96D]">Our Team</span>
          </h2>
          <p className={`mt-4 text-base leading-relaxed ${isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'}`}>
            Tell us about your organisation and what you would like your team to achieve. Complete the form
            below and a member of our team will contact you to discuss your training needs.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div
            className={`rounded-3xl border p-6 sm:p-10 transition-colors duration-300 ${
              isDark
                ? 'border-[#2C2618] bg-[#1A160D] shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
                : 'border-[#E8E8E4] bg-[#FEFDFB] shadow-[0_12px_40px_rgba(13,10,2,0.04)]'
            }`}
          >
            {submitSuccess ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#E8C96D]/20 text-[#E8C96D] mb-4">
                  <Check className="h-8 w-8" />
                </div>
                <h3
                  className={`text-2xl font-bold tracking-[-0.03em] mb-2 ${
                    isDark ? 'text-[#FEFCF6]' : 'text-[#0D0A02]'
                  }`}
                >
                  Thank you for reaching out
                </h3>
                <p className={isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'}>
                  A member of our team will contact you shortly to discuss your training needs.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitSuccess(false)}
                  className={`mt-6 rounded-full border px-6 py-2.5 text-sm font-semibold hover:border-[#E8C96D] transition-colors cursor-pointer ${
                    isDark
                      ? 'border-[#2C2618] bg-[#0D0A02] text-[#FEFCF6]'
                      : 'border-[#E8E8E4] bg-[#FAFAF8] text-[#0D0A02]'
                  }`}
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7" noValidate>
                {submitError && (
                  <div className="p-4 rounded-xl border border-red-300 bg-red-50 text-red-800 text-sm">
                    Something went wrong. Please try again or email us directly at{' '}
                    <a href="mailto:training@decisionspaak.com" className="underline font-medium">
                      training@decisionspaak.com
                    </a>
                    .
                  </div>
                )}

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="ai-firstName" className={labelClass}>
                      First Name <span className={starClass}>*</span>
                    </label>
                    <input
                      id="ai-firstName"
                      type="text"
                      placeholder="Your first name"
                      value={form.firstName}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, firstName: e.target.value }))
                        setErrors((p) => ({ ...p, firstName: undefined }))
                      }}
                      className={inputClass}
                    />
                    {errors.firstName && <p className="text-xs text-red-500">{errors.firstName}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="ai-lastName" className={labelClass}>
                      Last Name <span className={starClass}>*</span>
                    </label>
                    <input
                      id="ai-lastName"
                      type="text"
                      placeholder="Your last name"
                      value={form.lastName}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, lastName: e.target.value }))
                        setErrors((p) => ({ ...p, lastName: undefined }))
                      }}
                      className={inputClass}
                    />
                    {errors.lastName && <p className="text-xs text-red-500">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="ai-workEmail" className={labelClass}>
                      Work Email Address <span className={starClass}>*</span>
                    </label>
                    <input
                      id="ai-workEmail"
                      type="email"
                      placeholder="you@company.com"
                      value={form.workEmail}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, workEmail: e.target.value }))
                        setErrors((p) => ({ ...p, workEmail: undefined }))
                      }}
                      className={inputClass}
                    />
                    {errors.workEmail && <p className="text-xs text-red-500">{errors.workEmail}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="ai-phoneNumber" className={labelClass}>
                      Phone Number <span className={starClass}>*</span>
                    </label>
                    <input
                      id="ai-phoneNumber"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phoneNumber}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, phoneNumber: e.target.value }))
                        setErrors((p) => ({ ...p, phoneNumber: undefined }))
                      }}
                      className={inputClass}
                    />
                    {errors.phoneNumber && <p className="text-xs text-red-500">{errors.phoneNumber}</p>}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="ai-organization" className={labelClass}>
                      Organisation / Company Name <span className={starClass}>*</span>
                    </label>
                    <input
                      id="ai-organization"
                      type="text"
                      placeholder="Acme Inc."
                      value={form.organization}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, organization: e.target.value }))
                        setErrors((p) => ({ ...p, organization: undefined }))
                      }}
                      className={inputClass}
                    />
                    {errors.organization && <p className="text-xs text-red-500">{errors.organization}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="ai-jobTitle" className={labelClass}>
                      Job Title / Role <span className={starClass}>*</span>
                    </label>
                    <input
                      id="ai-jobTitle"
                      type="text"
                      placeholder="Head of Learning"
                      value={form.jobTitle}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, jobTitle: e.target.value }))
                        setErrors((p) => ({ ...p, jobTitle: undefined }))
                      }}
                      className={inputClass}
                    />
                    {errors.jobTitle && <p className="text-xs text-red-500">{errors.jobTitle}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="ai-country" className={labelClass}>
                    Country <span className={starClass}>*</span>
                  </label>
                  <input
                    id="ai-country"
                    type="text"
                    placeholder="Country"
                    value={form.country}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, country: e.target.value }))
                      setErrors((p) => ({ ...p, country: undefined }))
                    }}
                    className={inputClass}
                  />
                  {errors.country && <p className="text-xs text-red-500">{errors.country}</p>}
                </div>

                <div className="space-y-3">
                  <span className={labelClass}>
                    Approximate Number of Participants <span className={starClass}>*</span>
                  </span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {PARTICIPANT_RANGES.map((range) => {
                      const active = form.participants === range
                      return (
                        <label
                          key={range}
                          className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                            active
                              ? isDark
                                ? 'border-[#E8C96D] bg-[#241E12] font-semibold text-[#FEFCF6]'
                                : 'border-[#E8C96D] bg-[#FAF8F1] font-semibold text-[#0D0A02]'
                              : isDark
                                ? 'border-[#2C2618] bg-[#0D0A02] text-[#A6A69F] hover:border-[#E8C96D]/60'
                                : 'border-[#E8E8E4] bg-[#FAFAF8] text-[#5C5952] hover:border-[#E8C96D]/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name="participants"
                            value={range}
                            checked={active}
                            onChange={() => {
                              setForm((p) => ({ ...p, participants: range }))
                              setErrors((p) => ({ ...p, participants: undefined }))
                            }}
                            className="accent-[#E8C96D]"
                          />
                          <span>{range}</span>
                        </label>
                      )
                    })}
                  </div>
                  {errors.participants && <p className="text-xs text-red-500">{errors.participants}</p>}
                </div>

                <div className="space-y-3">
                  <span className={labelClass}>
                    Training Area(s) of Interest <span className={starClass}>*</span>
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {TRAINING_OPTIONS.map((option) => {
                      const checked = form.trainingAreas.includes(option)
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                            checked
                              ? isDark
                                ? 'border-[#E8C96D] bg-[#241E12] font-medium text-[#FEFCF6]'
                                : 'border-[#E8C96D] bg-[#FAF8F1] font-medium text-[#0D0A02]'
                              : isDark
                                ? 'border-[#2C2618] bg-[#0D0A02] text-[#A6A69F] hover:border-[#E8C96D]/60'
                                : 'border-[#E8E8E4] bg-[#FAFAF8] text-[#5C5952] hover:border-[#E8C96D]/60'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTrainingArea(option)}
                            className="accent-[#E8C96D] h-4 w-4 rounded"
                          />
                          <span>{option}</span>
                        </label>
                      )
                    })}
                  </div>
                  {errors.trainingAreas && <p className="text-xs text-red-500">{errors.trainingAreas}</p>}
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="ai-format" className={labelClass}>
                      Preferred Training Format
                    </label>
                    <select
                      id="ai-format"
                      value={form.trainingFormat}
                      onChange={(e) => setForm((p) => ({ ...p, trainingFormat: e.target.value }))}
                      className={inputClass}
                    >
                      <option value="">Select a format</option>
                      {TRAINING_FORMATS.map((format) => (
                        <option key={format} value={format}>
                          {format}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="ai-timeline" className={labelClass}>
                      When Would You Like the Training to Begin?
                    </label>
                    <select
                      id="ai-timeline"
                      value={form.startTimeline}
                      onChange={(e) => setForm((p) => ({ ...p, startTimeline: e.target.value }))}
                      className={inputClass}
                    >
                      <option value="">Select a timeline</option>
                      {START_TIMELINES.map((timeline) => (
                        <option key={timeline} value={timeline}>
                          {timeline}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="ai-goals" className={labelClass}>
                    What Would You Like Your Team to Achieve? <span className={starClass}>*</span>
                  </label>
                  <textarea
                    id="ai-goals"
                    rows={4}
                    placeholder="Briefly describe the skills, challenge or outcome you want the training to address."
                    value={form.goals}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, goals: e.target.value }))
                      setErrors((p) => ({ ...p, goals: undefined }))
                    }}
                    className={inputClass}
                  />
                  {errors.goals && <p className="text-xs text-red-500">{errors.goals}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="ai-additional" className={labelClass}>
                    Anything Else We Should Know?
                  </label>
                  <textarea
                    id="ai-additional"
                    rows={3}
                    placeholder="Optional additional context"
                    value={form.additionalInfo}
                    onChange={(e) => setForm((p) => ({ ...p, additionalInfo: e.target.value }))}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-eccentric inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full bg-[#E8C96D] hover:bg-[#DFBA51] px-8 py-3.5 text-sm font-bold text-[#0D0A02] cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
