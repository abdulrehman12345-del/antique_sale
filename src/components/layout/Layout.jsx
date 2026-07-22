import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#4A2C2A',
            color: '#F8F5EE',
            fontFamily: 'Inter, sans-serif',
            borderRadius: '12px',
            padding: '16px 20px',
            fontSize: '14px'
          },
          success: {
            iconTheme: {
              primary: '#C9A227',
              secondary: '#F8F5EE'
            }
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#F8F5EE'
            }
          }
        }}
      />
      <Navbar />
      <main className="flex-1 pt-16 lg:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
