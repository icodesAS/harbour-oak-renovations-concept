'use client'

import Link from 'next/link'
import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { contactPage } from '@/lib/data'
import { submitEnquiry, type EnquiryPayload } from '@/lib/submit'
import { cn } from '@/lib/utils'

type FieldName =
  | 'fullName'
  | 'email'
  | 'phone'
  | 'suburb'
  | 'projectType'
  | 'message'
  | 'consent'

type FieldErrors = Partial<Record<FieldName, string>>

const initialValues: EnquiryPayload = {
  fullName: '',
  email: '',
  phone: '',
  suburb: '',
  projectType: '',
  budget: '',
  timeframe: '',
  message: '',
  consent: false,
  website: '',
}

const fieldOrder: FieldName[] = [
  'fullName',
  'email',
  'phone',
  'suburb',
  'projectType',
  'message',
  'consent',
]

function validateField(name: FieldName, values: EnquiryPayload): string | undefined {
  switch (name) {
    case 'fullName': {
      if (values.fullName.trim().length < 2) {
        return 'Enter your full name (at least 2 characters).'
      }
      return undefined
    }
    case 'email': {
      const email = values.email.trim()
      if (!email) return 'Enter your email address.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return 'Enter a valid email address, such as name@example.com.'
      }
      return undefined
    }
    case 'phone': {
      const raw = values.phone.trim()
      if (!raw) return 'Enter a phone number.'
      if (!/^[0-9+\s()-]+$/.test(raw)) {
        return 'Use digits, spaces, brackets or a plus sign for your phone number.'
      }
      const digits = raw.replace(/\D/g, '')
      if (digits.length < 8) {
        return 'Enter a phone number with at least 8 digits.'
      }
      return undefined
    }
    case 'suburb': {
      if (!values.suburb.trim()) {
        return 'Enter your Sunshine Coast suburb.'
      }
      return undefined
    }
    case 'projectType': {
      if (!values.projectType) {
        return 'Select a project type.'
      }
      return undefined
    }
    case 'message': {
      const len = values.message.trim().length
      if (len < 20) {
        return 'Write at least 20 characters about your project.'
      }
      if (len > 1000) {
        return 'Shorten your message to 1,000 characters or fewer.'
      }
      return undefined
    }
    case 'consent': {
      if (!values.consent) {
        return 'Tick the box to agree that we can contact you about this enquiry.'
      }
      return undefined
    }
  }
}

function validateAll(values: EnquiryPayload): FieldErrors {
  const errors: FieldErrors = {}
  for (const field of fieldOrder) {
    const err = validateField(field, values)
    if (err) errors[field] = err
  }
  return errors
}

const inputBase =
  'min-h-12 w-full rounded-input border bg-surface-light px-4 py-3 font-display text-base text-text-on-light placeholder:text-muted-on-light transition-colors duration-200 ease-soft'

