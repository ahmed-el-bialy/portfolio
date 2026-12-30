import React, { useId } from 'react';

export interface TechLogoProps {
  className?: string;
  size?: number;
}

// Official Google Flutter Brand Logo (Devicon Original Geometry)
export const FlutterLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => {
  const gradId = `flutter-grad-${useId()}`;
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Flutter">
      <defs>
        <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="59.365" y1="116.36" x2="86.825" y2="99.399">
          <stop offset="0" stopColor="#1b4e94" />
          <stop offset="0.63" stopColor="#1a5497" />
          <stop offset="1" stopColor="#195a9b" />
        </linearGradient>
      </defs>
      <g fill="#3FB6D3">
        <path d="M12.3 64.2L76.3 0h39.4L32.1 83.6zM76.3 128h39.4L81.6 93.9l34.1-34.8H76.3L42.2 93.5z" />
      </g>
      <path fill="#27AACD" d="M81.6 93.9l-20-20-19.4 19.6 19.4 19.6z" />
      <path fill="#19599A" d="M115.7 128L81.6 93.9l-20 19.2L76.3 128z" />
      <path fill={`url(#${gradId})`} d="M61.6 113.1l30.8-8.4-10.8-10.8z" />
    </svg>
  );
};

// Official Google Dart Brand Logo (Devicon Original Geometry)
export const DartLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Dart">
    <path fill="#00c4b3" d="M35.2 34.9l-8.3-8.3v59.7l.1 2.8c0 1.3.2 2.8.7 4.3l65.6 23.1 16.3-7.2-74.4-74.4z" />
    <path d="M109.6 109.3l-16.3 7.2-65.4-23.1c1.3 4.8 4 10.1 7 13.2l21.3 21.2 47.6.1 5.8-18.6z" fill="#22d3c5" />
    <path
      fill="#0075c9"
      d="M1.7 65.1C-.4 67.3.7 72 4 75.5l14.7 14.8 9.2 3.3c-.3-1.5-.7-3-.7-4.3l-.1-2.8-.2-59.8m82.7 82.6l7.2-16.4-23-65.6c-1.5-.3-3-.6-4.3-.7l-2.9-.1-59.6.1"
    />
    <path
      d="M109.6 109.3l17.7-5.8V54.8l-20.4-20.5c-3-3-8.3-5.8-13.2-7l23.1 65.6-7.2 16.4z"
      fill="#00a8e1"
    />
    <path
      fill="#00c4b3"
      d="M90.5 18.2L75.7 3.5c-3.4-3.4-8-4.4-10.4-2.3L26.9 26.6h59.5l2.9.1c1.3 0 2.8.2 4.3.7l-3.1-9.2z"
    />
  </svg>
);

// Official Android Studio Emblem (Devicon Original Geometry: Green Android Head + Blueprint Drafting Compass)
export const AndroidStudioLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Android Studio">
    <path fill="#073042" d="M51.3 17.7H23.2C17.6 17.7 13 22.3 13 28c-.2 5.5 4.2 10.1 9.7 10.3h28.9l-.3-20.6z" />
    <path fill="#4285F4" d="M115 109.3H23.2c-5.7 0-10.2-4.6-10.2-10.3V27.9c0 5.7 4.6 10.3 10.2 10.4h76.9s15-1.3 15 10v61z" />
    <path
      fill="#3870B2"
      d="M72.2 72.9C76.3 69.8 77.1 64 74 60c-1.7-2.2-4.3-3.6-7.1-3.7h.3c.5-.1 1.1-.1 1.6 0v-5.7c0-.7-.3-1.3-.9-1.6-.9-.5-2-.2-2.5.7-.2.3-.3.6-.2 1v5.8c-5 .8-8.5 5.5-7.7 10.6v.1c.4 2.4 1.7 4.6 3.7 6l-16.9 36.2h11l7.8-16.6c.9-2 3.3-2.9 5.4-1.9.8.4 1.5 1.1 1.9 1.9l8.1 16.6h11.2L72.2 72.9zm-5.7-1.6c-3.2 0-5.7-2.6-5.7-5.8 0-3.2 2.6-5.7 5.8-5.6 1.5 0 2.8.6 3.9 1.6 2.3 2.2 2.3 5.8.1 8.1-1 1-2.5 1.7-4.1 1.7z"
    />
    <path fill="#FFF" d="M45.2 22.7h39.4v7.2H45.2v-7.2z" />
    <path
      fill="#073042"
      d="M63.5 59.8c3.1 0 5.7 2.6 5.6 5.8 0 3.1-2.6 5.7-5.8 5.6-3.1 0-5.6-2.6-5.6-5.7 0-1.5.6-2.9 1.7-4s2.6-1.7 4.1-1.7zm2.2-3.3v-6c0-.7-.3-1.3-.9-1.6-.9-.5-2-.2-2.5.7-.2.3-.3.6-.2 1v5.8c-5 .8-8.5 5.5-7.7 10.6v.1c.4 2.4 1.7 4.6 3.7 6l-21.3 45.7c-.8 1.6-.7 3.6.4 5.1 1.6 2.3 4.7 2.9 7 1.3.8-.5 1.4-1.3 1.8-2.1l14.2-30.4c.9-2 3.3-2.9 5.4-1.9.8.4 1.5 1.1 1.9 1.9L82 122.8c1.2 2.5 4.2 3.5 6.7 2.3 2.5-1.2 3.5-4.2 2.3-6.7L69.1 72.9c4-3.2 4.7-9.1 1.5-13.1-1.2-1.6-2.9-2.7-4.9-3.3"
    />
    <path
      fill="#3DDC84"
      d="M78.8 29.1c-1.5 0-2.7-1.1-2.7-2.6 0-.7.3-1.5.8-2 1.1-1 2.7-1 3.8 0 .5.5.8 1.2.8 1.9-.1 1.5-1.2 2.6-2.7 2.7M49.2 29c-1.5 0-2.7-1.2-2.7-2.6 0-.7.3-1.4.8-1.9.9-1.1 2.6-1.3 3.7-.4h.1c1.1 1 1.2 2.7.2 3.8l-.3.4c-.5.5-1.2.8-1.9.8m30.5-16.2l5.3-9.2c.3-.5.1-1.1-.3-1.5-.5-.2-1-.1-1.3.3L77.8 12C69 8.1 59 8.1 50.3 12l-5.4-9.4c-.2-.3-.6-.6-1-.6s-.8.2-1 .6c-.2.3-.2.8 0 1.1l5.4 9.2C38.9 18 32.8 27.6 31.9 38.2h64.2c-.8-10.7-7-20.2-16.4-25.3"
    />
    <path fill="#073042" d="M105.6 58.1h-4.2c-.2.1-.4.3-.4.6v66.5c0 .3.2.5.5.5h4.4c5.1 0 9.2-4.2 9.2-9.2V48.8c0 5.1-4.1 9.2-9.2 9.2h-.3z" />
  </svg>
);

