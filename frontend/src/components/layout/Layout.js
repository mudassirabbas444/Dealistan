import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import NotificationContainer from '../common/NotificationContainer';
import PageTransition from '../common/PageTransition';

const Layout = () => {
  return (
    <div className='min-h-screen flex flex-col bg-gray-50 dark:bg-slate-900 transition-colors duration-700'>
      <Header />

      <main className='flex-1'>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      <Footer />
      <NotificationContainer />
    </div>
  );
};

export default Layout;
