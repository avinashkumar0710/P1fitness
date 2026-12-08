/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Analytics } from './components/Analytics';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActionControls } from './components/FloatingActionControls';
import { HomePage } from './pages/HomePage';
import { ProgramsPage } from './pages/ProgramsPage';
import { PlansPage } from './pages/PlansPage';
import { TrainersPage } from './pages/TrainersPage';
import { ProgressPage } from './pages/ProgressPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { TimingsPage } from './pages/TimingsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { GalleryPage } from './pages/GalleryPage';
import { LocationPage } from './pages/LocationPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { FaqPage } from './pages/FaqPage';
import { VotePage } from './pages/VotePage';
import { PAGE_ROUTES, parsePageFromPath, type PageId } from './types/navigation';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'P1 Fitness - Best Gym in Raipur | Amlihdih, New Rajendra Nagar',
  programs: 'Programs & Pricing | P1 Fitness - Best Gym in Raipur',
  plans: 'Membership Plans & Pricing | P1 Fitness - Best Gym in Raipur',
  trainers: 'Trainers & Coaches | P1 Fitness - Best Gym in Raipur',
  progress: 'Member Progress & Before / After | P1 Fitness - Best Gym in Raipur',
  challenges: 'Fitness Challenges & Leaderboard | P1 Fitness - Best Gym in Raipur',
  timings: 'Operating Hours & Timetable | P1 Fitness - Best Gym in Raipur',
  reviews: 'Ratings & Reviews | P1 Fitness - Best Gym in Raipur',
  gallery: 'Facility Gallery | P1 Fitness - Best Gym in Raipur',
  location: 'Location & Free Trial | P1 Fitness - Best Gym in Raipur',
  calculator: 'BMI & Calorie Calculator | P1 Fitness - Best Gym in Raipur',
  faq: 'FAQ - Memberships, Batches & Personal Training | P1 Fitness - Best Gym in Raipur',
  vote: 'Vote on Class Timings & Equipment Requests | P1 Fitness - Best Gym in Raipur',
};

const PAGE_DESCRIPTIONS: Record<PageId, string> = {
  home: 'P1 Fitness — 4.8-rated air-conditioned gym on Medishine Hospital Road, opposite Raipur Convent School, Amlihdih, New Rajendra Nagar, Raipur. Strength, cardio, personal training, Zumba, yoga and aerobics. Free trial.',
  programs: 'Training programs at P1 Fitness Raipur: strength & cardio, personal training, weight gain/loss, Zumba, yoga and aerobics. Bilingual Hindi & English coaching.',
  plans: 'Membership plans & pricing at P1 Fitness Raipur. Starting around ₹1,500/month. Free trial available. Confirm packages by phone.',
  trainers: 'Meet P1 Fitness Raipur\'s certified trainers. Bilingual Hindi & English coaching for strength, weight loss and personal training.',
  progress: 'Member progress and before/after transformations at P1 Fitness Raipur. Real results from real members.',
  challenges: 'Fitness challenges and leaderboards at P1 Fitness Raipur. Compete, stay consistent, win.',
  timings: 'P1 Fitness Raipur operating hours: Mon–Sat 6:00–11:00 AM and 5:00–10:30 PM. Sunday closed.',
  reviews: '4.8★ rated gym in Raipur. Read member reviews of P1 Fitness, Amlihdih, New Rajendra Nagar.',
  gallery: 'Photo gallery of P1 Fitness Raipur — air-conditioned workout floor, equipment and facilities.',
  location: 'P1 Fitness location: Medishine Hospital Road, opposite Raipur Convent School, Amlihdih, New Rajendra Nagar, Raipur. Book a free trial.',
  calculator: 'Free BMI & calorie calculator by P1 Fitness Raipur. Get your BMI, daily calories and a recommended program.',
  faq: 'FAQ: memberships, renewals, batch timings, personal training and free trials at P1 Fitness Raipur.',
  vote: 'Vote on class timings and equipment requests at P1 Fitness Raipur. Member feedback drives our schedule.',
};

const PAGE_KEYWORDS: Record<PageId, string> = {
  home: 'gym in Raipur, best gym Raipur, air conditioned gym Raipur, P1 Fitness, Amlihdih gym, New Rajendra Nagar gym',
  programs: 'gym programs Raipur, personal training Raipur, weight loss gym Raipur, Zumba Raipur, yoga Raipur',
  plans: 'gym membership Raipur, gym fees Raipur, affordable gym Raipur',
  trainers: 'personal trainer Raipur, gym trainer Raipur, certified trainer Raipur',
  progress: 'gym transformation Raipur, before after gym Raipur',
  challenges: 'fitness challenge Raipur, gym competition Raipur',
  timings: 'gym timings Raipur, gym hours Raipur, P1 Fitness timings',
  reviews: 'P1 Fitness reviews, gym reviews Raipur',
  gallery: 'P1 Fitness photos, gym interior Raipur',
  location: 'P1 Fitness location, gym near me Raipur, Amlihdih gym',
  calculator: 'BMI calculator, calorie calculator, TDEE calculator',
  faq: 'gym FAQ Raipur, membership questions Raipur',
  vote: 'gym feedback Raipur, equipment request Raipur',
};

