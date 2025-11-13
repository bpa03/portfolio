import type {IconProps} from "./props";

const Logo: React.FC<IconProps> = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <title>Logo</title>
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M12 0H8v4H0v12h8v-4h8V0h-4ZM4 12h4V8h4V4H8v4H4v4Z"
      clipRule="evenodd"
    />
  </svg>
);

export default Logo;
