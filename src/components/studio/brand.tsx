import { Link } from '@tanstack/react-router';
import { studioConfig } from '@/lib/studio-config';

export function BrandMark() {
  return <svg viewBox="0 0 80 82" className="brand-mark" fill="none" aria-hidden="true">
    <path className="brand-layer layer-bottom" d="M7 57 35 41q5-3 10 0l28 16q5 3 0 6L45 79q-5 3-10 0L7 63q-5-3 0-6Z" fill="#66649F"/>
    <path className="brand-layer layer-middle" d="M7 39 35 23q5-3 10 0l28 16q5 3 0 6L45 61q-5 3-10 0L7 45q-5-3 0-6Z" fill="#9290CE"/>
    <path className="brand-layer layer-top" d="M7 21 35 5q5-3 10 0l28 16q5 3 0 6L45 43q-5 3-10 0L7 27q-5-3 0-6Z" fill="#C1BEFF" stroke="#D5D2FF" strokeWidth="1.5"/>
  </svg>;
}

export function Brand() {
  return <Link to="/" className="brand" aria-label={`${studioConfig.name}, início`}>
    <BrandMark/>
    <span className="brand-wordmark"><span className="brand-name">Forma<span className="brand-dot">.</span></span><span className="brand-tagline">Sites para o seu negócio</span></span>
  </Link>;
}
