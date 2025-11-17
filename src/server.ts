// Import from external package
import { getDefaultIntegrations, init as nodeInit } from 'external-package';

// Re-export everything from external package
export * from 'external-package';

// Some named exports
export const ErrorBoundary = () => {
  return 'ErrorBoundary';
};

export function init() {
  return nodeInit();
}

// Re-export from common
export * from './common';

export { wrapApiHandlerWithSentry } from './common';