// Official Postman Brand Logo (Devicon Original Geometry)
export const PostmanLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Postman">
    <path
      fill="#f37036"
      d="M113.117 26.066C92.168-1.062 53.191-6.07 26.062 14.883c-27.125 20.953-32.128 59.93-11.175 87.055 20.957 27.124 59.937 32.124 87.058 11.167 27.114-20.953 32.118-59.918 11.172-87.039Zm0 0"
    />
    <path
      fill="#fff"
      d="M91.078 24.164a10.038 10.038 0 0 0-5.781 2.426 10.028 10.028 0 0 0-1.54 13.465 10.028 10.028 0 0 0 13.276 2.715h.002v.001l.156.155a10.63 10.63 0 0 0 1.965-1.45A10.341 10.341 0 0 0 99 27.107v-.002l-8.844 8.789-.156-.155 8.844-8.793a10.038 10.038 0 0 0-7.766-2.78zM79.434 38.551c-4.24-.007-11.163 4.799-28.067 21.703l.084.086c-.092-.032-.185-.035-.185-.035l-6.364 6.308a1.035 1.035 0 0 0 .93 1.762l10.914-2.328a.307.307 0 0 0 .092-.17l.242.25-3.72 3.69h-.18l-22.086 22.26 7.086 6.824a1.254 1.254 0 0 0 1.476.149 1.327 1.327 0 0 0 .645-1.356l-1.035-4.5a.534.534 0 0 1 0-.62 117.285 117.285 0 0 0 26.738-17.583l-4.535-4.537.086-.014-2.69-2.689.172-.174.182.186-.094.091 7.137 7.293v-.003c13.68-12.954 23.39-23.367 20.865-30.375a3.83 3.83 0 0 0-1.107-2.208v.004a3.778 3.778 0 0 0-.483-.306c-.083-.088-.156-.178-.244-.264l-.066.066a3.778 3.778 0 0 0-.582-.29l.289-.292c-1.796-1.6-3.28-2.924-5.5-2.93zM30.94 92.21l-5.171 5.172v.004a1.03 1.03 0 0 0-.457 1.125 1.035 1.035 0 0 0 .921.789l12.672.875-7.965-7.965z"
    />
    <path
      fill="#f37036"
      d="M91.95 23.31a11.047 11.047 0 0 0-7.759 3.17 10.988 10.988 0 0 0-2.39 11.641c-4.741-2.03-11.155 1.51-31.106 21.457a.932.932 0 0 0-.037.094 1.242 1.242 0 0 0-.119.062l-6.309 6.364a1.97 1.97 0 0 0-.363 2.324 2.012 2.012 0 0 0 1.707.984l.313-.203 8.424-1.797-4.03 4.067a.873.873 0 0 0-.054.166l-19.75 19.799a.798.798 0 0 0-.192.238l-5.086 5.09a1.967 1.967 0 0 0-.414 2.043 1.995 1.995 0 0 0 1.656 1.265l12.618.88a1.01 1.01 0 0 0 .52-.415.886.886 0 0 0 0-1.035l-.026-.025a2.243 2.243 0 0 0 .705-.58 2.237 2.237 0 0 0 .406-1.876l-.984-4.187a126.725 126.725 0 0 0 26.334-16.861 1.091 1.091 0 0 0 .248.103c.254-.019.492-.128.672-.308 13.55-12.83 21.515-21.622 21.515-28.602a8.03 8.03 0 0 0-.431-2.85 10.957 10.957 0 0 0 3.845.83l-.015.004a11.219 11.219 0 0 0 5.183-1.45.775.775 0 0 0 .004.001.835.835 0 0 0 .617-.055 9.398 9.398 0 0 0 2.07-1.652 10.873 10.873 0 0 0 3.258-7.758 10.873 10.873 0 0 0-3.257-7.758.93.93 0 0 0-.118-.091 11.045 11.045 0 0 0-7.656-3.078zm-.087 1.772a9.27 9.27 0 0 1 5.586 1.914l-8.068 8.117a.84.84 0 0 0-.076.098.83.83 0 0 0-.239.55.832.832 0 0 0 .313.65h.002l6.1 6.1a9.044 9.044 0 0 1-10.028-1.913c-2.586-2.6-3.336-6.504-1.953-9.891 1.383-3.39 4.68-5.605 8.363-5.625zm7.12 3.432a8.87 8.87 0 0 1 2.033 5.674 9.15 9.15 0 0 1-2.688 6.464 9.989 9.989 0 0 1-1.098.895L92.307 36.7l-.963-.963.265-.265 7.373-6.96zm-.366 4.193a.777.777 0 0 0-.55.031.731.731 0 0 0-.36.426.73.73 0 0 0 .05.559 2.226 2.226 0 0 1-.257 2.328.64.64 0 0 0-.195.488c.004.184.07.36.195.492a.58.58 0 0 0 .414 0 .68.68 0 0 0 .672-.207 3.573 3.573 0 0 0 .465-3.777v.004a.777.777 0 0 0-.434-.344zM79.34 39.43a5.584 5.584 0 0 1 3.31 1.226 4.756 4.756 0 0 0-2.681 1.34L57.162 64.701l-4.476-4.476c11.828-11.772 19.06-17.921 23.556-19.936a5.584 5.584 0 0 1 3.098-.86zm3.965 2.96a2.895 2.895 0 0 1 2.043.844 2.786 2.786 0 0 1 .879 2.121 2.869 2.869 0 0 1-.985 2.07l-24.25 21.106-2.617-2.617 22.887-22.68a2.895 2.895 0 0 1 2.043-.843zm2.994 6.698c-1.69 6.702-10.647 15.783-19.987 24.607l-3.777-3.773L86.3 49.088zM51.367 61.547l.274.27 3.513 3.513-9.63 2.06 5.843-5.843zm5.793 5.84.004.004 1.168 1.195a1.086 1.086 0 0 0 .018.084l.078.012.248.254.82.84-5.385.66 3.05-3.05zm3.867 4.076 3.578 3.576A126.992 126.992 0 0 1 38.75 91.695a1.44 1.44 0 0 0-.777 1.653l1.035 4.5a.31.31 0 0 1 0 .363.31.31 0 0 1-.414 0l-6.102-6.152L51.3 72.975l9.728-1.512zm-29.933 21.94.869.814 4.492 4.492-10.016-.648 4.655-4.659z"
    />
  </svg>
);

