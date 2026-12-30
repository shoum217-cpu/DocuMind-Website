import { useTheme } from '../context/ThemeContext';
import './BrandLogo.css';

export function BrandLogo({ size = 'navbar' }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <span className={`brand-logo brand-logo--${size}`}>
      <span className="brand-logo__mark-wrap" aria-hidden="true">
        <img
          src="/logo-mark-light.png"
          alt=""
          width={337}
          height={183}
          className={`brand-logo__mark${isDark ? ' is-hidden' : ''}`}
        />
        <img
          src="/logo-mark-dark.png"
          alt=""
          width={337}
          height={183}
          className={`brand-logo__mark brand-logo__mark--overlay${isDark ? '' : ' is-hidden'}`}
        />
      </span>
      <span className="brand-logo__wordmark">DocuMind</span>
    </span>
  );
}
