import AuthLayout from './AuthLayout';
import { validateAuth } from '../../lib/authValidation';
import AuthField from './AuthField';
import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Mail,
  Lock,
  User,
  Phone,
  Users,
  Shield,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { UserRole, Language } from '../../types';

const ROLE_OPTIONS = [
  {
    value: 'community_user',
    label: 'Community User',
    icon: Users,
    accentColor: '#3B9EFF',
    bgColor: 'rgba(59,158,255,0.1)',
    description: 'Report hazards, upload media, participate in discussions',
    privileges: ['Submit hazard reports', 'Upload photos/videos', 'Vote on community posts', 'Receive safety alerts'],
  },
  {
    value: 'community_validator',
    label: 'Community Validator',
    icon: CheckCircle,
    accentColor: '#059669',
    bgColor: 'rgba(5,150,105,0.1)',
    description: 'Validate community reports, earn points, collaborative verification',
    privileges: ['Validate community reports', 'Star rating system', 'Discussion forums', 'Community ranking'],
  },
  {
    value: 'verifier_protector',
    label: 'Verifier / Protector',
    icon: Shield,
    accentColor: '#FF5A5F',
    bgColor: 'rgba(255,90,95,0.1)',
    description: 'Verify reports, guide emergency responses, access analytics',
    privileges: ['Verify user reports', 'Emergency response tools', 'Advanced analytics', 'Priority notifications'],
  },
];

const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English', code: 'EN' },
  { value: 'hi', label: 'हिंदी', code: 'HI' },
  { value: 'ta', label: 'தமிழ்', code: 'TA' },
  { value: 'te', label: 'తెలుగు', code: 'TE' },
  { value: 'ml', label: 'മലയാളം', code: 'ML' },
  { value: 'kn', label: 'ಕನ್ನಡ', code: 'KN' },
  { value: 'gu', label: 'ગુજરાતી', code: 'GU' },
  { value: 'mr', label: 'मराठी', code: 'MR' },
  { value: 'bn', label: 'বাংলা', code: 'BN' },
];

const AuthPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { login, register } = useAuth();

  const isRegister = searchParams.get('mode') === 'register';
  const defaultRole = (searchParams.get('role') as UserRole) || 'community_user';

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    role: defaultRole,
    preferredLanguage: 'en' as Language,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const newErrors = validateAuth(formData, isRegister);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      await (isRegister ? register(formData) : login(formData.email.trim(), formData.password));
    } catch (error) {
      setErrors({ general: (error as Error).message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title={isRegister ? 'Create your account' : 'Sign in'}
      subtitle={isRegister ? 'Choose how you will help, then add your details.' : 'Use the email and password you registered with.'}
    >
          {/* General error */}
          {errors.general && (
            <div role="alert" className="mb-5 flex items-center gap-2 rounded-xl border border-coral-200 bg-coral-50 px-4 py-3 text-sm text-coral-800">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />{errors.general}
            </div>
          )}

          <form noValidate onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {isRegister && (
              <>
                {/* Role selection */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#0A2540', marginBottom: '10px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Choose Your Role
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {ROLE_OPTIONS.map(role => (
                      <label
                        key={role.value}
                        style={{
                          display: 'flex', alignItems: 'flex-start', gap: '14px',
                          padding: '14px 16px', borderRadius: '14px', cursor: 'pointer',
                          border: `2px solid ${formData.role === role.value ? role.accentColor : 'rgba(10,37,64,0.1)'}`,
                          background: formData.role === role.value ? role.bgColor : '#F8FAFD',
                          boxShadow: formData.role === role.value ? `0 0 0 3px ${role.accentColor}22` : 'none',
                          transition: 'all 0.2s',
                        }}
                      >
                        <input
                          type="radio"
                          name="role"
                          value={role.value}
                          checked={formData.role === role.value}
                          onChange={e => setFormData({ ...formData, role: e.target.value as UserRole })}
                          style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
                        />
                        <div style={{
                          width: 36, height: 36, borderRadius: '10px', flexShrink: 0,
                          background: role.accentColor,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: `0 4px 12px ${role.accentColor}44`,
                        }}>
                          <role.icon size={18} color="white" />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <p style={{ fontWeight: 600, color: '#061829', fontSize: '0.875rem', margin: 0 }}>{role.label}</p>
                            {formData.role === role.value && (
                              <div style={{ width: 18, height: 18, borderRadius: '50%', background: role.accentColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <CheckCircle size={12} color="white" />
                              </div>
                            )}
                          </div>
                          <p style={{ color: '#8D9AB0', fontSize: '0.75rem', margin: '0 0 8px' }}>{role.description}</p>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                            {role.privileges.map((p, idx) => (
                              <span key={idx} style={{
                                fontSize: '0.65rem', padding: '2px 8px', borderRadius: '99px',
                                background: `${role.accentColor}18`, color: role.accentColor, fontWeight: 500,
                              }}>{p}</span>
                            ))}
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Language */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#0A2540', marginBottom: '10px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Preferred Language
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                    {LANGUAGE_OPTIONS.map(lang => (
                      <label key={lang.value} style={{
                        display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer',
                        padding: '8px 10px', borderRadius: '10px',
                        border: `1.5px solid ${formData.preferredLanguage === lang.value ? '#3B9EFF' : 'rgba(10,37,64,0.1)'}`,
                        background: formData.preferredLanguage === lang.value ? 'rgba(59,158,255,0.06)' : '#F8FAFD',
                        transition: 'all 0.15s',
                        fontSize: '0.75rem', fontWeight: 500, color: '#061829',
                      }}>
                        <input type="radio" name="lang" value={lang.value}
                          checked={formData.preferredLanguage === lang.value}
                          onChange={e => setFormData({ ...formData, preferredLanguage: e.target.value as Language })}
                          style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
                        />
                        <span style={{ fontSize: '0.65rem', padding: '2px 6px', background: 'rgba(10,37,64,0.08)', borderRadius: '4px', fontWeight: 700 }}>{lang.code}</span>
                        <span>{lang.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <AuthField id="name" autoComplete="name" label="Full Name" value={formData.name}
                  onChange={v => setFormData({ ...formData, name: v })}
                  placeholder="Enter your full name" icon={User} error={errors.name}
                />

                {/* Phone */}
                <AuthField id="phone" autoComplete="tel" error={errors.phone} label="Phone (Optional)" type="tel" value={formData.phone}
                  onChange={v => setFormData({ ...formData, phone: v })}
                  placeholder="+91 98765 43210" icon={Phone}
                />
              </>
            )}

            {/* Email */}
            <AuthField id="email" autoComplete="email" label="Email Address" type="email" value={formData.email}
              onChange={v => setFormData({ ...formData, email: v })}
              placeholder="your@email.com" icon={Mail} error={errors.email}
            />

            {/* Password */}
            <AuthField id="password" autoComplete={isRegister ? 'new-password' : 'current-password'} label="Password" type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={v => setFormData({ ...formData, password: v })}
              placeholder={isRegister ? 'Create a strong password' : 'Enter your password'}
              icon={Lock} error={errors.password}
              trailing={
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-sand-700">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />

            {/* Confirm password */}
            {isRegister && (
              <AuthField id="confirmPassword" autoComplete="new-password" label="Confirm Password" type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={v => setFormData({ ...formData, confirmPassword: v })}
                placeholder="Repeat your password" icon={Lock} error={errors.confirmPassword}
              />
            )}

            <button type="submit" disabled={isLoading} className="min-h-12 w-full rounded-xl bg-ocean-800 font-semibold text-white hover:bg-ocean-900 disabled:opacity-60">
              {isLoading ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
            </button>

            <p className="text-center text-sm text-sand-700">
              {isRegister ? 'Already have an account? ' : "Don't have an account? "}
              <Link to={isRegister ? '/auth' : '/auth?mode=register'} className="inline-block py-2 font-semibold text-ocean-700 underline">
                {isRegister ? 'Sign in' : 'Create one'}
              </Link>
            </p>
          </form>
    </AuthLayout>
  );
};

export default AuthPage;