// Official Google Firebase Flame Logo (Devicon Original Geometry)
export const FirebaseLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Firebase">
    <path
      fill="#ffa000"
      d="M17.474 103.276 33.229 2.462a2.91 2.91 0 0 1 5.44-.924l16.294 30.39 6.494-12.366a2.91 2.91 0 0 1 5.15 0l43.97 83.714H17.474Z"
    />
    <path fill="#f57c00" d="M71.903 64.005 54.955 31.913l-37.481 71.363Z" />
    <path
      fill="#ffca28"
      d="M110.577 103.276 98.51 28.604a2.913 2.913 0 0 0-1.984-2.286 2.906 2.906 0 0 0-2.94.714l-76.112 76.243 42.115 23.618a8.728 8.728 0 0 0 8.51 0l42.478-23.618Z"
    />
    <path
      fill="#fff"
      fillOpacity="0.2"
      d="M98.51 28.604a2.913 2.913 0 0 0-1.984-2.286 2.906 2.906 0 0 0-2.94.713L78.479 42.178 66.6 19.562a2.91 2.91 0 0 0-5.15 0l-6.494 12.365L38.662 1.538A2.91 2.91 0 0 0 35.605.044a2.907 2.907 0 0 0-2.384 2.425L17.474 103.276h-.051l.05.058.415.204 75.676-75.764a2.91 2.91 0 0 1 4.932 1.571l11.965 74.003.116-.073L98.51 28.603Zm-80.898 74.534L33.228 3.182A2.91 2.91 0 0 1 35.613.756a2.911 2.911 0 0 1 3.057 1.495l16.292 30.39 6.495-12.366a2.91 2.91 0 0 1 5.15 0L78.245 42.41 17.61 103.138Z"
    />
    <path
      fill="#a52714"
      fillOpacity="0.2"
      d="M68.099 126.18a8.728 8.728 0 0 1-8.51 0l-42.015-23.55-.102.647 42.115 23.61a8.728 8.728 0 0 0 8.51 0l42.48-23.61-.11-.67-42.37 23.575z"
    />
  </svg>
);

// Official Visual Studio Code Ribbon Logo (Devicon Original Masked Geometry)
export const VSCodeLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => {
  const uid = useId();
  const maskId = `vscode-mask-${uid}`;
  const gradId = `vscode-grad-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="VS Code">
      <defs>
        <mask id={maskId} width="128" height="128" x="0" y="0" maskUnits="userSpaceOnUse">
          <path
            fill="#fff"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M90.767 127.126a7.968 7.968 0 0 0 6.35-.244l26.353-12.681a8 8 0 0 0 4.53-7.209V21.009a8 8 0 0 0-4.53-7.21L97.117 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026L15.6 32.013a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.335 5.335 0 0 0-.006 7.888L20.796 64 1.74 81.387a5.336 5.336 0 0 0 .006 7.887l7.048 6.411a5.327 5.327 0 0 0 6.807.303l21.974-16.68 50.45 46.025a7.96 7.96 0 0 0 2.743 1.793Zm5.252-92.183L57.74 64l38.28 29.058V34.943Z"
          />
        </mask>
        <linearGradient id={gradId} x1="63.9222" x2="63.9222" y1="0.3299" y2="127.67" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path
          fill="#0065A9"
          d="M123.471 13.82 97.097 1.12A7.973 7.973 0 0 0 88 2.668L1.662 81.387a5.333 5.333 0 0 0 .006 7.887l7.052 6.411a5.333 5.333 0 0 0 6.811.303l103.971-78.875c3.488-2.646 8.498-.158 8.498 4.22v-.306a8.001 8.001 0 0 0-4.529-7.208Z"
        />
        <path
          fill="#007ACC"
          d="m123.471 114.181-26.374 12.698A7.973 7.973 0 0 1 88 125.333L1.662 46.613a5.333 5.333 0 0 1 .006-7.887l7.052-6.411a5.333 5.333 0 0 1 6.811-.303l103.971 78.874c3.488 2.647 8.498.159 8.498-4.219v.306a8.001 8.001 0 0 1-4.529 7.208Z"
        />
        <path
          fill="#1F9CF0"
          d="M97.098 126.882A7.977 7.977 0 0 1 88 125.333c2.952 2.952 8 .861 8-3.314V5.98c0-4.175-5.048-6.266-8-3.313a7.977 7.977 0 0 1 9.098-1.549L123.467 13.8A8 8 0 0 1 128 21.01v85.982a8 8 0 0 1-4.533 7.21l-26.369 12.681Z"
        />
        <path
          fill={`url(#${gradId})`}
          fillRule="evenodd"
          clipRule="evenodd"
          opacity="0.22"
          d="M90.69 127.126a7.968 7.968 0 0 0 6.349-.244l26.353-12.681a8 8 0 0 0 4.53-7.21V21.009a8 8 0 0 0-4.53-7.21L97.039 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026-21.974-16.68a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.336 5.336 0 0 0-.006 7.888L20.718 64 1.662 81.386a5.335 5.335 0 0 0 .006 7.888l7.048 6.411a5.328 5.328 0 0 0 6.807.303l21.975-16.681 50.45 46.026a7.959 7.959 0 0 0 2.742 1.793Zm5.252-92.184L57.662 64l38.28 29.057V34.943Z"
        />
      </g>
    </svg>
  );
};

