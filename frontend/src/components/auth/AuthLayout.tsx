import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, ShieldCheck, MapPin, Phone } from 'lucide-react';
import BackgroundVideo from '../common/BackgroundVideo';

const POINTS = [
  { icon: Camera, text: 'Send a photo or video with your location' },
  { icon: ShieldCheck, text: 'Validators and verifiers check each report' },
  { icon: MapPin, text: 'See hazards and relief camps near you' },
];

const Brand: React.FC<{ className?: string }> = ({ className }) => (
  <Link to="/" className={`inline-flex min-h-11 items-center gap-3 text-lg font-bold ${className ?? ''}`}>
    <img src="/logo.png" alt="" className="h-10 w-10 rounded-full" />
    CoastGuard
  </Link>
);

const AuthLayout: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({ title, subtitle, children }) => (
  <div className="flex min-h-screen bg-white">
    <aside className="relative hidden w-[42%] flex-col justify-between overflow-hidden bg-ocean-900 p-12 text-white lg:flex">
      <BackgroundVideo opacity={0.3} />
      <Brand className="relative z-10 text-white" />
      <div className="relative z-10">
        <h2 className="mb-8 max-w-sm text-4xl font-semibold leading-tight tracking-tight">Tell the coast what you see.</h2>
        <ul className="space-y-4">
          {POINTS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-ocean-50">
              <Icon className="h-5 w-5 text-ocean-200" aria-hidden="true" />{text}
            </li>
          ))}
        </ul>
      </div>
      <p className="relative z-10 flex items-center gap-3 border-t border-white/20 pt-6">
        <Phone className="h-5 w-5 text-coral-300" aria-hidden="true" />
        <span>In danger now? Call <a href="tel:112" className="font-bold underline">112</a> or the Coast Guard on <a href="tel:1554" className="font-bold underline">1554</a>.</span>
      </p>
    </aside>

    <div className="relative z-10 flex flex-1 items-start justify-center bg-white px-5 py-10 sm:items-center">
      <div className="w-full max-w-md">
        <Brand className="mb-8 text-ocean-800 lg:hidden" />
        <h1 className="text-3xl font-bold tracking-tight text-ocean-900">{title}</h1>
        <p className="mb-8 mt-2 text-sand-700">{subtitle}</p>
        {children}
        <p className="mt-8 text-sm text-sand-700 lg:hidden">In danger now? Call <a href="tel:112" className="font-bold underline">112</a> or <a href="tel:1554" className="font-bold underline">1554</a>.</p>
      </div>
    </div>
  </div>
);

export default AuthLayout;
