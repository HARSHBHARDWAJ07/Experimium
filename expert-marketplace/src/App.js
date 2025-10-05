import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Import shared components
import Navigation from './shared/ui/Navigation';
import Footer from './shared/ui/Footer';
import ErrorBoundary from './shared/ui/ErrorBoundary';

// Import feature pages
import HomePage from './features/home/HomePage';
import SearchResults from './features/search/SearchResults';
import ExpertProfile from './features/profile/ExpertProfile';
import BookingFlow from './features/booking/BookingFlow';
import SeekerDashboard from './features/dashboard/SeekerDashboard';
import ExpertDashboard from './features/dashboard/ExpertDashboard';
import HowItWorks from './features/HowItWorks.jsx';
import SuccessStories from './features/SuccessStories.jsx';

// Import authentication components
import LoginForm from './features/auth/LoginForm';
import SignUpForm from './features/auth/SignUpForm';
import ForgotPassword from './features/auth/ForgotPassword';
import ProtectedRoute from './features/auth/ProtectedRoute';

// Import settings pages
import ProfileSettings from './features/settings/ProfileSettings';
import NotificationSettings from './features/settings/NotificationSettings';
import PrivacySettings from './features/settings/PrivacySettings';
import PaymentMethods from './features/settings/PaymentMethods';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-neutral font-body">
        <ErrorBoundary>
          <Navigation />
          <main className="min-h-screen">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/experts" element={React.createElement(require('./features/experts/Experts.jsx').default)} />
              <Route path="/expert/:id" element={<ExpertProfile />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/success-stories" element={<SuccessStories />} />
              <Route path="/about" element={React.createElement(require('./features/about/About.jsx').default)} />
              <Route path="/careers" element={React.createElement(require('./features/careers/Careers.jsx').default)} />
              <Route path="/pricing" element={React.createElement(require('./features/pricing/Pricing.jsx').default)} />
              <Route path="/help" element={React.createElement(require('./features/help/Help.jsx').default)} />
              <Route path="/contact" element={React.createElement(require('./features/contact/Contact.jsx').default)} />
              <Route path="/apply" element={React.createElement(require('./features/apply/Apply.jsx').default)} />
              <Route path="/resources" element={React.createElement(require('./features/resources/Resources.jsx').default)} />
              <Route path="/guidelines" element={React.createElement(require('./features/guidelines/Guidelines.jsx').default)} />
              
              {/* Authentication Routes */}
              <Route path="/login" element={<LoginForm />} />
              <Route path="/signup" element={<SignUpForm />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              
              {/* Protected Routes - Seeker */}
              <Route 
                path="/booking" 
                element={
                  <ProtectedRoute>
                    <BookingFlow />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <SeekerDashboard />
                  </ProtectedRoute>
                } 
              />
              
              {/* Protected Routes - Expert */}
              <Route 
                path="/expert-dashboard" 
                element={
             
                    <ExpertDashboard />
                  
                } 
              />
              
              {/* Settings Routes */}
              <Route 
                path="/settings/profile" 
                element={
                  <ProtectedRoute>
                    <ProfileSettings />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/settings/notifications" 
                element={
                  <ProtectedRoute>
                    <NotificationSettings />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/settings/privacy" 
                element={
                  <ProtectedRoute>
                    <PrivacySettings />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/settings/payment-methods" 
                element={
                  <ProtectedRoute>
                    <PaymentMethods />
                  </ProtectedRoute>
                } 
              />
              
              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </ErrorBoundary>
      </div>
    </QueryClientProvider>
  );
}

// Simple 404 component
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-4xl font-display font-bold text-deep-navy mb-4">
        404 - Page Not Found
      </h1>
      <p className="text-gray-600 mb-8">
        The page you're looking for doesn't exist.
      </p>
      <a 
        href="/" 
        className="btn-primary"
      >
        Return Home
      </a>
    </div>
  </div>
);

export default App;