// Official Figma 5-Petal Logo (Devicon Original Geometry)
export const FigmaLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Figma">
    <path fill="#0acf83" d="M45.5 128c11.9 0 21.5-9.6 21.5-21.5V85.5H45.5C33.6 85.5 24 95.1 24 107s9.6 21 21.5 21z" />
    <path fill="#a259ff" d="M24 64c0-11.9 9.6-21.5 21.5-21.5H67v43H45.5C33.6 85.5 24 75.9 24 64z" />
    <path fill="#f24e1e" d="M24 21.5C24 9.6 33.6 0 45.5 0H67v42.5H45.5C33.6 42.5 24 33.4 24 21.5z" />
    <path fill="#ff7262" d="M67 0h21.5C100.4 0 110 9.6 110 21.5S100.4 42.5 88.5 42.5H67V0z" />
    <path fill="#1abcfe" d="M110 64c0 11.9-9.6 21.5-21.5 21.5S67 75.9 67 64s9.6-21.5 21.5-21.5S110 52.1 110 64z" />
  </svg>
);

// Official Git Diamond Branching Graph Logo (Devicon Original Geometry)
export const GitLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Git">
    <path
      fill="#F34F29"
      d="M124.737 58.378L69.621 3.264c-3.172-3.174-8.32-3.174-11.497 0L46.68 14.71l14.518 14.518c3.375-1.139 7.243-.375 9.932 2.314 2.703 2.706 3.461 6.607 2.294 9.993l13.992 13.993c3.385-1.167 7.292-.413 9.994 2.295 3.78 3.777 3.78 9.9 0 13.679a9.673 9.673 0 01-13.683 0 9.677 9.677 0 01-2.105-10.521L68.574 47.933l-.002 34.341a9.708 9.708 0 012.559 1.828c3.778 3.777 3.778 9.898 0 13.683-3.779 3.777-9.904 3.777-13.679 0-3.778-3.784-3.778-9.905 0-13.683a9.65 9.65 0 013.167-2.11V47.333a9.581 9.581 0 01-3.167-2.111c-2.862-2.86-3.551-7.06-2.083-10.576L41.056 20.333 3.264 58.123a8.133 8.133 0 000 11.5l55.117 55.114c3.174 3.174 8.32 3.174 11.499 0l54.858-54.858a8.135 8.135 0 00-.001-11.501z"
    />
  </svg>
);

// Official Python Dual-Snake Emblem (Devicon Original Geometry)
export const PythonLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => {
  const uid = useId();
  const blueId = `py-blue-${uid}`;
  const yellowId = `py-yellow-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Python">
      <defs>
        <linearGradient
          id={blueId}
          gradientUnits="userSpaceOnUse"
          x1="70.252"
          y1="1237.476"
          x2="170.659"
          y2="1151.089"
          gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)"
        >
          <stop offset="0" stopColor="#5A9FD4" />
          <stop offset="1" stopColor="#306998" />
        </linearGradient>
        <linearGradient
          id={yellowId}
          gradientUnits="userSpaceOnUse"
          x1="209.474"
          y1="1098.811"
          x2="173.62"
          y2="1149.537"
          gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)"
        >
          <stop offset="0" stopColor="#FFD43B" />
          <stop offset="1" stopColor="#FFE873" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${blueId})`}
        transform="translate(0 10.26)"
        d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z"
      />
      <path
        fill={`url(#${yellowId})`}
        transform="translate(0 10.26)"
        d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z"
      />
    </svg>
  );
};

