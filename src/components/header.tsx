import type {FC, PropsWithChildren} from "react";

// Components
import Logo from "../icons/logo";

const NavItem: FC<PropsWithChildren<{href?: string}>> = ({href, children}) => (
  <a href={href} className="font-medium hover:underline">
    <span className="text-primary">#</span>
    {children}
  </a>
);

export default function Header() {
  return (
    <header>
      <div className="flex items-center justify-between py-6">
        <span className="flex items-center gap-2">
          <Logo width={16} height={16} className="text-white" />
          <h4 className="font-bold">Baldassare</h4>
        </span>
        <nav>
          <ul className="flex items-center gap-6 text-white">
            <li>
              <NavItem href={"#"}>home</NavItem>
            </li>
            <li>
              <NavItem href={"#"}>works</NavItem>
            </li>
            <li>
              <NavItem href={"#"}>about-me</NavItem>
            </li>
            <li>
              <NavItem href={"#"}>contacts</NavItem>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
