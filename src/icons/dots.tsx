import type * as React from "react";
import type {IconProps} from "./props";

const SvgComponent: React.FC<IconProps> = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={84}
    height={84}
    fill="none"
    {...props}
  >
    <title>Dots</title>
    <circle cx={2} cy={2} r={2} fill="#ABB2BF" />
    <circle cx={22} cy={2} r={2} fill="#ABB2BF" />
    <circle cx={42} cy={2} r={2} fill="#ABB2BF" />
    <circle cx={62} cy={2} r={2} fill="#ABB2BF" />
    <circle cx={82} cy={2} r={2} fill="#ABB2BF" />
    <circle cx={2} cy={22} r={2} fill="#ABB2BF" />
    <circle cx={22} cy={22} r={2} fill="#ABB2BF" />
    <circle cx={42} cy={22} r={2} fill="#ABB2BF" />
    <circle cx={62} cy={22} r={2} fill="#ABB2BF" />
    <circle cx={82} cy={22} r={2} fill="#ABB2BF" />
    <circle cx={2} cy={42} r={2} fill="#ABB2BF" />
    <circle cx={22} cy={42} r={2} fill="#ABB2BF" />
    <circle cx={42} cy={42} r={2} fill="#ABB2BF" />
    <circle cx={62} cy={42} r={2} fill="#ABB2BF" />
    <circle cx={82} cy={42} r={2} fill="#ABB2BF" />
    <circle cx={2} cy={62} r={2} fill="#ABB2BF" />
    <circle cx={22} cy={62} r={2} fill="#ABB2BF" />
    <circle cx={42} cy={62} r={2} fill="#ABB2BF" />
    <circle cx={62} cy={62} r={2} fill="#ABB2BF" />
    <circle cx={82} cy={62} r={2} fill="#ABB2BF" />
    <circle cx={2} cy={82} r={2} fill="#ABB2BF" />
    <circle cx={22} cy={82} r={2} fill="#ABB2BF" />
    <circle cx={42} cy={82} r={2} fill="#ABB2BF" />
    <circle cx={62} cy={82} r={2} fill="#ABB2BF" />
    <circle cx={82} cy={82} r={2} fill="#ABB2BF" />
  </svg>
);
export default SvgComponent;
