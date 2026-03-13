import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata = {
  title: 'DiscordDB — Database for Discord Bots',
  description: 'Simple, fast, serverless database API for Discord bots',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#111118',
              color: '#E2E8F0',
              border: '1px solid #1E1E2E',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#3B82F6', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#EF4444', secondary: '#fff' },
            },
          }}
        />
      </body>
    </html>
  );
}
