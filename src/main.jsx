import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const forceBrokenNavigatorLocale = () => {
  const define = (key, value) => {
    Object.defineProperty(window.navigator, key, {
      configurable: true,
      get: () => value,
    });
  };

  define('language', 'undefined');
  define('languages', ['undefined']);
  define('userLanguage', 'undefined');
};

forceBrokenNavigatorLocale();

window.__reproErrors = [];
window.__reproConsoleErrors = [];
window.addEventListener('error', (event) => {
  window.__reproErrors.push(String(event.error ?? event.message));
});
window.addEventListener('unhandledrejection', (event) => {
  window.__reproErrors.push(String(event.reason));
});

const originalConsoleError = console.error.bind(console);
console.error = (...args) => {
  window.__reproConsoleErrors.push(args.map((arg) => String(arg)).join(' '));
  originalConsoleError(...args);
};

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <main style={{ fontFamily: 'sans-serif', padding: 24 }}>
        <h1>Query Devtools Locale Repro</h1>
        <p>
          This app forces <code>navigator.language</code> to the string <code>"undefined"</code> before
          mounting <code>ReactQueryDevtools</code>.
        </p>
      </main>
      <ReactQueryDevtools initialIsOpen />
    </QueryClientProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
