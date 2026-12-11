import { useState } from 'react';
import { LOGO } from '../config';

export default function ImageLogo({ className, alt = '' }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img src={LOGO} alt={alt} className={className} onError={() => setOk(false)} />;
}