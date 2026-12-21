import { Box, Flex, Image, LinkBox, LinkOverlay, Text } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom';

export const NavigationBar = () => {
    return (
        <Flex>
            <Box px={4} as="header" position="fixed" w="100%" zIndex="200" backgroundColor="white" borderBottom="2px solid #005587">
                <Flex h={16} alignItems={'center'} justifyContent={'center'} position="relative">
                    <LinkBox position="absolute" left={0} top={0} bottom={0} display="flex" alignItems="center">
                        <Box>
                            <LinkOverlay as={RouterLink} to="/about" aria-label="Zur Startseite">
                                <Image src='/assets/Logo_con-terra_RGB_600px.png' alt="con terra" w="auto" h={{ base: "16px", md: "32px" }}/>
                            </LinkOverlay>
                        </Box>
                    </LinkBox>
                    <Text fontWeight={500} fontSize={{ base: "lg", md: "2xl" }} textAlign="center">Community</Text>
                </Flex>
            </Box>
        </Flex>
    )
}
