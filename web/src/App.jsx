import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout.jsx';
import { Spinner } from './components/ui/QueryState.jsx';
import { AdminLayout } from './admin/components/AdminLayout.jsx';
import { ProtectedRoute } from './admin/components/ProtectedRoute.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const PestsList = lazy(() => import('./pages/PestsList.jsx'));
const PestDetail = lazy(() => import('./pages/PestDetail.jsx'));
const ServicesList = lazy(() => import('./pages/ServicesList.jsx'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'));
const LocationsList = lazy(() => import('./pages/LocationsList.jsx'));
const LocationDetail = lazy(() => import('./pages/LocationDetail.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const OurProcess = lazy(() => import('./pages/OurProcess.jsx'));
const Amc = lazy(() => import('./pages/Amc.jsx'));
const Careers = lazy(() => import('./pages/Careers.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const BookASurvey = lazy(() => import('./pages/BookASurvey.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

const AdminLogin = lazy(() => import('./admin/pages/Login.jsx'));
const AdminDashboard = lazy(() => import('./admin/pages/Dashboard.jsx'));
const AdminLeads = lazy(() => import('./admin/pages/LeadsAdmin.jsx'));
const AdminCareers = lazy(() => import('./admin/pages/CareersAdmin.jsx'));
const AdminPests = lazy(() => import('./admin/pages/Pests.jsx'));
const AdminServices = lazy(() => import('./admin/pages/Services.jsx'));
const AdminLocations = lazy(() => import('./admin/pages/Locations.jsx'));
const AdminBlog = lazy(() => import('./admin/pages/Blog.jsx'));
const AdminFaqs = lazy(() => import('./admin/pages/Faqs.jsx'));
const AdminTestimonials = lazy(() => import('./admin/pages/Testimonials.jsx'));
const AdminBanners = lazy(() => import('./admin/pages/Banners.jsx'));
const AdminGallery = lazy(() => import('./admin/pages/Gallery.jsx'));
const AdminStats = lazy(() => import('./admin/pages/Stats.jsx'));
const AdminPages = lazy(() => import('./admin/pages/Pages.jsx'));
const AdminMenus = lazy(() => import('./admin/pages/MenusAdmin.jsx'));
const AdminMedia = lazy(() => import('./admin/pages/MediaLibrary.jsx'));
const AdminSettings = lazy(() => import('./admin/pages/SiteSettings.jsx'));
const AdminUsers = lazy(() => import('./admin/pages/Users.jsx'));

export default function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />

            <Route element={<ProtectedRoute roles={['SUPER_ADMIN', 'SALES']} />}>
              <Route path="leads" element={<AdminLeads />} />
              <Route path="careers" element={<AdminCareers />} />
            </Route>

            <Route element={<ProtectedRoute roles={['SUPER_ADMIN', 'EDITOR']} />}>
              <Route path="pests" element={<AdminPests />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="locations" element={<AdminLocations />} />
              <Route path="blog" element={<AdminBlog />} />
              <Route path="faqs" element={<AdminFaqs />} />
              <Route path="testimonials" element={<AdminTestimonials />} />
              <Route path="banners" element={<AdminBanners />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="stats" element={<AdminStats />} />
              <Route path="pages" element={<AdminPages />} />
              <Route path="menus" element={<AdminMenus />} />
              <Route path="media" element={<AdminMedia />} />
            </Route>

            <Route element={<ProtectedRoute roles={['SUPER_ADMIN']} />}>
              <Route path="settings" element={<AdminSettings />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>
          </Route>
        </Route>

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/pests" element={<PestsList />} />
          <Route path="/pests/:slug" element={<PestDetail />} />
          <Route path="/services" element={<ServicesList />} />
          <Route path="/services/residential" element={<ServicesList />} />
          <Route path="/services/commercial" element={<ServicesList />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/locations" element={<LocationsList />} />
          <Route path="/locations/:slug" element={<LocationDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-process" element={<OurProcess />} />
          <Route path="/amc" element={<Amc />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-a-survey" element={<BookASurvey />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
