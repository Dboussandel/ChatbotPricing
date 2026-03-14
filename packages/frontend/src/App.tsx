import React from "react";
import { Box, Container, Heading } from "@chakra-ui/react";
import Chat from "./presentation/components/Chat";

function App() {
  return (
    <Container maxW="container.md" py={8}>
      <Box textAlign="center" mb={8}>
        <Heading as="h1" size="xl" color="blue.600">
          Mini Chat Support
        </Heading>
      </Box>
      <Chat />
    </Container>
  );
}

export default App;
