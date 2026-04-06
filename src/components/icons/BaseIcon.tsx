interface BaseIconProps {
  className?: string;
  size?: number;
}

const BaseIcon = ({ className = '', size = 20 }: BaseIconProps) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 111 111"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Base chain logo"
    role="img"
  >
    <circle cx="55.5" cy="55.5" r="55.5" fill="#0052FF" />
    <path
      d="M55.4 93.3c20.9 0 37.8-16.9 37.8-37.8S76.3 17.7 55.4 17.7c-19.5 0-35.5 14.7-37.6 33.6h49.8v5.4H17.8c2.1 18.9 18.1 33.6 37.6 36.6z"
      fill="white"
    />
  </svg>
);

export default BaseIcon;
