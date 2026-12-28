import { isRole } from '../../lib/roles';
import LanguageField from './LanguageField';
import { useTranslation } from 'react-i18next';
import RolePicker from './RolePicker';
import AuthLayout from './AuthLayout';
import { validateAuth } from '../../lib/authValidation';
import AuthField from './AuthField';
import React, { useState } from 'react';
import { useSearchParams, useLocation, Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  AlertCircle,
} from 'lucide-react';
import { UserRole, Language } from '../../types';

const AuthPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { login, register, isAuthenticated } = useAuth();
  const { i18n } = useTranslation();
  const location = useLocation();

  const isRegister = searchParams.get('mode') === 'register';
  const roleParam = searchParams.get('role');
  const defaultRole: UserRole = isRole(roleParam) ? roleParam : 'community_user';

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    role: defaultRole,
    preferredLanguage: (i18n.language?.split('-')[0] || 'en') as Language,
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

  // Also covers the moment sign-in succeeds
  if (isAuthenticated) {
    const from = (location.state as { from?: string } | null)?.from;
    return <Navigate to={from ?? '/dashboard'} replace />;
  }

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
                <RolePicker value={formData.role} onChange={role => setFormData({ ...formData, role })} />

                <LanguageField value={formData.preferredLanguage} onChange={code => setFormData({ ...formData, preferredLanguage: code as Language })} />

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
              <Link to={isRegister ? '/auth' : '/auth?mode=register'} state={location.state} className="inline-block py-2 font-semibold text-ocean-700 underline">
                {isRegister ? 'Sign in' : 'Create one'}
              </Link>
            </p>
          </form>
    </AuthLayout>
  );
};

export default AuthPage;
