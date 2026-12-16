import { TabNav } from "@radix-ui/themes";
import { NavLink, useLocation } from "react-router-dom";

type LinkGroupProps = {
  items: Array<{
    label: string;
    to: string;
    match?: string;
  }>;
};

export const LinkGroup = ({ items }: LinkGroupProps) => {
  const { pathname } = useLocation();

  return (
    <TabNav.Root>
      {items.map((item) => {
        const basePath = item.match ?? item.to.split("?")[0];
        const isActive = pathname.includes(basePath);

        return (
          <TabNav.Link active={isActive} asChild key={item.to}>
            <NavLink replace to={item.to}>
              {item.label}
            </NavLink>
          </TabNav.Link>
        );
      })}
    </TabNav.Root>
  );
};
