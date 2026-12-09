export type EnquiryPayload = {
  fullName: string
  email: string
  phone: string
  suburb: string
  projectType: string
  budget: string
  timeframe: string
  message: string
  consent: boolean
  /** Hidden honeypot field; must stay empty for genuine enquiries. */
  website: string
}

/**
 * Simulated enquiry submission for the static demo site.
 *
 * To connect a real form service later (such as Formspree, Basin, or Getform),
 * replace the simulated delay below with a POST request:
 *
 *   const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *     body: JSON.stringify(payload),
 *   })
 *   if (!res.ok) throw new Error('Submission failed')
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<{ ok: true }> {
  if (payload.website.trim().length > 0) {
    // Honeypot triggered: pretend success without sending anything.
    return { ok: true }
  }

  await new Promise((resolve) => setTimeout(resolve, 900))
  return { ok: true }
}
