// app/layout.js (Server Component)
export const metadata = {
  title: "Zabihaty",
  description: "Your All Around Shop in one Go",
};

// Import the RootLayout@/app/layout.clientient-side layout component
import RootLayout from '@/app/layout.client'; // Adjust path if needed
import { AuthProvider } from './auth/context/AuthContext';
export default function layout({ children }) {
  return (
    <AuthProvider>
      <RootLayout>{children}</RootLayout>
    </AuthProvider>
  );
}
