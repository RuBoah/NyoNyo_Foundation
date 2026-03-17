import { useState } from 'react'
import { FORMSPREE_CONFIG } from '../config'

const EMPTY_FORM = {
  name: '',
  email: '',
  interest: '',
  subject: '',
  message: '',
}

export function useContactForm() {
  const [form,   setForm]   = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle')

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!FORMSPREE_CONFIG.formId) {
      console.error('Formspree form ID not set. Check src/config/index.js')
      setStatus('error')
      return
    }

    setStatus('submitting')

    try {
      const response = await fetch(
        FORMSPREE_CONFIG.endpoint(FORMSPREE_CONFIG.formId),
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        }
      )

      if (response.ok) {
        setStatus('success')
        setForm(EMPTY_FORM)
      } else {
        setStatus('error')
      }
    } catch (err) {
      console.error('Form submission failed:', err)
      setStatus('error')
    }
  }

  const reset = () => {
    setStatus('idle')
    setForm(EMPTY_FORM)
  }

  return { form, status, onChange, onSubmit, reset }
}