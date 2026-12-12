import { useState } from 'react';

export default function Photo({ src, alt = '', classe, classeRepli, repli }) {
  const [ok, setOk] = useState(true);

  if (!ok) {
    return <div className={classeRepli} aria-hidden="true">{repli}</div>;
  }
  return <img src={src} alt={alt} className={classe} onError={() => setOk(false)} />;
}