export function ContactForm() {
  const baseId = useId()
  const [values, setValues] = useState<EnquiryPayload>(initialValues)
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<EnquiryPayload | null>(null)

  const successHeadingRef = useRef<HTMLHeadingElement>(null)
  const fieldRefs = useRef<
    Partial<Record<FieldName, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>>
  >({})

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus()
    }
  }, [submitted])

  const setField = <K extends keyof EnquiryPayload>(name: K, value: EnquiryPayload[K]) => {
    const next = { ...values, [name]: value }
    setValues(next)
    if ((fieldOrder as string[]).includes(name) && touched[name as FieldName]) {
      const err = validateField(name as FieldName, next)
      setErrors((prev) => {
        const copy = { ...prev }
        if (err) copy[name as FieldName] = err
        else delete copy[name as FieldName]
        return copy
      })
    }
  }

  const handleBlur = (name: FieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }))
    const err = validateField(name, values)
    setErrors((prev) => {
      const copy = { ...prev }
      if (err) copy[name] = err
      else delete copy[name]
      return copy
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return

    // Honeypot: pretend success and send nothing.
    if (values.website.trim().length > 0) {
      setSubmitting(true)
      await submitEnquiry(values)
      setSubmitting(false)
      setSubmitted(values)
      return
    }

    const nextErrors = validateAll(values)
    const allTouched: Partial<Record<FieldName, boolean>> = {}
    for (const f of fieldOrder) allTouched[f] = true
    setTouched(allTouched)
    setErrors(nextErrors)
    setSubmitAttempted(true)

    const firstInvalid = fieldOrder.find((f) => Boolean(nextErrors[f]))
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus()
      return
    }

    setSubmitting(true)
    await submitEnquiry(values)
    setSubmitting(false)
    setSubmitted(values)
  }

  const resetForm = () => {
    setValues(initialValues)
    setTouched({})
    setErrors({})
    setSubmitAttempted(false)
    setSubmitted(null)
  }

  if (submitted) {
    const firstName = submitted.fullName.trim().split(/\s+/)[0] || 'there'
    const summaryRows = [
      { label: 'Name', value: submitted.fullName.trim() },
      { label: 'Email', value: submitted.email.trim() },
      { label: 'Phone', value: submitted.phone.trim() },
      { label: 'Suburb', value: submitted.suburb.trim() },
      { label: 'Project type', value: submitted.projectType },
      ...(submitted.budget ? [{ label: 'Budget', value: submitted.budget }] : []),
      ...(submitted.timeframe ? [{ label: 'Timeframe', value: submitted.timeframe }] : []),
      { label: 'Project notes', value: submitted.message.trim() },
    ]

    return (
      <div
        aria-live="polite"
        className="work-fade flex flex-col gap-8 rounded-photo border border-line-light bg-surface-light p-6 md:p-10"
      >
        <div className="flex flex-col gap-4">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-bg-dark">
            <Check aria-hidden="true" className="size-5" />
          </span>
          <h2
            ref={successHeadingRef}
            tabIndex={-1}
            className="type-h2 text-balance outline-none"
          >
            Thanks, {firstName}. We have your enquiry.
          </h2>
          <p className="type-body text-pretty text-muted-on-light">
            Dan or Priya will call you on {submitted.phone.trim()} within one business day to book a free site visit.
          </p>
        </div>

        <dl className="border-t border-line-light">
          {summaryRows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-1 border-b border-line-light py-4 sm:grid-cols-[140px_1fr] sm:gap-4"
            >
              <dt className="font-display text-sm text-muted-on-light">{row.label}</dt>
              <dd className="font-display text-base font-medium text-pretty">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-6">
          <Button type="button" onClick={resetForm}>
            {contactPage.resetLabel}
          </Button>
          <Button href="/work" variant="secondary" className="text-accent-on-light">
            {contactPage.workLinkLabel}
          </Button>
        </div>
      </div>
    )
  }

  const errorList = fieldOrder
    .map((f) => ({ field: f, message: errors[f] }))
    .filter((item): item is { field: FieldName; message: string } => Boolean(item.message))

  const messageCount = values.message.trim().length

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      {submitAttempted && errorList.length > 0 ? (
        <div
          role="alert"
          className="rounded-input border border-error bg-surface-light p-5 text-text-on-light"
        >
          <p className="font-display text-base font-semibold text-error">
            Please fix {errorList.length === 1 ? 'this field' : `these ${errorList.length} fields`} before sending:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 font-display text-sm text-text-on-light">
            {errorList.map((item) => (
              <li key={item.field}>{item.message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Hidden honeypot trap for automated spam */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${baseId}-website`}>Website</label>
        <input
          id={`${baseId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setField('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-fullName`} className="font-display text-base font-semibold">
            Full name
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.fullName = el
            }}
            id={`${baseId}-fullName`}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${baseId}-fullName-err` : undefined}
            value={values.fullName}
            onChange={(e) => setField('fullName', e.target.value)}
            onBlur={() => handleBlur('fullName')}
            className={cn(inputBase, errors.fullName ? 'border-error' : 'border-line-light')}
          />
          {errors.fullName ? (
            <p id={`${baseId}-fullName-err`} className="font-display text-sm text-error">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-email`} className="font-display text-base font-semibold">
            Email
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.email = el
            }}
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            className={cn(inputBase, errors.email ? 'border-error' : 'border-line-light')}
          />
          {errors.email ? (
            <p id={`${baseId}-email-err`} className="font-display text-sm text-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-phone`} className="font-display text-base font-semibold">
            Phone
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.phone = el
            }}
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${baseId}-phone-err` : undefined}
            value={values.phone}
            onChange={(e) => setField('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            className={cn(inputBase, errors.phone ? 'border-error' : 'border-line-light')}
          />
          {errors.phone ? (
            <p id={`${baseId}-phone-err`} className="font-display text-sm text-error">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-suburb`} className="font-display text-base font-semibold">
            Suburb
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.suburb = el
            }}
            id={`${baseId}-suburb`}
            name="suburb"
            type="text"
            autoComplete="address-level2"
            required
            placeholder="e.g. Buderim"
            aria-invalid={Boolean(errors.suburb)}
            aria-describedby={errors.suburb ? `${baseId}-suburb-err` : undefined}
            value={values.suburb}
            onChange={(e) => setField('suburb', e.target.value)}
            onBlur={() => handleBlur('suburb')}
            className={cn(inputBase, errors.suburb ? 'border-error' : 'border-line-light')}
          />
          {errors.suburb ? (
            <p id={`${baseId}-suburb-err`} className="font-display text-sm text-error">
              {errors.suburb}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-projectType`} className="font-display text-base font-semibold">
            Project type
          </label>
          <div className="relative">
            <select
              ref={(el) => {
                fieldRefs.current.projectType = el
              }}
              id={`${baseId}-projectType`}
              name="projectType"
              required
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={errors.projectType ? `${baseId}-projectType-err` : undefined}
              value={values.projectType}
              onChange={(e) => setField('projectType', e.target.value)}
              onBlur={() => handleBlur('projectType')}
              className={cn(
                inputBase,
                'appearance-none pr-10',
                errors.projectType ? 'border-error' : 'border-line-light',
              )}
            >
              <option value="">Select type</option>
              {contactPage.projectTypeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-on-light"
            />
          </div>
          {errors.projectType ? (
            <p id={`${baseId}-projectType-err`} className="font-display text-sm text-error">
              {errors.projectType}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-budget`} className="font-display text-base font-semibold">
            Budget <span className="font-normal text-muted-on-light">(optional)</span>
          </label>
          <div className="relative">
            <select
              id={`${baseId}-budget`}
              name="budget"
              value={values.budget}
              onChange={(e) => setField('budget', e.target.value)}
              className={cn(inputBase, 'appearance-none border-line-light pr-10')}
            >
              <option value="">Select budget</option>
              {contactPage.budgetOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-on-light"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-timeframe`} className="font-display text-base font-semibold">
            Timeframe <span className="font-normal text-muted-on-light">(optional)</span>
          </label>
          <div className="relative">
            <select
              id={`${baseId}-timeframe`}
              name="timeframe"
              value={values.timeframe}
              onChange={(e) => setField('timeframe', e.target.value)}
              className={cn(inputBase, 'appearance-none border-line-light pr-10')}
            >
              <option value="">Select timeframe</option>
              {contactPage.timeframeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-on-light"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <label htmlFor={`${baseId}-message`} className="font-display text-base font-semibold">
            Tell us about your project
          </label>
          <span
            aria-live="polite"
            className={cn(
              'font-display text-sm tabular-nums',
              messageCount > 1000 ? 'text-error' : 'text-muted-on-light',
            )}
          >
            {messageCount} / 1,000 characters
          </span>
        </div>
        <textarea
          ref={(el) => {
            fieldRefs.current.message = el
          }}
          id={`${baseId}-message`}
          name="message"
          rows={5}
          required
          placeholder="Rooms you want to change, rough size, and when you hope to start."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${baseId}-message-err` : undefined}
          value={values.message}
          onChange={(e) => setField('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          className={cn(inputBase, 'min-h-36 resize-y', errors.message ? 'border-error' : 'border-line-light')}
        />
        {errors.message ? (
          <p id={`${baseId}-message-err`} className="font-display text-sm text-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex min-h-12 items-center gap-3">
          <input
            ref={(el) => {
              fieldRefs.current.consent = el
            }}
            id={`${baseId}-consent`}
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${baseId}-consent-err` : undefined}
            checked={values.consent}
            onChange={(e) => setField('consent', e.target.checked)}
            onBlur={() => handleBlur('consent')}
            className="size-5 shrink-0 accent-accent"
          />
          <label htmlFor={`${baseId}-consent`} className="font-display text-base leading-snug">
            {contactPage.consentLabel}.{' '}
            <Link
              href="/privacy"
              className="font-semibold text-accent-on-light underline underline-offset-[4px]"
            >
              {contactPage.consentPrivacyLinkText}
            </Link>
            .
          </label>
        </div>
        {errors.consent ? (
          <p id={`${baseId}-consent-err`} className="font-display text-sm text-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <Button type="submit" disabled={submitting} aria-busy={submitting}>
          {submitting ? contactPage.submittingLabel : contactPage.submitLabel}
        </Button>
      </div>
    </form>
  )
}
