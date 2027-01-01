import { GITHUB_URL, ICON_SIZE, LINKEDIN_URL } from "@ics4u-assignment-04/constants";
import { Box, Flex, Link, Text } from "@radix-ui/themes";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const linkStyle = { alignItems: "center", display: "flex", gap: "8px" };

export const Footer = () => {
  return (
    <Box p="5" style={{ borderTop: "1px solid var(--gray-6)" }} width="100%">
      <Flex align="center" justify="between">
        <Text color="gray" size="2">
          Built with React, Vite, Radix UI and React Router
        </Text>
        <Flex align="center" gap="4">
          <Link href={GITHUB_URL} rel="noreferrer" style={linkStyle} target="_blank">
            <FaGithub size={ICON_SIZE} />
            GitHub
          </Link>
          <Link href={LINKEDIN_URL} rel="noreferrer" style={linkStyle} target="_blank">
            <FaLinkedin size={ICON_SIZE} />
            LinkedIn
          </Link>
        </Flex>
      </Flex>
    </Box>
  );
};
