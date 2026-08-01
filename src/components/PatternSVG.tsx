interface PatternSVGProps {
  pattern: string;
  color: string;
}

export default function PatternSVG({ pattern, color }: PatternSVGProps) {
  const opacity = 0.12;
  const c = color;

  switch (pattern) {
    case 'geometric':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="geo" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="80" height="80" fill="none"/>
              <polygon points="40,5 75,40 40,75 5,40" fill="none" stroke={c} strokeWidth="1" opacity={opacity}/>
              <line x1="40" y1="0" x2="40" y2="80" stroke={c} strokeWidth="0.5" opacity={opacity * 0.5}/>
              <line x1="0" y1="40" x2="80" y2="40" stroke={c} strokeWidth="0.5" opacity={opacity * 0.5}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#geo)"/>
        </svg>
      );
    case 'floral':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="floral" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="20" fill="none" stroke={c} strokeWidth="0.8" opacity={opacity}/>
              <circle cx="50" cy="30" r="8" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.7}/>
              <circle cx="50" cy="70" r="8" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.7}/>
              <circle cx="30" cy="50" r="8" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.7}/>
              <circle cx="70" cy="50" r="8" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.7}/>
              <path d="M35,35 Q50,20 65,35" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.5}/>
              <path d="M35,65 Q50,80 65,65" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.5}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#floral)"/>
        </svg>
      );
    case 'minimal':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="min" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill={c} opacity={opacity}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#min)"/>
        </svg>
      );
    case 'abstract':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="abs" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M0,60 Q30,20 60,60 Q90,100 120,60" fill="none" stroke={c} strokeWidth="0.8" opacity={opacity}/>
              <circle cx="60" cy="60" r="25" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.5}/>
              <line x1="20" y1="20" x2="100" y2="100" stroke={c} strokeWidth="0.3" opacity={opacity * 0.3}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#abs)"/>
        </svg>
      );
    case 'ornate':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="orn" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <rect x="10" y="10" width="80" height="80" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.5} rx="2"/>
              <rect x="20" y="20" width="60" height="60" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.4} rx="2"/>
              <path d="M10,10 L30,30 M90,10 L70,30 M10,90 L30,70 M90,90 L70,70" stroke={c} strokeWidth="0.5" opacity={opacity * 0.3}/>
              <circle cx="50" cy="50" r="15" fill="none" stroke={c} strokeWidth="0.8" opacity={opacity}/>
              <circle cx="50" cy="50" r="5" fill="none" stroke={c} strokeWidth="0.5" opacity={opacity * 0.6}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#orn)"/>
        </svg>
      );
    case 'dots':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="15" cy="15" r="2" fill={c} opacity={opacity}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#dots)"/>
        </svg>
      );
    case 'waves':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="wav" x="0" y="0" width="200" height="40" patternUnits="userSpaceOnUse">
              <path d="M0,20 Q50,0 100,20 Q150,40 200,20" fill="none" stroke={c} strokeWidth="1" opacity={opacity}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#wav)"/>
        </svg>
      );
    case 'stars':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="star" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <polygon points="40,15 45,32 62,32 48,42 53,58 40,48 27,58 32,42 18,32 35,32" fill="none" stroke={c} strokeWidth="0.8" opacity={opacity}/>
              <circle cx="15" cy="15" r="1" fill={c} opacity={opacity * 0.5}/>
              <circle cx="65" cy="65" r="1" fill={c} opacity={opacity * 0.5}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#star)"/>
        </svg>
      );
    case 'hearts':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="hrt" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M40,55 C40,55 20,40 20,28 C20,20 28,15 35,20 L40,25 L45,20 C52,15 60,20 60,28 C60,40 40,55 40,55Z" fill="none" stroke={c} strokeWidth="0.8" opacity={opacity}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#hrt)"/>
        </svg>
      );
    case 'rings':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="rng" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="50" r="18" fill="none" stroke={c} strokeWidth="1" opacity={opacity}/>
              <circle cx="60" cy="50" r="18" fill="none" stroke={c} strokeWidth="1" opacity={opacity}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#rng)"/>
        </svg>
      );
    case 'lines':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="lin" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <line x1="0" y1="40" x2="40" y2="0" stroke={c} strokeWidth="0.5" opacity={opacity}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#lin)"/>
        </svg>
      );
    case 'diamonds':
      return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="dia" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <polygon points="30,5 55,30 30,55 5,30" fill="none" stroke={c} strokeWidth="0.8" opacity={opacity}/>
              <polygon points="30,15 45,30 30,45 15,30" fill="none" stroke={c} strokeWidth="0.4" opacity={opacity * 0.5}/>
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#dia)"/>
        </svg>
      );
    default:
      return null;
  }
}
