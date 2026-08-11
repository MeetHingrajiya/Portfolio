import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { BookingModal } from './components/BookingModal';
import { Notification } from './components/Notification';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  impact: string;
  features: string[];
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  completedDate: string;
}

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [notification, setNotification] = useState<{
    isOpen: boolean;
    message: string;
    type: 'success' | 'error';
  }>({
    isOpen: false,
    message: '',
    type: 'success',
  });

  const handleShowNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({
      isOpen: true,
      message,
      type,
    });
  };

  const handleCloseNotification = () => {
    setNotification((prev) => ({ ...prev, isOpen: false }));
  };

  const handleViewWorkClick = () => {
    const element = document.querySelector('#projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] font-sans selection:bg-violet-500/30 selection:text-white overflow-x-hidden scroll-smooth">
      {/* Navbar */}
      <Navbar onHireMeClick={() => setIsBookingOpen(true)} />

      {/* Hero Section */}
      <Hero
        onBookCallClick={() => setIsBookingOpen(true)}
        onViewWorkClick={handleViewWorkClick}
      />

      {/* Services Section */}
      <Services onHireMeClick={() => setIsBookingOpen(true)} />

      {/* Featured Projects Section */}
      <Portfolio onProjectSelect={(proj) => setSelectedProject(proj)} />

      {/* Testimonials & Stats Section */}
      <Testimonials />

      {/* Contact Section */}
      <Contact
        onBookCallClick={() => setIsBookingOpen(true)}
        onSuccess={(msg) => handleShowNotification(msg, 'success')}
      />

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onSuccess={(msg) => handleShowNotification(msg, 'success')}
      />

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Toast Notification */}
      <Notification
        isOpen={notification.isOpen}
        message={notification.message}
        type={notification.type}
        onClose={handleCloseNotification}
      />
    </div>
  );
}

export default App;
