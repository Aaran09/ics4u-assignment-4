import { Box, Container, Flex, Section } from "@radix-ui/themes";
import { Outlet } from "react-router-dom";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";

export const MainLayout = () => {
  return (
    <Container size="4">
      <Flex direction="column" minHeight="100vh">
        <Header />
        <Box asChild flexGrow="1">
          <main>
            <Section size="1">
              <Flex direction="column" gap="5">
                <Outlet />
              </Flex>
            </Section>
          </main>
        </Box>
        <Footer />
      </Flex>
    </Container>
  );
};