// Official SQLite Feather Quill & Document Mark (Devicon Original Geometry)
export const SQLiteLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => {
  const gradId = `sqlite-grad-${useId()}`;
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="SQLite">
      <defs>
        <linearGradient
          id={gradId}
          x1="-15.615"
          x2="-6.741"
          y1="-9.108"
          y2="-9.108"
          gradientTransform="rotate(90 -90.486 64.634) scale(9.2712)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#95d7f4" offset="0" />
          <stop stopColor="#0f7fcc" offset="0.92" />
          <stop stopColor="#0f7fcc" offset="1" />
        </linearGradient>
      </defs>
      <path
        d="M69.5 99.176c-.059-.73-.094-1.2-.094-1.2S67.2 83.087 64.57 78.642c-.414-.707.043-3.594 1.207-7.88.68 1.169 3.54 6.192 4.118 7.81.648 1.824.78 2.347.78 2.347s-1.57-8.082-4.144-12.797a162.286 162.286 0 012.004-6.265c.973 1.71 3.313 5.859 3.828 7.3.102.293.192.543.27.774.023-.137.05-.274.074-.414-.59-2.504-1.75-6.86-3.336-10.082 3.52-18.328 15.531-42.824 27.84-53.754H16.9c-5.387 0-9.789 4.406-9.789 9.789v88.57c0 5.383 4.406 9.789 9.79 9.789h52.897a118.657 118.657 0 01-.297-14.652"
        fill="#0b7fcc"
      />
      <path
        d="M65.777 70.762c.68 1.168 3.54 6.188 4.117 7.809.649 1.824.781 2.347.781 2.347s-1.57-8.082-4.144-12.797a164.535 164.535 0 012.004-6.27c.887 1.567 2.922 5.169 3.652 6.872l.082-.961c-.648-2.496-1.633-5.766-2.898-8.328 3.242-16.871 13.68-38.97 24.926-50.898H16.899a6.94 6.94 0 00-6.934 6.933v82.11c17.527-6.731 38.664-12.88 56.855-12.614-.672-2.605-1.441-4.96-2.25-6.324-.414-.707.043-3.597 1.207-7.879"
        fill={`url(#${gradId})`}
      />
      <path
        d="M115.95 2.781c-5.5-4.906-12.164-2.933-18.734 2.899a44.347 44.347 0 00-2.914 2.859c-11.25 11.926-21.684 34.023-24.926 50.895 1.262 2.563 2.25 5.832 2.894 8.328.168.64.32 1.242.442 1.754.285 1.207.437 1.996.437 1.996s-.101-.383-.515-1.582c-.078-.23-.168-.484-.27-.773-.043-.125-.105-.274-.172-.434-.734-1.703-2.765-5.305-3.656-6.867-.762 2.25-1.437 4.36-2.004 6.265 2.578 4.715 4.149 12.797 4.149 12.797s-.137-.523-.782-2.347c-.578-1.621-3.441-6.64-4.117-7.809-1.164 4.281-1.625 7.172-1.207 7.88.809 1.362 1.574 3.722 2.25 6.323 1.524 5.867 2.586 13.012 2.586 13.012s.031.469.094 1.2a118.653 118.653 0 00.297 14.651c.504 6.11 1.453 11.363 2.664 14.172l.828-.449c-1.781-5.535-2.504-12.793-2.188-21.156.48-12.793 3.422-28.215 8.856-44.289 9.191-24.27 21.938-43.738 33.602-53.035-10.633 9.602-25.023 40.684-29.332 52.195-4.82 12.891-8.238 24.984-10.301 36.574 3.55-10.863 15.047-15.53 15.047-15.53s5.637-6.958 12.227-16.888c-3.95.903-10.43 2.442-12.598 3.352-3.2 1.344-4.067 1.8-4.067 1.8s10.371-6.312 19.27-9.171c12.234-19.27 25.562-46.648 12.141-58.621"
        fill="#003956"
      />
    </svg>
  );
};

// Official ISO C++ Brand Hexagon (Devicon Original Geometry)
export const CppLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="C++">
    <path fill="#00599c" d="M118.766 95.82c.89-1.543 1.441-3.28 1.441-4.843V36.78c0-1.558-.55-3.297-1.441-4.84l-55.32 31.94Zm0 0" />
    <path
      fill="#004482"
      d="m68.36 126.586 46.933-27.094c1.352-.781 2.582-2.129 3.473-3.672l-55.32-31.94L8.12 95.82c.89 1.543 2.121 2.89 3.473 3.672l46.933 27.094c2.703 1.562 7.13 1.562 9.832 0Zm0 0"
    />
    <path
      fill="#659ad2"
      d="M118.766 31.941c-.891-1.546-2.121-2.894-3.473-3.671L68.359 1.172c-2.703-1.563-7.129-1.563-9.832 0L11.594 28.27C8.89 29.828 6.68 33.66 6.68 36.78v54.196c0 1.562.55 3.3 1.441 4.843L63.445 63.88Zm0 0"
    />
    <path
      fill="#fff"
      d="M63.445 26.035c-20.867 0-37.843 16.977-37.843 37.844s16.976 37.844 37.843 37.844c13.465 0 26.024-7.247 32.77-18.91L79.84 73.335c-3.38 5.84-9.66 9.465-16.395 9.465-10.433 0-18.922-8.488-18.922-18.922 0-10.434 8.49-18.922 18.922-18.922 6.73 0 13.017 3.629 16.39 9.465l16.38-9.477c-6.75-11.664-19.305-18.91-32.77-18.91zM92.88 57.57v4.207h-4.207v4.203h4.207v4.207h4.203V65.98h4.203v-4.203h-4.203V57.57H92.88zm15.766 0v4.207h-4.204v4.203h4.204v4.207h4.207V65.98h4.203v-4.203h-4.203V57.57h-4.207z"
    />
  </svg>
);

// Official felangel/bloc Multi-Faceted Isometric Hexagon Brand Logo
export const BlocLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="BLoC">
    <path d="M64 8L114 36.8V91.2L64 120L14 91.2V36.8L64 8Z" fill="#0084C7" />
    <path d="M64 8L114 36.8L64 65.5L14 36.8L64 8Z" fill="#7DD3FC" />
    <path d="M14 36.8V91.2L64 120V65.5L14 36.8Z" fill="#0284C7" />
    <path d="M114 36.8V91.2L64 120V65.5L114 36.8Z" fill="#00D2FF" />
    <path d="M40 52L64 38.2L88 52V79.6L64 93.4L40 79.6V52Z" fill="#0A192F" fillOpacity="0.24" />
  </svg>
);

