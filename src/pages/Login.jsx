import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Phone, Eye, EyeOff, ShieldCheck, BadgePercent, Truck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function Field({ icon: Icon, label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-navy">{label}</span>
      <span className="relative block">
        <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        {children}
      </span>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}

export default function Login() {
  const { user, signIn, signUp } = useAuth()
  const nav = useNavigate()
  const [mode, setMode] = useState('signin')
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/" replace />

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const switchMode = (m) => { setMode(m); setErrors({}); setServerError('') }

  const validate = () => {
    const e = {}
    if (mode === 'signup' && form.name.trim().length < 2) e.name = 'Enter your full name'
    if (!emailOk(form.email)) e.email = 'Enter a valid email address'
    if (mode === 'signup' && !/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit mobile number'
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (mode === 'signup' && form.confirm !== form.password) e.confirm = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev) => {
    ev.preventDefault()
    setServerError('')
    if (!validate()) return
    setBusy(true)
    try {
      if (mode === 'signup') await signUp(form)
      else await signIn(form)
      nav('/')
    } catch (err) {
      setServerError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const input = 'input pl-10'
  const tab = (m) => `flex-1 rounded-lg py-2.5 text-sm font-bold transition ${mode === m ? 'bg-navy text-white shadow' : 'text-navy hover:bg-navy-50'}`

  return (
    <div className="mx-auto grid max-w-[1100px] gap-8 px-4 py-10 lg:grid-cols-[1fr_460px] lg:py-16">
      <div className="hidden flex-col justify-center lg:flex">
        <h1 className="font-display text-4xl font-extrabold leading-tight text-navy">Wholesale electricals, delivered to North Karnataka.</h1>
        <p className="mt-3 text-slate-600">Create a free customer account to order at wholesale prices, track deliveries and request bulk quotes.</p>
        <ul className="mt-6 space-y-4">
          {[[BadgePercent, 'Wholesale pricing on bulk orders'], [ShieldCheck, '100% genuine products with GST invoice'], [Truck, 'Direct dispatch from verified wholesalers']].map(([Icon, t]) => (
            <li key={t} className="flex items-center gap-3 text-navy"><span className="grid h-10 w-10 place-items-center rounded-full bg-navy-100"><Icon size={20} /></span>{t}</li>
          ))}
        </ul>
      </div>

      <div className="card p-6 sm:p-8">
        <div className="flex rounded-xl bg-navy-50 p-1">
          <button type="button" onClick={() => switchMode('signin')} className={tab('signin')}>Sign in</button>
          <button type="button" onClick={() => switchMode('signup')} className={tab('signup')}>Sign up</button>
        </div>

        <h2 className="mt-6 font-display text-2xl font-extrabold text-navy">{mode === 'signin' ? 'Welcome back' : 'Create your customer account'}</h2>
        <p className="mt-1 text-sm text-slate-500">{mode === 'signin' ? 'Sign in with your email and password.' : 'It takes less than a minute.'}</p>

        <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
          {mode === 'signup' && (
            <Field icon={User} label="Full name" error={errors.name}>
              <input className={input} value={form.name} onChange={set('name')} placeholder="e.g. Rajesh Kulkarni" autoComplete="name" />
            </Field>
          )}
          <Field icon={Mail} label="Email" error={errors.email}>
            <input type="email" className={input} value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
          </Field>
          {mode === 'signup' && (
            <Field icon={Phone} label="Mobile number" error={errors.phone}>
              <input className={input} value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))} placeholder="10-digit mobile" inputMode="numeric" autoComplete="tel" />
            </Field>
          )}
          <Field icon={Lock} label="Password" error={errors.password}>
            <input type={show ? 'text' : 'password'} className={`${input} pr-11`} value={form.password} onChange={set('password')} placeholder="At least 8 characters" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </Field>
          {mode === 'signup' && (
            <Field icon={Lock} label="Confirm password" error={errors.confirm}>
              <input type={show ? 'text' : 'password'} className={input} value={form.confirm} onChange={set('confirm')} placeholder="Re-enter password" autoComplete="new-password" />
            </Field>
          )}

          {mode === 'signin' && (
            <div className="text-right"><Link to="/forgot-password" className="text-sm font-semibold text-brand hover:underline">Forgot password?</Link></div>
          )}

          {serverError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{serverError}</p>}

          <button disabled={busy} className="btn-primary w-full py-3 disabled:opacity-60">{busy ? 'Please wait...' : mode === 'signin' ? 'Sign in' : 'Create account'}</button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          {mode === 'signin' ? "New to ElectroPlus? " : 'Already have an account? '}
          <button type="button" onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')} className="font-bold text-navy hover:text-brand">
            {mode === 'signin' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
        <p className="mt-4 text-center text-xs text-slate-400">Demo login: accounts are stored in this browser only until the backend is ready.</p>
      </div>
    </div>
  )
}
