import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import App from './App';
import { AuthProvider } from './store/AuthProvider';
import { ChatLiveProvider } from './chat/ChatLiveProvider';
import { PwaManager } from './pwa/PwaManager';
import './pwa/installEvent';
import './index.css';
import { ROUTER_BASENAME } from './config';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Never retry when rate limited: retrying only makes it worse.
      retry: (failureCount, error) => (error as { response?: { status?: number } })?.response?.status !== 429 && failureCount < 1,
      refetchOnWindowFocus: false,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename={ROUTER_BASENAME}>
        <AuthProvider>
          <PwaManager>
            <ChatLiveProvider>
              <App />
              <Toaster richColors position="top-center" />
            </ChatLiveProvider>
          </PwaManager>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
);
