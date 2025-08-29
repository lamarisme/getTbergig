import React from 'react';
import {
  Box,
  Text,
  Button,
  VStack,
  useColorModeValue,
} from '@chakra-ui/react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          p="8"
          borderRadius="xl"
          bg={useColorModeValue('red.50', 'red.900')}
          border="1px"
          borderColor={useColorModeValue('red.200', 'red.600')}
          textAlign="center"
          m="4"
        >
          <VStack spacing="4">
            <Text fontSize="xl" fontWeight="bold" color={useColorModeValue('red.600', 'red.200')}>
              Something went wrong
            </Text>
            <Text color={useColorModeValue('red.600', 'red.200')}>
              {this.state.error?.message || 'An unexpected error occurred'}
            </Text>
            <Button
              colorScheme="red"
              variant="outline"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </Button>
          </VStack>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;