// Official Cubit Lightweight Reactive Cube Emblem
export const CubitLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Cubit">
    <path d="M64 10L112 37.5V90.5L64 118L16 90.5V37.5L64 10Z" fill="#0891B2" fillOpacity="0.14" stroke="#06B6D4" strokeWidth="7" strokeLinejoin="round" />
    <path d="M64 10V64M64 64L16 37.5M64 64L112 37.5" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
    <circle cx="64" cy="64" r="15" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="5.5" />
  </svg>
);

// Official Hive CE Honeycomb Brand Mark
export const HiveLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-label="Hive">
    <path d="M64 10L86 22.8V48.4L64 61.2L42 48.4V22.8L64 10Z" fill="#FFD54F" />
    <path d="M40 51L62 63.8V89.4L40 102.2L18 89.4V63.8L40 51Z" fill="#FFCA28" />
    <path d="M88 51L110 63.8V89.4L88 102.2L66 89.4V63.8L88 51Z" fill="#FFB300" />
    <path d="M64 81L86 93.8V116L64 126L42 116V93.8L64 81Z" fill="#FB8C00" />
  </svg>
);

// Official 4-Color Google Play Store Triangle Logo
export const GooglePlayLogo: React.FC<TechLogoProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Google Play">
    <path d="M3.6 2.3C3.35 2.58 3.2 3.01 3.2 3.55V20.45C3.2 20.99 3.35 21.42 3.6 21.7L3.7 21.78L13.35 12.13V11.87L3.7 2.22L3.6 2.3Z" fill="#4285F4" />
    <path d="M16.57 15.35L13.35 12.13V11.87L16.57 8.65L16.65 8.7L20.47 10.87C21.56 11.49 21.56 12.51 20.47 13.13L16.65 15.3L16.57 15.35Z" fill="#FBBC05" />
    <path d="M16.65 15.3L13.35 12L3.6 21.7C3.96 22.08 4.55 22.13 5.22 21.75L16.65 15.3Z" fill="#EA4335" />
    <path d="M16.65 8.7L5.22 2.25C4.55 1.87 3.96 1.92 3.6 2.3L13.35 12L16.65 8.7Z" fill="#34A853" />
  </svg>
);

// Official GitHub Octocat Silhouette
export const GitHubLogo: React.FC<TechLogoProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-label="GitHub">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

// Authentic Dio Dart HTTP Client Emblem (Speed Wave & Packet Bolt)
export const DioLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Dio">
    <rect x="2.5" y="3.5" width="19" height="17" rx="4.5" fill="rgba(1, 117, 194, 0.16)" stroke="#0284C7" strokeWidth="1.6" />
    <path d="M6.5 9.5H15L12.7 7.2M17.5 14.5H9L11.3 16.8" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16.5" cy="9.5" r="1.4" fill="#00C7FF" />
    <circle cx="7.5" cy="14.5" r="1.4" fill="#027DFD" />
  </svg>
);

// Authentic Retrofit API Contract Emblem
export const RetrofitLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Retrofit">
    <rect x="3" y="3" width="18" height="18" rx="4" fill="rgba(16, 185, 129, 0.14)" stroke="#10B981" strokeWidth="1.6" />
    <path d="M8.5 8.5L5.5 12L8.5 15.5M15.5 8.5L18.5 12L15.5 15.5" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 7.5L11 16.5" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// Clean Architecture Concentric Onion Layers
export const CleanArchLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Clean Architecture">
    <circle cx="12" cy="12" r="9.5" stroke="#6366F1" strokeWidth="1.6" fill="rgba(99,102,241,0.12)" />
    <circle cx="12" cy="12" r="6.4" stroke="#38BDF8" strokeWidth="1.6" fill="rgba(56,189,248,0.16)" />
    <circle cx="12" cy="12" r="3.2" fill="#10B981" />
  </svg>
);

// Artificial Intelligence / Neural Node Processor
export const AiLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="AI and CS">
    <rect x="5.5" y="5.5" width="13" height="13" rx="3" stroke="#F43F5E" strokeWidth="1.6" fill="rgba(244,63,94,0.14)" />
    <circle cx="12" cy="12" r="2.2" fill="#FB7185" />
    <path d="M9 2.5V5.5M15 2.5V5.5M9 18.5V21.5M15 18.5V21.5M2.5 9H5.5M2.5 15H5.5M18.5 9H21.5M18.5 15H21.5" stroke="#F43F5E" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Official WhatsApp Brand SVG
export const WhatsAppLogo: React.FC<TechLogoProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM9.27 7.42C9.09 7.42 8.79 7.49 8.54 7.76C8.29 8.04 7.6 8.68 7.6 10C7.6 11.32 8.56 12.6 8.69 12.78C8.83 12.96 10.59 15.65 13.29 16.81C15.54 17.78 16 17.58 16.49 17.54C16.98 17.5 18.06 16.9 18.28 16.27C18.5 15.65 18.5 15.11 18.43 15C18.36 14.89 18.18 14.83 17.9 14.69C17.63 14.55 16.3 13.9 16.05 13.81C15.8 13.72 15.63 13.67 15.45 13.94C15.27 14.22 14.77 14.83 14.62 15C14.47 15.18 14.32 15.2 14.05 15.07C13.77 14.93 12.89 14.64 11.85 13.71C11.03 12.98 10.48 12.08 10.33 11.81C10.18 11.53 10.32 11.38 10.46 11.24C10.59 11.11 10.74 10.91 10.88 10.75C11.03 10.59 11.07 10.47 11.16 10.29C11.25 10.11 11.21 9.95 11.14 9.81C11.07 9.68 10.55 8.39 10.33 7.87C10.12 7.37 9.91 7.43 9.75 7.42C9.6 7.42 9.43 7.42 9.27 7.42Z"
      fill="#25D366"
    />
  </svg>
);

