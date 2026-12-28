import { MotionConfig } from 'framer-motion';
import { canReview } from './lib/roles';
import React, { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ReportsProvider } from './context/ReportsContext';
import { Toaster } from 'react-hot-toast';
import PageMeta from './components/layout/PageMeta';
import Header from './components/layout/Header';
import OfflineBanner from './components/layout/OfflineBanner';
import Footer from './components/layout/Footer';
import NotFound from './components/layout/NotFound';
import LandingPage from './components/home/LandingPage';
import AuthPage from './components/auth/AuthPage';
const UserDashboard = lazy(() => import('./components/dashboard/UserDashboard'));
const VerifierDashboard = lazy(() => import('./components/dashboard/VerifierDashboard'));
const AdvancedUploadForm = lazy(() => import('./components/upload/AdvancedUploadForm'));
const CommunityFeed = lazy(() => import('./components/community/CommunityFeed'));
const VerificationPanel = lazy(() => import('./components/verification/VerificationPanelSimple'));
const UpdatesPanel = lazy(() => import('./components/updates/UpdatesPanel'));
const InteractiveMap = lazy(() => import('./components/map/InteractiveMap'));
const AnalyticsPanel = lazy(() => import('./components/analytics/AnalyticsPanel'));
const SocialMediaFeed = lazy(() => import('./components/analytics/SocialMediaFeed'));
const LeaderboardPanel = lazy(() => import('./components/gamification/LeaderboardPanel'));
import MultilingualChatbot from './components/chat/MultilingualChatbot';
import WhatsAppHelp from './components/help/WhatsAppHelp';
import TwilioDisasterCall from './components/help/TwilioDisasterCall';
import EvacuationAdvisor from './components/help/EvacuationAdvisor';
const CommunityDashboard = lazy(() => import('./components/verification/CommunityDashboard'));
const WeatherAdvisoryBanner = lazy(() => import('./components/home/WeatherAdvisoryBanner'));
const EmergencyContactDirectory = lazy(() => import('./components/help/EmergencyContactDirectory'));
const ReliefCampTracker = lazy(() => import('./components/help/ReliefCampTracker'));
const DisasterGuides = lazy(() => import('./components/help/DisasterGuides'));
const VolunteerDispatch = lazy(() => import('./components/community/VolunteerDispatch'));


const ReviewerRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  return (
    <ProtectedRoute>
      {canReview(user) ? <>{children}</> : (
        <div className="mx-auto max-w-md px-4 py-24 text-center">
          <h1 className="text-2xl font-bold text-ocean-900">This page is for reviewers</h1>
          <p className="mt-2 text-sand-800">Validators and approved verifiers can review reports.</p>
          <Link to="/dashboard" className="btn-primary mt-6">Back to your dashboard</Link>
        </div>
      )}
    </ProtectedRoute>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your CoastGuard experience...</p>
        </div>
      </div>
    );
  }
  
  return isAuthenticated ? <>{children}</> : <Navigate to="/auth" replace state={{ from: location.pathname + location.search }} />;
};

const AppRoutes: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <div className="min-h-screen relative">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-ocean-800">
        Skip to content
      </a>
      <PageMeta />
      <Header />
      <OfflineBanner />
      
      {/* Floating Action Buttons */}
      {isAuthenticated && (
        <>
          {/* Left Side - Help/Support Icons */}
          <div className="fixed bottom-6 left-6 flex flex-col space-y-4 z-40">
            <WhatsAppHelp />
            {/* AI Disaster Call – available for all logged-in users */}
            <TwilioDisasterCall />
            {/* AI Evacuation Route Advisor */}
            <EvacuationAdvisor />
          </div>
          
          {/* Right Side - Chatbot */}
          <div className="fixed bottom-6 right-6 flex flex-col space-y-4 z-40">
            <MultilingualChatbot 
              isOpen={showChatbot} 
              onToggle={() => setShowChatbot(!showChatbot)} 
            />
          </div>
        </>
      )}
      
      <main id="main" tabIndex={-1}>
      <Suspense fallback={<p role="status" className="py-24 text-center text-ocean-700">Loading page…</p>}>
      <Routes>
        <Route 
          path="/" 
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LandingPage />} 
        />
        <Route path="/auth" element={<AuthPage />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              {user?.role === 'verifier_protector' ? <VerifierDashboard /> : 
               user?.role === 'community_validator' ? <CommunityDashboard /> : <UserDashboard />}
            </ProtectedRoute>
          } 
        />
        <Route path="/verifier-dashboard" element={<Navigate to="/dashboard" replace />} />
        <Route path="/community-dashboard" element={<Navigate to="/dashboard" replace />} />
        <Route 
          path="/upload" 
          element={
            <ProtectedRoute>
              <AdvancedUploadForm />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/community" 
          element={
            <ProtectedRoute>
              <CommunityFeed />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/verify" 
          element={
            <ReviewerRoute>
              <VerificationPanel />
            </ReviewerRoute>
          } 
        />
        <Route 
          path="/updates" 
          element={
            <ProtectedRoute>
              <UpdatesPanel />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/map" 
          element={
            <ProtectedRoute>
              <InteractiveMap />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/analytics" 
          element={
            <ProtectedRoute>
              <AnalyticsPanel />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/social" 
          element={
            <ProtectedRoute>
              <SocialMediaFeed />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/leaderboard" 
          element={
            <ProtectedRoute>
              <LeaderboardPanel />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/weather" 
          element={
            <ProtectedRoute>
              <div className="max-w-7xl mx-auto px-4 py-6">
                <WeatherAdvisoryBanner />
              </div>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/emergency-contacts" 
          element={
            <ProtectedRoute>
              <div className="max-w-7xl mx-auto px-4 py-6">
                <EmergencyContactDirectory />
              </div>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/shelters" 
          element={
            <ProtectedRoute>
              <div className="max-w-7xl mx-auto px-4 py-6">
                <ReliefCampTracker />
              </div>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/guides" 
          element={
            <ProtectedRoute>
              <div className="max-w-7xl mx-auto px-4 py-6">
                <DisasterGuides />
              </div>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/volunteers" 
          element={
            <ProtectedRoute>
              <div className="max-w-7xl mx-auto px-4 py-6">
                <VolunteerDispatch />
              </div>
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<NotFound />} />

      </Routes>
      </Suspense>
      </main>
      
      {/* Footer - Always visible */}
      <Footer />
      
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  );
};

function App() {
  return (
    <Router>
      <MotionConfig reducedMotion="user">
      <AuthProvider>
        <ReportsProvider>
          <AppRoutes />
        </ReportsProvider>
      </AuthProvider>
      </MotionConfig>
    </Router>
  );
}

export default App;