function setMetaTag(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPage: PageId = parsePageFromPath(location.pathname);
  const [selectedProgram, setSelectedProgram] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };

    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Inject JSON-LD LocalBusiness schema with the real deployed origin.
  useEffect(() => {
    const origin = window.location.origin;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'HealthClub',
      name: 'P1 Fitness',
      description:
        'Air-conditioned gym in Amlihdih, New Rajendra Nagar, Raipur. Strength, cardio, personal training, Zumba, yoga and aerobics.',
      url: `${origin}/`,
      telephone: '+91 88198 11000',
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Medishine Hospital Road, opposite Raipur Convent School',
        addressLocality: 'Amlihdih, New Rajendra Nagar, Raipur',
        addressRegion: 'Chhattisgarh',
        postalCode: '492001',
        addressCountry: 'IN',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 21.2232457, longitude: 81.6655704 },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '06:00',
          closes: '11:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '17:00',
          closes: '22:30',
        },
      ],
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '172' },
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'p1-jsonld';
    script.textContent = JSON.stringify(schema);
    const prev = document.getElementById('p1-jsonld');
    if (prev) prev.remove();
    document.head.appendChild(script);
    return () => {
      document.getElementById('p1-jsonld')?.remove();
    };
  }, []);

  useEffect(() => {
    const title = PAGE_TITLES[currentPage];
    const description = PAGE_DESCRIPTIONS[currentPage];
    const keywords = PAGE_KEYWORDS[currentPage];
    const canonical = `${window.location.origin}${location.pathname}`;
    const ogImage = `${window.location.origin}/images/hero_gym_floor_raipur.jpg`;

    document.title = title;
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);
    setMetaTag('og:title', title, 'property');
    setMetaTag('og:description', description, 'property');
    setMetaTag('og:url', canonical, 'property');
    setMetaTag('og:image', ogImage, 'property');
    setMetaTag('og:type', 'website', 'property');
    setMetaTag('og:site_name', 'P1 Fitness', 'property');
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImage);
    setLinkTag('canonical', canonical);

    // SPA analytics: notify GoatCounter of the route change (if configured).
    const gc = (window as unknown as { goatcounter?: { count: (opts?: { path?: string }) => void } }).goatcounter;
    if (gc && typeof gc.count === 'function') {
      gc.count({ path: location.pathname });
    }
  }, [currentPage]);

  const navigateTo = useCallback(
    (page: PageId, scrollToTrial = false) => {
      const targetPath = PAGE_ROUTES[page];
      if (location.pathname !== targetPath) {
        navigate(targetPath);
      }

      if (scrollToTrial) {
        window.requestAnimationFrame(() => {
          const formElement = document.getElementById('trial-form');
          if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      }
    },
    [location.pathname, navigate]
  );

  const openTrialBooking = useCallback(
    (programTitle?: string) => {
      if (programTitle) {
        setSelectedProgram(programTitle);
      }
      navigateTo('location', true);
    },
    [navigateTo]
  );

  return (
    <>
      <Analytics />
      <div className="min-h-screen bg-[#f1f3f6] text-[#0f172a] flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => navigateTo(page)}
        onBookTrial={() => openTrialBooking()}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={(page) => navigateTo(page)}
            onBookTrial={() => openTrialBooking()}
          />
        )}
        {currentPage === 'programs' && (
          <ProgramsPage
            onNavigate={(page) => navigateTo(page)}
            onSelectProgramForTrial={(title) => openTrialBooking(title)}
          />
        )}
        {currentPage === 'plans' && (
          <PlansPage
            onNavigate={(page) => navigateTo(page)}
            onBookTrial={() => openTrialBooking()}
            onSelectProgramForTrial={(title) => openTrialBooking(title)}
          />
        )}
        {currentPage === 'trainers' && (
          <TrainersPage
            onNavigate={(page) => navigateTo(page)}
            onSelectProgramForTrial={(title) => openTrialBooking(title)}
          />
        )}
        {currentPage === 'progress' && (
          <ProgressPage
            onNavigate={(page) => navigateTo(page)}
            onBookTrial={() => openTrialBooking()}
            onSelectProgramForTrial={(title) => openTrialBooking(title)}
          />
        )}
        {currentPage === 'challenges' && (
          <ChallengesPage
            onNavigate={(page) => navigateTo(page)}
            onSelectProgramForTrial={(title) => openTrialBooking(title)}
          />
        )}
        {currentPage === 'timings' && (
          <TimingsPage
            onNavigate={(page) => navigateTo(page)}
            onBookTrial={() => openTrialBooking()}
          />
        )}
        {currentPage === 'reviews' && (
          <ReviewsPage onNavigate={(page) => navigateTo(page)} />
        )}
        {currentPage === 'gallery' && (
          <GalleryPage onNavigate={(page) => navigateTo(page)} />
        )}
        {currentPage === 'location' && (
          <LocationPage
            onNavigate={(page) => navigateTo(page)}
            preselectedProgram={selectedProgram}
          />
        )}
        {currentPage === 'calculator' && (
          <CalculatorPage
            onNavigate={(page) => navigateTo(page)}
            onSelectProgramForTrial={(title) => openTrialBooking(title)}
          />
        )}
        {currentPage === 'vote' && <VotePage onNavigate={(page) => navigateTo(page)} />}
        {currentPage === 'faq' && (
          <FaqPage
            onNavigate={(page) => navigateTo(page)}
            onSelectProgramForTrial={(title) => openTrialBooking(title)}
          />
        )}
      </main>

      <Footer onNavigate={(page) => navigateTo(page)} />

      <FloatingActionControls
        onNavigate={(page) => navigateTo(page)}
        onBookTrial={() => openTrialBooking()}
      />
      </div>
    </>
  );
}
