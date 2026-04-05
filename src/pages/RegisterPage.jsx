import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Phone, UserPlus, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const STEPS = ['Details', 'Verify', 'Done'];

export default function RegisterPage() {
  const { register, user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [otp, setOtp]   = useState(['', '', '', '', '', '']);
  const [show, setShow]         = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);
  const [serverError, setServerError] = useState('');

  if (user) { navigate('/'); return null; }

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!/^\d{10}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit mobile number';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleStep1 = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(1); }, 800);
  };

  const handleOtp = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) document.getElementById(`otp-${idx + 1}`)?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      document.getElementById(`otp-${idx - 1}`)?.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    // OTP is simulated — any 6-digit code works
    if (otp.join('').length < 6) { setServerError('Enter the 6-digit OTP'); return; }
    setServerError('');
    setLoading(true);
    setTimeout(() => {
      const result = register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      setLoading(false);
      if (result.success) setStep(2);
      else setServerError(result.error);
    }, 800);
  };

  const InputField = ({ icon: Icon, name, label, type = 'text', placeholder, extra }) => (
    <div>
      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{label}</label>
      <div className="relative">
        <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type={type}
          placeholder={placeholder}
          value={form[name]}
          onChange={e => set(name, e.target.value)}
          className={`input-field pl-10 ${extra || ''} ${errors[name] ? 'border-red-300 focus:ring-red-400' : ''}`}
        />
        {name === 'password' && (
          <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
        {name === 'confirm' && (
          <button type="button" onClick={() => setShowConfirm(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="card p-8">
          {/* Logo */}
          <div className="text-center mb-6">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="text-3xl">🥒</span>
              <div>
                <span className="text-2xl font-black text-gray-900">Pickle</span>
                <span className="text-2xl font-black text-primary">Paradise</span>
              </div>
            </Link>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {STEPS.map((s, i) => (
              <div key={s} className="flex-1 flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                  i < step ? 'bg-accent text-white' :
                  i === step ? 'bg-primary text-white' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-xs font-medium ${i === step ? 'text-gray-900' : 'text-gray-400'}`}>{s}</span>
                {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-accent' : 'bg-gray-100'}`} />}
              </div>
            ))}
          </div>

          {/* Step 0: Details */}
          {step === 0 && (
            <form onSubmit={handleStep1} className="space-y-4">
              <h2 className="text-xl font-black text-gray-900 mb-1">Create your account</h2>
              <p className="text-sm text-gray-500 mb-4">Join 50,000+ pickle lovers across India</p>

              <InputField icon={User}  name="name"     label="Full Name"       placeholder="Arjun Kapoor" />
              <InputField icon={Mail}  name="email"    label="Email Address"   placeholder="your@email.com" />
              <InputField icon={Phone} name="phone"    label="Mobile Number"   placeholder="9876543210" />
              <InputField icon={Lock}  name="password" label="Password"        placeholder="Min. 8 characters" type={show ? 'text' : 'password'} />
              <InputField icon={Lock}  name="confirm"  label="Confirm Password" placeholder="Repeat password" type={showConfirm ? 'text' : 'password'} />

              {serverError && <p className="text-xs text-red-500 bg-red-50 p-3 rounded-xl">{serverError}</p>}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-70"
              >
                {loading
                  ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <><UserPlus size={18} /> Continue</>
                }
              </button>
            </form>
          )}

          {/* Step 1: OTP */}
          {step === 1 && (
            <form onSubmit={handleVerify} className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-1">Verify your mobile</h2>
                <p className="text-sm text-gray-500">
                  We've sent a 6-digit OTP to <strong>+91 {form.phone}</strong>
                </p>
                <p className="text-xs text-amber-700 bg-amber-50 px-3 py-2 rounded-lg mt-2">
                  Demo: Enter any 6 digits (e.g., 123456)
                </p>
              </div>

              <div className="flex gap-2 justify-center">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleOtp(i, e.target.value)}
                    onKeyDown={e => handleOtpKeyDown(i, e)}
                    className="w-11 h-12 text-center text-lg font-bold border-2 border-gray-200 rounded-xl outline-none focus:border-primary transition-colors"
                  />
                ))}
              </div>

              {serverError && <p className="text-xs text-red-500 text-center">{serverError}</p>}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading
                  ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : 'Verify & Create Account'
                }
              </button>

              <p className="text-center text-xs text-gray-400">
                Didn't receive OTP?{' '}
                <button type="button" onClick={() => setStep(0)} className="text-primary font-semibold">
                  Go back & retry
                </button>
              </p>
            </form>
          )}

          {/* Step 2: Success */}
          {step === 2 && (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-600" />
              </div>
              <h2 className="text-xl font-black text-gray-900 mb-2">Welcome to Pickle Paradise!</h2>
              <p className="text-gray-500 text-sm mb-6">
                Your account has been created. Enjoy ₹50 off your first order with code{' '}
                <strong className="text-primary">WELCOME50</strong>
              </p>
              <button onClick={() => navigate('/products')} className="btn-primary w-full py-3.5">
                Start Shopping 🛒
              </button>
            </div>
          )}

          {step === 0 && (
            <p className="text-center text-sm text-gray-500 mt-5">
              Already have an account?{' '}
              <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
