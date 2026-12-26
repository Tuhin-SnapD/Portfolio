import emailjs from '@emailjs/browser'
import { SITE_URL } from '@/lib/site'

// Contact form delivery via EmailJS. Only the public key ships to the browser,
// exactly as EmailJS intends; delivery runs through the email service connected
// in the EmailJS dashboard. Values can be overridden with env vars at build time.
export const CONTACT_TO_EMAIL = 'tuhinchakrabarty14@gmail.com'

export const EMAILJS_CONFIG = {
  PUBLIC_KEY: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'JDUGSQcbmEEb6nl2H',
  SERVICE_ID: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_uc5mc88',
  TEMPLATE_ID: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_lbd9lbe',
}

export const sendContactMessage = async (formData: {
  name: string
  email: string
  subject: string
  message: string
}): Promise<{ success: boolean; error?: unknown }> => {
  try {
    await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      {
        to_name: 'Tuhin',
        name: formData.name,
        email: formData.email,
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,
        subject: formData.subject,
        message: formData.message,
        time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        site_url: SITE_URL,
        to_email: CONTACT_TO_EMAIL,
      },
      EMAILJS_CONFIG.PUBLIC_KEY,
    )
    return { success: true }
  } catch (error) {
    console.error('Contact form error:', error)
    return { success: false, error }
  }
}
