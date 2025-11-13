import type * as React from "react";
import type {IconProps} from "./props";

const HeroFigure: React.FC<IconProps> = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={156}
    height={156}
    fill="none"
    {...props}
  >
    <title>Hero Figure</title>
    <mask id="a" fill="#fff">
      <path d="M77.5 78.5H38.75v38.75H77.5V156H0V39.75h77.5V78.5Z" />
    </mask>
    <path
      fill="#C778DD"
      d="M77.5 78.5v1h1v-1h-1Zm-38.75 0v-1h-1v1h1Zm0 38.75h-1v1h1v-1Zm38.75 0h1v-1h-1v1Zm0 38.75v1h1v-1h-1ZM0 156h-1v1h1v-1ZM0 39.75v-1h-1v1h1Zm77.5 0h1v-1h-1v1Zm0 38.75v-1H38.75v2H77.5v-1Zm-38.75 0h-1v38.75h2V78.5h-1Zm0 38.75v1H77.5v-2H38.75v1Zm38.75 0h-1V156h2v-38.75h-1Zm0 38.75v-1H0v2h77.5v-1ZM0 156h1V39.75h-2V156h1ZM0 39.75v1h77.5v-2H0v1Zm77.5 0h-1V78.5h2V39.75h-1Z"
      mask="url(#a)"
    />
    <mask
      id="b"
      width={80}
      height={119}
      x={76.5}
      y={0}
      fill="#000"
      maskUnits="userSpaceOnUse"
    >
      <path fill="#fff" d="M76.5 0h80v119h-80z" />
      <path d="M155 117.25H77.5V78.5h38.75V39.75H77.5V1H155v116.25Z" />
    </mask>
    <path
      fill="#C778DD"
      d="M155 117.25v1h1v-1h-1Zm-77.5 0h-1v1h1v-1Zm0-38.75v-1h-1v1h1Zm38.75 0v1h1v-1h-1Zm0-38.75h1v-1h-1v1Zm-38.75 0h-1v1h1v-1ZM77.5 1V0h-1v1h1ZM155 1h1V0h-1v1Zm0 116.25v-1H77.5v2H155v-1Zm-77.5 0h1V78.5h-2v38.75h1Zm0-38.75v1h38.75v-2H77.5v1Zm38.75 0h1V39.75h-2V78.5h1Zm0-38.75v-1H77.5v2h38.75v-1Zm-38.75 0h1V1h-2v38.75h1ZM77.5 1v1H155V0H77.5v1ZM155 1h-1v116.25h2V1h-1Z"
      mask="url(#b)"
    />
  </svg>
);
export default HeroFigure;
