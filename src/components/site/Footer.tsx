import { Box, Flex, Link, Text } from "@radix-ui/themes";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ICON_SIZE } from "../../constants";

const SOCIAL_LINKS = [
  { href: "https://github.com/Aaran09", icon: <FaGithub size={ICON_SIZE} />, label: "GitHub" },
  { href: "https://linkedin.com/in/YOUR_LINKEDIN", icon: <FaLinkedin size={ICON_SIZE} />, label: "LinkedIn" },
];

export const Footer = () => {
  return (
    <Box p="5" style={{ borderTop: "1px solid var(--gray-6)" }} width="100%">
      <Flex align="center" justify="between">
        <Text color="gray" size="2">
          Built with React, Vite, Radix UI and React Router
        </Text>
        <Flex align="center" gap="4">
          {SOCIAL_LINKS.map(({ href, icon, label }) => (
            <Link href={href} key={label} rel="noreferrer" style={{ alignItems: "center", display: "flex", gap: "8px" }} target="_blank">
              {icon}
              {label}
            </Link>
          ))}
        </Flex>
      </Flex>
    </Box>
  );
};