// Official TikTok Brand SVG
export const TikTokLogo: React.FC<TechLogoProps> = ({ className = '', size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743 2.896 2.896 0 0 1 2.305-4.637c.312 0 .615.05.9.143V9.412a6.34 6.34 0 0 0-.9-.065 6.342 6.342 0 0 0-6.34 6.34 6.342 6.342 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V9.083a8.17 8.17 0 0 0 4.771 1.523v-3.47a4.767 4.767 0 0 1-1-.45z" />
  </svg>
);

// Official Instagram Brand SVG
export const InstagramLogo: React.FC<TechLogoProps> = ({ className = '', size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

// Official Facebook Brand SVG
export const FacebookLogo: React.FC<TechLogoProps> = ({ className = '', size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.5 21.5v-8h2.7l.4-3.1h-3.1v-2c0-.9.25-1.5 1.54-1.5h1.64V4.1c-.28-.04-1.26-.12-2.4-.12-2.38 0-4.01 1.45-4.01 4.12v2.3H7.6v3.1h2.7v8h3.2z" />
  </svg>
);

// Official Supabase Brand Vector Emblem
export const SupabaseLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Supabase">
    <path
      d="M13.38 20.68c-.55.7-1.66.32-1.67-.58l-.19-8.11h7.63c1.38 0 2.15 1.61 1.29 2.7l-7.06 5.99z"
      fill="#3ECF8E"
    />
    <path
      d="M10.62 3.32c.55-.7 1.66-.32 1.67.58l.19 8.11H4.85c-1.38 0-2.15-1.61-1.29-2.7l7.06-5.99z"
      fill="#24B47E"
    />
  </svg>
);

// Official TensorFlow Isometric Orange Emblem
export const TensorFlowLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="TensorFlow">
    <path d="M12.4 2L3 7.4V12.1L9.2 8.5V20.5L12.4 22.3V2Z" fill="#FF6F00" />
    <path d="M13.4 2V22.3L16.6 20.5V14.7L19.4 16.3V12.5L16.6 10.9V8.5L21 11V7.4L13.4 2Z" fill="#FFA000" />
  </svg>
);

// REST API Vector Logo
export const RestApiLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="REST API">
    <rect x="2" y="5" width="20" height="14" rx="3.5" stroke="#0284C7" strokeWidth="1.6" fill="rgba(2,132,199,0.12)" />
    <path d="M6.5 12H17.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="7" cy="12" r="1.8" fill="#0284C7" />
    <circle cx="12" cy="12" r="1.8" fill="#38BDF8" />
    <circle cx="17" cy="12" r="1.8" fill="#0284C7" />
  </svg>
);

// SharedPreferences / Local Key-Value Config Emblem
export const SharedPrefsLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="SharedPreferences">
    <rect x="3" y="4" width="18" height="16" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10B981" strokeWidth="1.6" />
    <path d="M7.5 9.5H16.5M7.5 14.5H13.5" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="16.5" cy="14.5" r="1.5" fill="#10B981" />
  </svg>
);

// Map of canonical tech identifiers to their official logos and brand colors
export const TECH_ICON_REGISTRY: Record<
  string,
  {
    component: React.FC<TechLogoProps>;
    color: string;
    glowRgb: string;
    label: string;
  }
