// 'use client';

// import { useEffect, useState } from 'react';
// import { usePathname } from 'next/navigation';
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import "./globals.css";
// import AnimatedBackground from "../components/AnimatedBackground";
// import Navbar from "../components/Navbar";
// import PerformanceMonitor from "../components/PerformanceMonitor";
// import ErrorBoundary from "../components/ErrorBoundary";
// import { LoadingProvider, useLoading } from "../contexts/LoadingContext";
// import GlobalLoader from "../components/GlobalLoader";

// const queryClient = new QueryClient();

// const LayoutContent = ({ children }: { children: React.ReactNode }) => {
//   const pathname = usePathname();
//   const hideNavbarPages = ['/', '/login', '/register'];
//   const showNavbar = pathname ? !hideNavbarPages.includes(pathname) : false;

//   return (
//     <>
//       <AnimatedBackground />
//       {showNavbar && <Navbar />}
//       <main className="min-h-screen relative">
//         {children}
//       </main>
//       <GlobalLoader />
//     </>
//   );
// };


// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

//   return (
//     <html lang="en">
//       <head>
//         <link rel="preconnect" href="https://fonts.googleapis.com" />
//         <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
//         <link
//           href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
//           rel="stylesheet"
//         />
//       </head>
//       <body className="antialiased">
//         <QueryClientProvider client={queryClient}>
//           <LoadingProvider>
//             <ErrorBoundary>
//               <LayoutContent>{children}</LayoutContent>
//             </ErrorBoundary>
//             <PerformanceMonitor />
//             <ToastContainer
//               position="top-right"
//               autoClose={5000}
//               hideProgressBar={false}
//               newestOnTop={false}
//               closeOnClick
//               rtl={false}
//               pauseOnFocusLoss
//               draggable
//               pauseOnHover
//               theme="dark"
//             />
//           </LoadingProvider>
//         </QueryClientProvider>
//       </body>
//     </html>
//   );
// }

'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";
import AnimatedBackground from "../components/AnimatedBackground";
import Navbar from "../components/Navbar";
import PerformanceMonitor from "../components/PerformanceMonitor";
import ErrorBoundary from "../components/ErrorBoundary";
import { LoadingProvider, useLoading } from "../contexts/LoadingContext";
import GlobalLoader from "../components/GlobalLoader";

const queryClient = new QueryClient();

const LayoutContent = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const hideNavbarPages = ['/', '/login', '/register'];
  const showNavbar = pathname ? !hideNavbarPages.includes(pathname) : false;

  return (
    <>
      <AnimatedBackground />
      {showNavbar && <Navbar />}
      <main className="min-h-screen relative">
        {children}
      </main>
      <GlobalLoader />
    </>
  );
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <QueryClientProvider client={queryClient}>
          <LoadingProvider>
            <ErrorBoundary>
              <LayoutContent>{children}</LayoutContent>
            </ErrorBoundary>
            <PerformanceMonitor />
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="dark"
            />
          </LoadingProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}