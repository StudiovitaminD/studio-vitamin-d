export const contactDetails = {
  company: 'Vitamin-D Creative Studio Pvt. Ltd.',
  address: ['4th Floor, Sharda Tower, Wing B,', 'Survey 15 Erandwane, Pune - 411004'],
  mapUrl: 'https://maps.google.com/maps?q=studio%20vitamin%20d%20erandwane&z=15&output=embed',
  projectEmail: 'info@vitamin-d.in',
  careerEmail: 'careers@vitamin-d.in',
  careersForm: 'https://docs.google.com/forms/d/e/1FAIpQLSenyXYR4WogLkCqg7ahlzqT1AGzrZW_LIdo-SzxiPgURx0Ieg/viewform',
}

export const contactFields = [
  { name: 'message', label: 'how can we help you? ...', multiline: true, required: true, maxLength: 2000 },
  { name: 'name', label: 'your name', autoComplete: 'name', required: true, maxLength: 100 },
  { name: 'email', label: 'your email', type: 'email', autoComplete: 'email', required: true, maxLength: 254 },
  { name: 'company', label: 'Company', hidden: true, autoComplete: 'organization', maxLength: 120 },
  { name: 'phone', label: 'Phone number', hidden: true, type: 'tel', autoComplete: 'tel', maxLength: 40 },
]

// Keep credentials on the server; VITE_ variables are public client configuration.
export async function submitContactEnquiry(endpoint, values, fetcher = fetch) {
  if (!endpoint) throw new Error('Contact endpoint is not configured')
  const response = await fetcher(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error('Submission failed')
  const result = await response.json()
  if (result?.ok !== true) throw new Error('Submission was not confirmed')
}
