import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabase'

export default function Login() {
  const [login, setLogin] = useState(localStorage.getItem('lastEmail') || '')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submitCredentials = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const email = login.trim()
      const pass = password.trim()

      console.log('[login] attempting:', email)

      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      })

      if (signInError) {
        console.error('[login] signInError:', signInError)
        throw signInError
      }

      console.log('[login] success, user id:', signInData.user.id)
      localStorage.setItem('lastEmail', email)
      navigate('/dashboard')
    } catch (err) {
      console.error('[login] caught:', err)
      setError(err.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  const signInWithPasskey = async () => {
    setError('')
    setLoading(true)
    try {
      const { error: pkError } = await supabase.auth.signInWithPasskey()
      if (pkError) throw pkError
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Passkey sign-in failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-gray-100 p-4 sm:p-6 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-md animate-fadeIn">
        <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-yellow-100">
              <i className="fas fa-shield-halved text-yellow-500 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back</h1>
            <p className="text-gray-600">Please enter your details</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={submitCredentials} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required autoFocus
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm placeholder-gray-400"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm placeholder-gray-400"
                placeholder="Your Password"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 rounded text-yellow-500 focus:ring-yellow-500" />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-yellow-600 hover:text-yellow-700 hover:underline">Forgot password?</a>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 rounded-xl transition-all disabled:opacity-50"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>

            <button
              type="button"
              onClick={signInWithPasskey}
              disabled={loading}
              className="w-full px-4 py-3 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <i className="fas fa-fingerprint"></i>
              Sign in with Passkey
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-yellow-600 hover:text-yellow-700 hover:underline ml-1">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}