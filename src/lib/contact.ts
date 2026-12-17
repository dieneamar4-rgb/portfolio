export type ContactPayload = { name: string; email: string; message: string }

// Lire chaque variable via `import.meta.env.VITE_X` : utiliser l’objet entier copierait toutes les variables VITE_* (dont celles de Vercel) dans le bundle public.
const provider = import.meta.env.VITE_CONTACT_PROVIDER ?? (import.meta.env.VITE_FORMSPREE_ID ? 'formspree' : 'emailjs')

export const isContactConfigured =
  provider === 'formspree'
    ? Boolean(import.meta.env.VITE_FORMSPREE_ID)
    : Boolean(import.meta.env.VITE_EMAILJS_SERVICE_ID && import.meta.env.VITE_EMAILJS_TEMPLATE_ID && import.meta.env.VITE_EMAILJS_PUBLIC_KEY)

/** Envoie le message via EmailJS ou Formspree selon les variables d'environnement. */
export async function sendContactMessage(data: ContactPayload): Promise<void> {
  if (!isContactConfigured) throw new Error('not-configured')

  if (provider === 'formspree') {
    const res = await fetch(`https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error(`Formspree: ${res.status}`)
    return
  }

  // Chargé à la demande pour ne pas alourdir le bundle initial.
  const { default: emailjs } = await import('@emailjs/browser')
  await emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID!,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
    { from_name: data.name, from_email: data.email, reply_to: data.email, message: data.message },
    { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY! },
  )
}
