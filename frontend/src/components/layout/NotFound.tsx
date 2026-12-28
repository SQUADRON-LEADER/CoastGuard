import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24">
      <h1 className="text-3xl font-bold text-ocean-800">We could not find that page</h1>
      <p className="mt-3 text-ocean-700">The address may be mistyped, or the page has moved. In an emergency, call 112.</p>
      <ul className="mt-8 space-y-2">
        {[['/', 'Home'], ['/map', 'Interactive map'], ['/emergency-contacts', 'Emergency helplines']].map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="inline-flex min-h-[44px] items-center font-medium text-ocean-700 underline">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
