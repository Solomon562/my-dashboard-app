import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabase'

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '', referral_code: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const inputClass =
    'w-full pl-4 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm placeholder-gray-400'

  const submitDetails = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.password_confirmation) {
      setError('Passwords do not match')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            name: form.name,
            referral_code: form.referral_code || null,
          },
        },
      })
      if (signUpError) throw signUpError

      localStorage.setItem('lastEmail', form.email)
      setShowSuccess(true)
    } catch (err) {
      setError(err.message || 'Registration failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-gray-100 p-4 flex items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-green-100">
            <i className="fas fa-envelope-circle-check text-green-500 text-2xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Check Your Email</h1>
          <p className="text-gray-600 mb-6">
            We sent a confirmation link to <b>{form.email}</b>.
            Click the link to verify your account before signing in.
          </p>
          <Link
            to="/login"
            className="w-full inline-block px-4 py-3 text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 rounded-xl"
          >
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-gray-100 p-4 sm:p-6 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-xl animate-fadeIn">
        <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-yellow-100">
              <i className="fas fa-user-shield text-yellow-500 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-600">Join us today</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={submitDetails} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input name="name" type="text" value={form.name} onChange={handleChange}
                     required className={inputClass} placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange}
                     required className={inputClass} placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input name="password" type="password" value={form.password} onChange={handleChange}
                     required className={inputClass} placeholder="Enter Password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <input name="password_confirmation" type="password" value={form.password_confirmation}
                     onChange={handleChange} required className={inputClass} placeholder="Confirm Password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Referral Code (Optional)</label>
              <input name="referral_code" type="text" value={form.referral_code}
                     onChange={handleChange} className={inputClass}
                     placeholder="Enter referral code (Optional)" />
            </div>
            <button type="submit" disabled={loading}
                    className="w-full px-4 py-3 mt-6 text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 rounded-xl disabled:opacity-50">
              {loading ? 'Creating Account…' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-yellow-600 hover:text-yellow-700 hover:underline ml-1">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}