import { useEffect, useRef, useState } from 'react';

// Mémorise ce qui a déjà été animé, tant que la page n'est pas actualisée
const dejaAnimes = new Set();

export default function Apparition({
  id,
  delai = 0,
  as: Balise = 'div',
  className = '',
  children,
  ...reste
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => (id && dejaAnimes.has(id)) || typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (visible || !ref.current) return undefined;

    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          if (id) dejaAnimes.add(id);
          setVisible(true);
          observateur.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' }
    );
    observateur.observe(ref.current);
    return () => observateur.disconnect();
  }, [visible, id]);

  return (
    <Balise
      ref={ref}
      className={`apparition${visible ? ' visible' : ''}${className ? ' ' + className : ''}`}
      style={{ '--delai': `${delai}ms` }}
      {...reste}
    >
      {children}
    </Balise>
  );
}