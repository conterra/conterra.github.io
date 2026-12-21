import { Button, Heading, Text, VStack } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

export const PageNotFound = () => (
    <VStack className="page-content__container" spacing={4} py={16} px={6} textAlign="center">
        <Heading as="h1" size="lg" color="#005587">Seite nicht gefunden</Heading>
        <Text>Die aufgerufene Seite existiert nicht oder wurde verschoben.</Text>
        <Button as={RouterLink} to="/about" colorScheme="primary">Zur Startseite</Button>
    </VStack>
);
