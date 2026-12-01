import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabase'

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

export default function SetupPasskeys() {
  const [step, setStep] = useState(1) // 1 = browser passkey, 2 = manual passcode
  const [passcode, setPasscode] = useState('')
  const [confirmPasscode, setConfirmPasscode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [browserDone, setBrowserDone] = useState(false)
  const navigate = useNavigate()

  // Make sure user is signed in
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data?.user) navigate('/login')
    })
  }, [navigate])

  // Step 1: register browser passkey
  const registerBrowserPasskey = async () => {
    setError('')
    setLoading(true)
    try {
      const { error } = await supabase.auth.registerPasskey()
      if (error) throw error
      setBrowserDone(true)
      setStep(2)
    } catch (err) {
      setError(err.message || 'Browser passkey failed')
    } finally {
      setLoading(false)
    }
  }

  // Skip browser passkey (some devices may not support it)
  const skipBrowserPasskey = () => {
    setBrowserDone(false)
    setStep(2)
  }

  // Step 2: save manual 6-digit passcode
  const saveManualPasscode = async (e) => {
    e.preventDefault()
    setError('')
    if (!/^\d{6}$/.test(passcode)) {
      setError('Passcode must be exactly 6 digits')
      return
    }
    if (passcode !== confirmPasscode) {
      setError('Passcodes do not match')
      return
    }

    setLoading(true)
    try {
      const { data: userData } = await supabase.auth.getUser()
      if (!userData?.user) throw new Error('Not signed in')

      const hash = await sha256(passcode)

      const { error: insertError } = await supabase
        .from('user_passcodes')
        .upsert({ user_id: userData.user.id, passcode_hash: hash })

      if (insertError) throw insertError

      localStorage.setItem(`qfx_passcode_set_${userData.user.id}`, '1')
      alert('Both passkeys configured successfully.')
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Failed to save passcode')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm placeholder-gray-400'

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-gray-100 p-4 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-yellow-100">
            <i className="fas fa-shield-halved text-yellow-500 text-2xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {step === 1 ? 'Set Up Browser Passkey' : 'Set Manual Passcode'}
          </h1>
          <p className="text-gray-600 text-sm">
            {step === 1 && 'Use your fingerprint, face, or device PIN'}
            {step === 2 && 'Choose a 6-digit code as backup verification'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
            {error}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <button
              onClick={registerBrowserPasskey}
              disabled={loading}
              className="w-full px-4 py-3 text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 rounded-xl disabled:opacity-50"
            >
              {loading ? 'Registering…' : 'Register Browser Passkey'}
            </button>
            <button
              onClick={skipBrowserPasskey}
              className="w-full text-sm text-gray-500 hover:text-gray-700"
            >
              Skip — use manual passcode only
            </button>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={saveManualPasscode} className="space-y-4">
            {browserDone && (
              <div className="p-2 bg-green-50 border border-green-200 text-green-700 rounded-lg text-xs">
                ✅ Browser passkey registered
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Manual Passcode (6 digits)
              </label>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value.replace(/\D/g, ''))}
                required
                className={inputClass}
                placeholder="••••••"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Passcode
              </label>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={confirmPasscode}
                onChange={(e) => setConfirmPasscode(e.target.value.replace(/\D/g, ''))}
                required
                className={inputClass}
                placeholder="••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 rounded-xl disabled:opacity-50"
            >
              {loading ? 'Saving…' : 'Save & Continue'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}