> = {
  flutter: { component: FlutterLogo, color: '#02569B', glowRgb: '2, 86, 155', label: 'Flutter' },
  dart: { component: DartLogo, color: '#00B4AB', glowRgb: '0, 180, 171', label: 'Dart' },
  dartoop: { component: DartLogo, color: '#00B4AB', glowRgb: '0, 180, 171', label: 'Dart (OOP)' },
  sliversrtl: { component: FlutterLogo, color: '#02569B', glowRgb: '2, 86, 155', label: 'Slivers & RTL' },
  firebase: { component: FirebaseLogo, color: '#FFCA28', glowRgb: '255, 202, 40', label: 'Firebase' },
  firebaseauth: { component: FirebaseLogo, color: '#FFCA28', glowRgb: '255, 202, 40', label: 'Firebase Auth' },
  firestore: { component: FirebaseLogo, color: '#FFCA28', glowRgb: '255, 202, 40', label: 'Firestore' },
  supabase: { component: SupabaseLogo, color: '#3ECF8E', glowRgb: '62, 207, 142', label: 'Supabase' },
  supabaseflutter: { component: SupabaseLogo, color: '#3ECF8E', glowRgb: '62, 207, 142', label: 'Supabase' },
  python: { component: PythonLogo, color: '#3776AB', glowRgb: '55, 118, 171', label: 'Python' },
  cpp: { component: CppLogo, color: '#00599C', glowRgb: '0, 89, 156', label: 'C++' },
  cplusplus: { component: CppLogo, color: '#00599C', glowRgb: '0, 89, 156', label: 'C++' },
  tensorflow: { component: TensorFlowLogo, color: '#FF6F00', glowRgb: '255, 111, 0', label: 'TensorFlow' },
  bloc: { component: BlocLogo, color: '#00D9FF', glowRgb: '0, 217, 255', label: 'BLoC' },
  flutterbloc: { component: BlocLogo, color: '#00D9FF', glowRgb: '0, 217, 255', label: 'Flutter BLoC' },
  bloccubit: { component: BlocLogo, color: '#00D9FF', glowRgb: '0, 217, 255', label: 'BLoC / Cubit' },
  cubit: { component: CubitLogo, color: '#22D3EE', glowRgb: '34, 211, 238', label: 'Cubit' },
  hive: { component: HiveLogo, color: '#FDB813', glowRgb: '253, 184, 19', label: 'Hive' },
  hivece: { component: HiveLogo, color: '#FDB813', glowRgb: '253, 184, 19', label: 'Hive CE' },
  hiveceflutter: { component: HiveLogo, color: '#FDB813', glowRgb: '253, 184, 19', label: 'Hive Flutter' },
  hivenosql: { component: HiveLogo, color: '#FDB813', glowRgb: '253, 184, 19', label: 'Hive NoSQL' },
  sharedprefs: { component: SharedPrefsLogo, color: '#10B981', glowRgb: '16, 185, 129', label: 'SharedPrefs' },
  sharedpreferences: { component: SharedPrefsLogo, color: '#10B981', glowRgb: '16, 185, 129', label: 'SharedPreferences' },
  dio: { component: DioLogo, color: '#0175C2', glowRgb: '1, 117, 194', label: 'Dio' },
  dioretrofit: { component: DioLogo, color: '#0175C2', glowRgb: '1, 117, 194', label: 'Dio & Retrofit' },
  retrofit: { component: RetrofitLogo, color: '#10B981', glowRgb: '16, 185, 129', label: 'Retrofit' },
  sqlite: { component: SQLiteLogo, color: '#0F80CC', glowRgb: '15, 128, 204', label: 'SQLite' },
  sqflite: { component: SQLiteLogo, color: '#0F80CC', glowRgb: '15, 128, 204', label: 'SQLite' },
  git: { component: GitLogo, color: '#F05032', glowRgb: '240, 80, 50', label: 'Git' },
  github: { component: GitHubLogo, color: '#94A3B8', glowRgb: '148, 163, 184', label: 'GitHub' },
  googleplay: { component: GooglePlayLogo, color: '#34A853', glowRgb: '52, 168, 83', label: 'Google Play' },
  androidstudio: { component: AndroidStudioLogo, color: '#3DDC84', glowRgb: '61, 220, 132', label: 'Android Studio' },
  vscode: { component: VSCodeLogo, color: '#007ACC', glowRgb: '0, 122, 204', label: 'VS Code' },
  visualstudiocode: { component: VSCodeLogo, color: '#007ACC', glowRgb: '0, 122, 204', label: 'VS Code' },
  postman: { component: PostmanLogo, color: '#FF6C37', glowRgb: '255, 108, 55', label: 'Postman' },
  figma: { component: FigmaLogo, color: '#A259FF', glowRgb: '162, 89, 255', label: 'Figma' },
  cleanarch: { component: CleanArchLogo, color: '#6366F1', glowRgb: '99, 102, 241', label: 'Clean Architecture' },
  cleanarchitecture: { component: CleanArchLogo, color: '#6366F1', glowRgb: '99, 102, 241', label: 'Clean Architecture' },
  designpatterns: { component: CleanArchLogo, color: '#6366F1', glowRgb: '99, 102, 241', label: 'Design Patterns' },
  api: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'REST API' },
  rest: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'REST API' },
  restapi: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'REST API' },
  restful: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'RESTful APIs' },
  resttmdb: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'REST / TMDB' },
  tmdb: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'TMDB API' },
  slivers: { component: FlutterLogo, color: '#02569B', glowRgb: '2, 86, 155', label: 'Flutter UI' },
  responsive: { component: FlutterLogo, color: '#02569B', glowRgb: '2, 86, 155', label: 'Responsive UI' },
  flutterscreenutil: { component: FlutterLogo, color: '#02569B', glowRgb: '2, 86, 155', label: 'Flutter ScreenUtil' },
  solid: { component: CleanArchLogo, color: '#6366F1', glowRgb: '99, 102, 241', label: 'SOLID Principles' },
  ai: { component: AiLogo, color: '#F43F5E', glowRgb: '244, 63, 94', label: 'AI / ML' },
};

export const getTechIconInfo = (tagText: string) => {
  const lower = (tagText || '').toLowerCase().trim();
  if (!lower) return null;
  if (lower.includes('python')) return TECH_ICON_REGISTRY.python;
  if (lower.includes('c++')) return TECH_ICON_REGISTRY.cpp;
  const normalized = lower.replace(/[\s\-_.()\/&]/g, '');
  if (!normalized) return null;
  if (TECH_ICON_REGISTRY[normalized]) {
    return TECH_ICON_REGISTRY[normalized];
  }
  for (const [key, value] of Object.entries(TECH_ICON_REGISTRY)) {
    if (normalized.includes(key) || (normalized.length >= 4 && key.includes(normalized))) {
      return value;
    }
  }
  return null;
};

// Minimalist pill badge with official brand icon hover micro-interaction
export interface TechIconBadgeProps {
  label: string;
  id?: string;
  category?: string;
  className?: string;
  compact?: boolean;
}

export const TechIconBadge: React.FC<TechIconBadgeProps> = ({
  label,
  id,
  category,
  className = '',
  compact = false,
}) => {
  const iconInfo = getTechIconInfo(id || label);
  const IconComponent = iconInfo ? iconInfo.component : null;
  const brandColor = iconInfo?.color || '#38BDF8';

  return (
    <span
      className={`group relative inline-flex items-center gap-1.5 rounded-full transition-all duration-200 cursor-default select-none border font-mono font-medium shadow-2xs ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      } bg-slate-100/90 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border-slate-200/90 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:bg-white dark:hover:bg-white/[0.08] hover:text-slate-900 dark:hover:text-white hover:shadow-xs ${className}`}
      style={{
        ['--brand-accent' as string]: brandColor,
      }}
      title={`${label}${category ? ` (${category})` : ''}`}
    >
      {/* Brand Icon or Minimal Dot */}
      {IconComponent ? (
        <span className="relative flex items-center justify-center shrink-0 w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-125">
          <IconComponent size={14} className="transition-opacity" />
        </span>
      ) : (
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-150"
          style={{ backgroundColor: brandColor }}
        />
      )}

      {/* Label Text */}
      <span className="truncate transition-colors">{label}</span>
    </span>
  );
};
