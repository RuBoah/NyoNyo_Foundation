import { useState } from 'react'
import { PAYSTACK_CONFIG } from '../config'
import { DONATION_IMPACT_TIERS, DONATION_PROGRAM_OPTIONS } from '../data'

const DEFAULT_AMOUNT = 50

function resolveImpactTier(amount) {
  return (
    DONATION_IMPACT_TIERS.find((tier) => amount >= tier.min && amount <= tier.max) ??
    DONATION_IMPACT_TIERS[DONATION_IMPACT_TIERS.length - 1]
  )
}

function buildReference() {
  return `${PAYSTACK_CONFIG.referencePrefix}_${Date.now()}`
}

export function useDonation() {
  const [selectedPreset, setSelectedPreset] = useState(DEFAULT_AMOUNT)
  const [customAmount,   setCustomAmountRaw] = useState('')
  const [frequency,      setFrequency]       = useState('one-time')
  const [donorInfo,      setDonorInfo]       = useState({
    name: '',
    email: '',
    program: DONATION_PROGRAM_OPTIONS[0],
  })

  const activeAmount = customAmount ? parseFloat(customAmount) || 0 : selectedPreset
  const impactTier   = resolveImpactTier(activeAmount)
  const canPay       = Boolean(donorInfo.email) && activeAmount >= 1

  const selectPreset = (amount) => {
    setSelectedPreset(amount)
    setCustomAmountRaw('')
  }

  const setCustomAmount = (value) => {
    setCustomAmountRaw(value)
    setSelectedPreset(null)
  }

  const updateDonorInfo = (field, value) => {
    setDonorInfo((prev) => ({ ...prev, [field]: value }))
  }

  const paystackConfig = {
    reference: buildReference(),
    email:     donorInfo.email || 'donor@nnl.org',
    amount:    Math.round(activeAmount * 100),
    publicKey: PAYSTACK_CONFIG.publicKey,
    currency:  PAYSTACK_CONFIG.currency,
    metadata: {
      custom_fields: [
        { display_name: 'Donor Name', variable_name: 'donor_name', value: donorInfo.name    },
        { display_name: 'Program',    variable_name: 'program',    value: donorInfo.program },
        { display_name: 'Frequency',  variable_name: 'frequency',  value: frequency         },
      ],
    },
  }

  return {
    selectedPreset,
    customAmount,
    frequency,
    donorInfo,
    activeAmount,
    impactTier,
    canPay,
    paystackConfig,
    selectPreset,
    setCustomAmount,
    setFrequency,
    updateDonorInfo,
  }
}