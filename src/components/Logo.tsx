import { FC } from 'react';

import logo from '../assets/svg/logo.svg';

type LogoProps = {
  className?: string;
  isLink?: boolean;
  spanClassName?: string;
};

const Logo: FC<LogoProps> = ({
  className = '',
  spanClassName = '',
  isLink = false,
}) => {
  return isLink ? (
    <a
      href="/"
      className={`font-bold font-merriweather flex gap-3 text-main ${className}`}
    >
      <img src={logo} alt="logo" className="w-8" />
      Carrera
    </a>
  ) : (
    <p
      className={`font-bold font-merriweather flex gap-3 text-main ${className}`}
    >
      <img src={logo} alt="logo" className="w-8" />
      Carrera
    </p>
  );
};

export default Logo;
