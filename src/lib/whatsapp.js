import { track } from '@vercel/analytics'
import { site } from '../data/site'

const defaultMessages = {
  general: 'Hi Franklin, I saw your portfolio and I’d like to talk about a web project.',
  'business-website': 'Hi Franklin, I’d like a quote for a business website (from ₦250,000 / $950).',
  booking: 'Hi Franklin, I need a booking enquiry site (from ₦200,000) or live booking engine (from ₦450,000).',
  'whatsapp-store': 'Hi Franklin, I’d like a WhatsApp catalogue storefront (from ₦200,000 / $750).',
  'full-store': 'Hi Franklin, I’d like to build a full online store (from ₦600,000 / $1,800).',
  'web-app': 'Hi Franklin, I’m looking to design and build a web app, dashboard or MVP (from ₦1.2m / $2,500).',
  agency: 'Hi Franklin, we’re an agency looking for design-engineering overflow (from ₦300k/mo / $1,500 per build).',
  shortlet: 'Hi Franklin, I need a shortlet booking enquiry website (from ₦200,000) with WhatsApp date-check.',
  hotel: 'Hi Franklin, I need a hotel website (from ₦200,000 enquiry / from ₦450,000 live booking).',
  'event-centre': 'Hi Franklin, I need an event centre website (from ₦200,000) with hall specs and WhatsApp date-check.',
  lagos: 'Hi Franklin, I’m looking for web design in Lagos for my business (from ₦250,000).',
  hiring: 'Hi Franklin, I’d like to talk about a full-stack web / product design role.',
}

/** Build a prefilled WhatsApp URL for a given service key or custom message. */
export function whatsappUrl(service = 'general', customMessage) {
  const message = customMessage || defaultMessages[service] || defaultMessages.general
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
}

/** Track WhatsApp and key CTA clicks via Vercel Web Analytics. */
export function trackCta(event, props = {}) {
  try {
    track(event, props)
  } catch {
    // Analytics may be blocked by ad blockers; never interrupt navigation
  }
}

export function onWhatsAppClick(location, service = 'general') {
  return () => trackCta('whatsapp_click', { location, service })
}
