
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Experience from './components/Experience';
import TrustBar from './components/TrustBar';
import ServiceGrid from './components/ServiceGrid';
import ProcessSection from './components/ProcessSection';
import SocialProof from './components/SocialProof';
import GallerySlider from './components/GallerySlider';
import FAQ from './components/FAQ';
import LeadMagnet from './components/LeadMagnet';
import LegacyFund from './components/LegacyFund';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import CVModal from './components/CVModal';
import Chatbot from './components/Chatbot';
import BlogModal from './components/BlogModal';
import BlogSection from './components/BlogSection';
import AdminAuthModal from './components/AdminAuthModal';
import Dashboard from './components/Dashboard';
import { ModalType, BlogPost, User } from './types';

const App: React.FC = () => {
  const [modal, setModal] = useState<ModalType>(ModalType.NONE);
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);

  const isAdmin = !!currentUser;

  const openQuote = () => setModal(ModalType.QUOTE);
  const openAudit = () => setModal(ModalType.AUDIT);
  const openCV = () => setModal(ModalType.CV);
  const closeModal = () => setModal(ModalType.NONE);

  const openBlog = () => setIsBlogModalOpen(true);
  const closeBlog = () => setIsBlogModalOpen(false);

  const openAdminAuth = () => setIsAdminAuthModalOpen(true);
  const closeAdminAuth = () => setIsAdminAuthModalOpen(false);

  const handleBlogPostSubmit = (title: string, content: string) => {
    const newPost: BlogPost = {
      id: new Date().toISOString(),
      title,
      content,
    };
    setPosts([newPost, ...posts]);
  };

  const handleSignup = (email: string, pass: string) => {
    const newUser: User = {
      id: new Date().toISOString(),
      email,
      password_hash: pass, // In a real app, hash this password
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    closeAdminAuth();
    setShowDashboard(true);
  };

  const handleLogin = (email: string, pass: string) => {
    const user = users.find(u => u.email === email && u.password_hash === pass);
    if (user) {
      setCurrentUser(user);
      closeAdminAuth();
      setShowDashboard(true);
    } else {
      alert('Invalid credentials');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setShowDashboard(false);
  };

  return (
    <div className="relative min-h-screen">
      <Header 
        onOpenQuote={openQuote} 
        onOpenBlog={openBlog} 
        onOpenAdminAuth={openAdminAuth}
        onLogout={handleLogout}
        isAdmin={isAdmin}
        currentUser={currentUser}
        setShowDashboard={setShowDashboard}
      />
      
      <main>
        {showDashboard && currentUser ? (
          <Dashboard user={currentUser} onLogout={handleLogout} />
        ) : (
          <>
            <Hero onOpenQuote={openQuote} />
            <TrustBar />
            <AboutUs onOpenCV={openCV} />
            <Experience />
            <ServiceGrid />
            <ProcessSection />
            <BlogSection posts={posts} />
            <LegacyFund />
            <SocialProof />
            <GallerySlider />
            <FAQ />
            <LeadMagnet onOpenAudit={openAudit} />
            <Contact />
          </>
        )}
      </main>

      <Footer />
      
      <Chatbot />

      {modal === ModalType.QUOTE || modal === ModalType.AUDIT ? (
        <QuoteModal type={modal} onClose={closeModal} />
      ) : modal === ModalType.CV ? (
        <CVModal onClose={closeModal} />
      ) : null}

      {isBlogModalOpen && (
        <BlogModal onClose={closeBlog} onSubmit={handleBlogPostSubmit} />
      )}

      {isAdminAuthModalOpen && (
        <AdminAuthModal 
          onClose={closeAdminAuth} 
          onLogin={handleLogin}
          onSignup={handleSignup}
        />
      )}
    </div>
  );
};

export default App;
