import { Box, Flex, HStack, Icon, Link } from '@chakra-ui/react';
import { MdMailOutline, MdOpenInNew } from 'react-icons/md';
import config from '../../config.json';

const FOOTER_HEIGHT = '48px';

export const Footer = () => (
    <>
        {/* Spacer, so the fixed footer never covers the end of the page content */}
        <Box h={FOOTER_HEIGHT} aria-hidden="true" />
        <Flex
            as="footer"
            position="fixed"
            bottom={0}
            left={0}
            w="100%"
            h={FOOTER_HEIGHT}
            zIndex="200"
            justifyContent="center"
            alignItems="center"
            backgroundColor="white"
            borderTop="1px solid"
            borderColor="gray.200"
            fontSize="sm"
        >
            <HStack spacing={6}>
                {config.Footer.links.map((link) => (
                    <Link
                        key={link.text}
                        href={link.link}
                        isExternal={link.isExternal}
                        color="#005587"
                        display="inline-flex"
                        alignItems="center"
                    >
                        <Icon as={link.isMailto ? MdMailOutline : MdOpenInNew} mr={1} />
                        {link.text}
                    </Link>
                ))}
            </HStack>
        </Flex>
    </>
);
