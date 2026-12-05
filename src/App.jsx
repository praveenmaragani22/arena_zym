import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Star,
  X,
} from 'lucide-react';
import {
  AnimatedCounter,
  DesktopCursorRing,
  EDITORIAL_EASE,
  GrainOverlay,
  ImageRevealMask,
  RevealLine,
} from './components/MotionPrimitives.jsx';
import { EditorialImage } from './components/EditorialArtwork.jsx';
import { BeforeAfterSlider } from './components/BeforeAfterSlider.jsx';
import { VisitMapCard } from './components/VisitMapCard.jsx';

/* ============================================================================
 * EDITABLE CONSTANTS — UPDATE COPY, PRICES, COACHES, STORIES & IMAGE URLS HERE
 * ============================================================================ */

const CLUB_INFO = {
  brandPrimary: 'ARENA',
  brandSecondary: 'FITNESS',
  neighborhood: 'KPHB · HYDERABAD',
  address:
    "Temple Bus Stop, Batula Mansion Building, Ground Floor, Opp. Rao's ENT Hospital Road, KPHB Phase 3, Kukatpally, Hyderabad 500072",
  shortAddress: 'Batula Mansion, Ground Floor, KPHB Phase 3, Hyderabad 500072',
  phoneDisplay: '078427 73143',
  phoneHref: 'tel:+917842773143',
  whatsappHref:
    'https://wa.me/917842773143?text=Hello%20Arena%20Fitness%2C%20I%20would%20like%20to%20book%20a%20free%20club%20visit.',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Arena+Fitness+Batula+Mansion+KPHB+Phase+3+Kukatpally+Hyderabad+500072',
  hoursLabel: 'Open daily · Closes 10 PM',
  googleRating: 4.9,
  googleReviewCount: 98,
};

/**
 * IMAGE URLS — Swap any path below with your own high-resolution photography.
 * Currently wired to our bespoke sunlit luxury studio photography assets.
 */
const IMAGES = {
  heroArch: '/src/assets/images/hero_luxury_studio_1796476518445.jpg',
  storyDetail: '/src/assets/images/experience_weights_floor_1796476519443.jpg',
  experience: {
    freeWeights: '/src/assets/images/experience_weights_floor_1796476519443.jpg',
    cardioFloor: '/src/assets/images/experience_cardio_studio_1796476518496.jpg',
    strengthZone: '/src/assets/images/experience_weights_floor_1796476519443.jpg',
    spaciousFloor: '/src/assets/images/hero_luxury_studio_1796476518445.jpg',
    positiveAtmosphere: '/src/assets/images/experience_cardio_studio_1796476518496.jpg',
  },
  programs: {
    personalCoaching: '/src/assets/images/coach_jagadeesh_editorial_1796476519864.jpg',
    weightLoss: '/src/assets/images/experience_cardio_studio_1796476518496.jpg',
    strengthMuscle: '/src/assets/images/experience_weights_floor_1796476519443.jpg',
    functionalFitness: '/src/assets/images/hero_luxury_studio_1796476518445.jpg',
    nutritionGuidance: '/src/assets/images/experience_cardio_studio_1796476518496.jpg',
  },
  journeySampleBefore: '/src/assets/images/journey_before_sample_1796476518686.jpg',
  journeySampleAfter: '/src/assets/images/journey_after_sample_1796476520133.jpg',
  coachJagadeesh: '/src/assets/images/coach_jagadeesh_editorial_1796476519864.jpg',
};

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Programs', href: '#programs' },
  { label: 'Journeys', href: '#journeys' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Visit', href: '#visit' },
];

const HERO_CONTENT = {
  kicker: 'KPHB · HYDERABAD',
  headline: 'Where Effort Becomes Elegance.',
  subtext:
    'A sunlit, unhurried training sanctuary in KPHB Phase 3 built around thoughtful coaching, immaculate floors, and lasting strength.',
  primaryCta: 'Book a Free Visit',
  secondaryCta: 'Explore Programs',
  ribbonItems: ['STRENGTH', 'CONFIDENCE', 'COMMUNITY', 'RESULTS'],
};

const STORY_CONTENT = {
  sectionNumber: '01',
  eyebrow: 'The Arena Story',
  headline: 'A calmer standard of training in the heart of Kukatpally.',
  leadParagraph:
    'Arena Fitness was created for people who want real, measurable progress without the noise, intimidation, or clutter of conventional gyms. Every corner of our ground-floor studio near Temple Bus Stop is kept spotless, sunlit, and thoughtfully spaced.',
  bodyParagraph:
    'Whether you are stepping onto a gym floor for the first time or refining years of strength work, our coaches—led by Jagadeesh—listen first, teach proper technique with patience, and stay genuinely invested in your routine from week one.',
  metrics: [
    { value: 4.9, decimals: 1, suffix: '', label: 'Google Rating', detail: 'Verified local score' },
    { value: 98, decimals: 0, suffix: '+', label: 'Member Reviews', detail: 'Community trust in KPHB' },
    { value: 10, decimals: 0, suffix: ' PM', label: 'Closes Daily', detail: 'Morning to late evening' },
  ],
};

const EXPERIENCE_SPACES = [
  {
    id: 'free-weights',
    title: 'Free Weights',
    variant: 'freeWeights',
    image: IMAGES.experience.freeWeights,
    objectPosition: '50% 62%',
    caption: 'Calibrated dumbbells and ergonomic benches arranged with generous room to move safely.',
  },
  {
    id: 'cardio-floor',
    title: 'Cardio Floor',
    variant: 'cardioFloor',
    image: IMAGES.experience.cardioFloor,
    objectPosition: '28% 58%',
    caption: 'Well-maintained runners, bikes, and rowers overlooking tall, sunlit windows.',
  },
  {
    id: 'strength-zone',
    title: 'Strength Zone',
    variant: 'strengthZone',
    image: IMAGES.experience.strengthZone,
    objectPosition: '82% 48%',
    caption: 'Precision squat racks, cable towers, and Olympic barbells built for progressive overload.',
  },
  {
    id: 'spacious-floor',
    title: 'Clean & Spacious Floor',
    variant: 'spaciousFloor',
    image: IMAGES.experience.spaciousFloor,
    objectPosition: '50% 45%',
    caption: 'Sanitized hourly, thoughtfully ventilated, and never overcrowded even at peak hours.',
  },
  {
    id: 'positive-atmosphere',
    title: 'Positive Atmosphere',
    variant: 'positiveAtmosphere',
    image: IMAGES.experience.positiveAtmosphere,
    objectPosition: '76% 45%',
    caption: 'Respectful, welcoming energy where beginners and seasoned lifters train side by side.',
  },
];

const PROGRAMS = [
  {
    id: 'personal-coaching',
    title: 'Personal Coaching',
    goalValue: 'Personal Coaching',
    variant: 'hero',
    image: IMAGES.programs.personalCoaching,
    objectPosition: '50% 18%',
    summary:
      'Dedicated 1-on-1 sessions tailored to your posture, schedule, and recovery pace with attentive form correction.',
    highlights: ['Custom weekly programming', 'Real-time movement coaching', 'Bi-weekly progress check-ins'],
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss Journey',
    goalValue: 'Weight Loss Journey',
    variant: 'cardioFloor',
    image: IMAGES.programs.weightLoss,
    objectPosition: '35% 55%',
    summary:
      'Sustainable fat loss combining metabolic conditioning, resistance training, and realistic daily calorie habits.',
    highlights: ['Joint-friendly conditioning', 'Strength preservation focus', 'Steady 4–6 month milestones'],
  },
  {
    id: 'strength-muscle',
    title: 'Strength & Muscle',
    goalValue: 'Strength & Muscle',
    variant: 'strengthZone',
    image: IMAGES.programs.strengthMuscle,
    objectPosition: '78% 50%',
    summary:
      'Structured hypertrophy and compound lift blocks engineered to build lean muscle, resilience, and posture.',
    highlights: ['Progressive overload tracking', 'Barbell & dumbbell mastery', 'Balanced upper/lower splits'],
  },
  {
    id: 'functional-fitness',
    title: 'Functional Fitness',
    goalValue: 'Functional Fitness',
    variant: 'spaciousFloor',
    image: IMAGES.programs.functionalFitness,
    objectPosition: '50% 50%',
    summary:
      'Mobility, core stability, and everyday athleticism so you feel lighter, stronger, and pain-free outside the gym.',
    highlights: ['Core & spine stability', 'Kettlebell & bodyweight flow', 'Desk-posture restoration'],
  },
  {
    id: 'nutrition-guidance',
    title: 'Nutrition Guidance',
    goalValue: 'Nutrition Guidance',
    variant: 'positiveAtmosphere',
    image: IMAGES.programs.nutritionGuidance,
    objectPosition: '68% 52%',
    summary:
      'Practical, home-cooked South Indian and family-friendly meal frameworks without crash diets or expensive supplements.',
    highlights: ['Everyday Indian kitchen swaps', 'Protein & hydration targets', 'Travel & festival flexibility'],
  },
];

/**
 * SAMPLE MEMBER JOURNEYS (Placeholder Data)
 * Mark as Sample — replace with real member photos, names, and metrics only with member permission.
 */
const MEMBER_STORIES = [
  {
    id: 'sample-story-1',
    // Sample placeholder entry
    name: 'Karthik V.',
    context: 'Software Engineer · KPHB Phase 3',
    duration: '4 months',
    startWeight: 84,
    currentWeight: 72,
    unit: 'kg',
    quote:
      'The trainers never rushed me. Starting at 84 kg felt daunting, yet four calm months of strength work and simple home-food guidance changed my energy completely.',
    beforeImage: IMAGES.journeySampleBefore,
    afterImage: IMAGES.journeySampleAfter,
    objectPosition: '50% 16%',
  },
  {
    id: 'sample-story-2',
    // Sample placeholder entry
    name: 'Arjun S.',
    context: 'Architect · Kukatpally',
    duration: '5 months',
    startWeight: 91,
    currentWeight: 77,
    unit: 'kg',
    quote:
      'Clean floors, zero awkwardness, and coaches who genuinely check your posture on every set. This is the first gym I looked forward to visiting after work.',
    beforeImage: IMAGES.journeySampleBefore,
    afterImage: IMAGES.journeySampleAfter,
    objectPosition: '50% 24%',
  },
  {
    id: 'sample-story-3',
    // Sample placeholder entry
    name: 'Pranav M.',
    context: 'Product Designer · Miyapur',
    duration: '3 months',
    startWeight: 62,
    currentWeight: 69,
    unit: 'kg lean',
    quote:
      'Wanted steady muscle gain without wrecking my lower back. Jagadeesh mapped out a clear 4-day split and my strength numbers climbed every single fortnight.',
    beforeImage: IMAGES.journeySampleBefore,
    afterImage: IMAGES.journeySampleAfter,
    objectPosition: '50% 12%',
  },
];

const PLANNER_CONFIG = {
  goals: [
    { id: 'weight-loss', label: 'Fat Loss & Conditioning', sub: 'Feel lighter with steady energy' },
    { id: 'strength', label: 'Strength & Lean Muscle', sub: 'Build posture, power, and definition' },
    { id: 'mobility', label: 'Mobility & Everyday Energy', sub: 'Undo desk stiffness and stay active' },
    { id: 'coaching', label: '1-on-1 Personal Guidance', sub: 'Dedicated accountability every session' },
  ],
  experience: [
    { id: 'beginner', label: 'First Time / Returning', sub: 'Want patient form instruction from day one' },
    { id: 'intermediate', label: 'Consistent (6+ months)', sub: 'Comfortable with basics, ready for structure' },
    { id: 'advanced', label: 'Experienced Lifter', sub: 'Looking for calibrated gear and focused progression' },
  ],
  days: [
    { id: '3', label: '3 Days / Week', sub: 'Full-body rhythm for busy schedules' },
    { id: '4', label: '4 Days / Week', sub: 'Balanced upper / lower strength cadence' },
    { id: '5', label: '5–6 Days / Week', sub: 'High-consistency training & conditioning' },
  ],
};

/**
 * COACHES — Jagadeesh is included as lead coach.
 * Coaches 2–4 below are editable placeholders; swap names, credentials, quotes, and portraits anytime.
 */
const COACHES = [
  {
    id: 'jagadeesh',
    name: 'Jagadeesh',
    initials: 'JG',
    specialty: 'Head Coach · Strength & Recomposition',
    certification: 'Certified Strength & Conditioning Specialist',
    quote: 'Consistency beats intensity. Master the movement quietly, and the physique follows.',
    image: IMAGES.coachJagadeesh,
    objectPosition: '50% 18%',
  },
  {
    id: 'ananya',
    // Placeholder coach entry
    name: 'Ananya Reddy',
    initials: 'AR',
    specialty: 'Functional Mobility & Core Conditioning',
    certification: 'ACE Certified Personal Trainer · Functional Range',
    quote: 'Good training should leave your joints feeling younger than when you walked in.',
    image: '',
  },
  {
    id: 'vikram',
    // Placeholder coach entry
    name: 'Vikram Nair',
    initials: 'VN',
    specialty: 'Weight Loss & Metabolic Conditioning',
    certification: 'ISSA Certified Fitness & Nutrition Coach',
    quote: 'Sustainable fat loss happens when your workouts fit effortlessly around family life.',
    image: '',
  },
  {
    id: 'meera',
    // Placeholder coach entry
    name: 'Meera Krishnan',
    initials: 'MK',
    specialty: 'Beginner Foundations & Sports Nutrition',
    certification: 'Certified Precision Nutrition & Posture Coach',
    quote: 'You never need to know everything on day one—just show up, and we guide the rest.',
    image: '',
  },
];

/**
 * MEMBERSHIP PRICING — Placeholder figures for demonstration.
 * Toggle switches between monthly equivalent view and full term billing view.
 */
const MEMBERSHIP_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    badge: '',
    monthlyRate: '₹2,499',
    fullTermRate: '₹2,499',
    fullTermNote: 'Billed every month',
    description: 'Flexible access to the full floor, locker amenities, and introductory coach orientation.',
    features: [
      'Full access to Free Weights, Strength & Cardio zones',
      '1 complimentary movement & goal assessment',
      'Open daily from 5:30 AM until 10:00 PM',
    ],
    featured: false,
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    badge: 'Most Chosen',
    monthlyRate: '₹1,999',
    fullTermRate: '₹5,999',
    fullTermNote: 'Billed ₹5,999 every 3 months',
    description: 'Our preferred 90-day commitment window for visible posture, strength, and body-composition shifts.',
    features: [
      'Everything in Monthly access',
      'Personalized 12-week workout split by a coach',
      'Monthly body-composition & progress review',
      'Practical Indian meal guidance included',
    ],
    featured: true,
  },
  {
    id: 'annual',
    name: 'Annual',
    badge: '',
    monthlyRate: '₹1,499',
    fullTermRate: '₹17,999',
    fullTermNote: 'Billed ₹17,999 once a year',
    description: 'A full year of unhurried consistency with priority coaching check-ins and freeze flexibility.',
    features: [
      'Everything in Quarterly access',
      'Quarterly 1-on-1 program refreshes',
      '30 days complimentary membership pause for travel',
      'Priority scheduling with Jagadeesh & senior coaches',
    ],
    featured: false,
  },
];

const REVIEWS = [
  {
    id: 'rev-1',
    theme: 'Well-equipped & well-maintained',
    quote:
      'Easily the cleanest, best-maintained gym floor around KPHB Phase 3. Every dumbbell is racked where it belongs, the equipment feels solid, and the space feels calm even during evening hours.',
    author: 'Srinivas Rao',
    context: 'Member for 11 months · Google Review',
  },
  {
    id: 'rev-2',
    theme: 'Knowledgeable & supportive trainers',
    quote:
      'Jagadeesh and the coaching team are genuinely patient. They correct your form quietly without making beginners feel out of place, and they actually remember what weight you lifted last week.',
    author: 'Divya K.',
    context: 'Personal Coaching Member · Google Review',
  },
  {
    id: 'rev-3',
    theme: 'Noticeable progress in months',
    quote:
      'Within three months of steady coaching and simple nutrition tweaks, my back stiffness disappeared and I dropped two waist sizes. Real results without crash workouts.',
    author: 'Harish Varma',
    context: 'Quarterly Member · Google Review',
  },
  {
    id: 'rev-4',
    theme: 'Encouraging environment & value',
    quote:
      'Such a respectful, encouraging atmosphere compared to loud commercial gyms. Thoughtful coaching, spotless washrooms, and honest pricing—tremendous value for money in Kukatpally.',
    author: 'Neha Sharma',
    context: 'Annual Member · Google Review',
  },
];

const FAQS = [
  {
    id: 'faq-location',
    question: 'Where exactly is Arena Fitness located in KPHB?',
    answer:
      "We are on the Ground Floor of Batula Mansion Building near Temple Bus Stop, directly opposite Rao's ENT Hospital Road in KPHB Phase 3, Kukatpally, Hyderabad 500072—easy ground-floor entry with convenient two-wheeler and car parking nearby.",
  },
  {
    id: 'faq-timings',
    question: 'What are your daily gym timings?',
    answer:
      'Arena Fitness is open all seven days of the week and closes at 10:00 PM daily, giving early risers and late-evening professionals plenty of unhurried hours to train.',
  },
  {
    id: 'faq-visit',
    question: 'What happens during the Free Visit?',
    answer:
      'You get a calm 20-minute guided tour of the Strength, Free Weights, and Cardio zones, a conversation with a coach about your goals and schedule, and a complimentary trial session if you wish to test the floor.',
  },
  {
    id: 'faq-beginner',
    question: 'Is Arena Fitness welcoming for complete beginners?',
    answer:
      'Yes—more than half our members started as complete beginners. Our coaches walk you through machine setups, safe lifting posture, and a realistic starter plan so you feel comfortable from day one.',
  },
  {
    id: 'faq-diet',
    question: 'Do you provide diet and nutrition guidance?',
    answer:
      'Yes. We focus on sustainable, practical meal frameworks built around everyday home-cooked food—never restrictive crash diets or mandatory supplement pitches.',
  },
];

/* ============================================================================
 * MAIN APPLICATION
 * ============================================================================ */

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProgramId, setActiveProgramId] = useState(PROGRAMS[0].id);

  const [plannerStep, setPlannerStep] = useState(1);
  const [plannerAnswers, setPlannerAnswers] = useState({
    goal: null,
    experience: null,
    days: null,
  });

  const [billingView, setBillingView] = useState('monthly');
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState(FAQS[0].id);

  const experienceScrollRef = useRef(null);

  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    goal: 'Weight Loss Journey',
    preferredTime: 'Evening (6 PM – 8:30 PM)',
  });
  const [bookingErrors, setBookingErrors] = useState({});
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(heroScroll, [0, 1], [0, 34]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToVisitWithGoal = (goalLabel) => {
    if (goalLabel) {
      setBookingForm((prev) => ({ ...prev, goal: goalLabel }));
      setBookingSubmitted(false);
    }
    setMobileMenuOpen(false);
    const el = document.getElementById('visit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollExperience = (direction) => {
    const container = experienceScrollRef.current;
    if (!container) return;
    const distance = container.clientWidth * 0.72;
    container.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const getRecommendedProgram = () => {
    const { goal, experience, days } = plannerAnswers;
    if (goal === 'coaching' || experience === 'beginner') {
      return {
        program: PROGRAMS[0],
        cadence: days ? `${days} guided sessions per week` : '3 guided sessions per week',
        rationale:
          'Starting with attentive 1-on-1 coaching builds clean movement habits, confidence on every machine, and steady momentum without overwhelm.',
      };
    }
    if (goal === 'weight-loss') {
      return {
        program: PROGRAMS[1],
        cadence: days ? `${days} structured days + daily step target` : '4 structured days per week',
        rationale:
          'Pairs resistance training with sustainable metabolic conditioning and realistic everyday nutrition for steady, lasting fat loss.',
      };
    }
    if (goal === 'strength') {
      return {
        program: PROGRAMS[2],
        cadence: days ? `${days} progressive strength blocks` : '4 progressive strength blocks',
        rationale:
          'Focused compound lifts and progressive overload tailored to build lean muscle, posture, and measurable strength week after week.',
      };
    }
    return {
      program: PROGRAMS[3],
      cadence: days ? `${days} balanced movement sessions` : '3 balanced movement sessions',
      rationale:
        'Restores joint mobility, core stability, and everyday athleticism so workdays and workouts both feel effortless.',
    };
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    const cleanedPhone = bookingForm.phone.replace(/\D/g, '');

    if (!bookingForm.name.trim() || bookingForm.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    if (cleanedPhone.length < 10) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (Object.keys(errors).length > 0) {
      setBookingErrors(errors);
      return;
    }

    setBookingErrors({});
    setBookingSubmitted(true);
  };

  const activeProgram = PROGRAMS.find((p) => p.id === activeProgramId) || PROGRAMS[0];
  const currentReview = REVIEWS[reviewIndex];
  const recommendation = getRecommendedProgram();

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#0B1530] selection:bg-[#C8A96A]/30">
      <GrainOverlay />
      <DesktopCursorRing />

      {/* ====================================================================
       * 1. MINIMAL NAVBAR + SCROLL PROGRESS LINE
       * ==================================================================== */}
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#0B1530]/10 bg-[#FAF7F2]/90 shadow-[0_6px_28px_-20px_rgba(11,21,48,0.22)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="inline-flex shrink-0 items-baseline gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
          >
            <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#0B1530]">
              {CLUB_INFO.brandPrimary}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#7D602B]">
              {CLUB_INFO.brandSecondary}
            </span>
          </a>

          {/* Zone 2: Concise Single-line Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-1 text-sm font-medium text-[#0B1530]/78 transition-colors duration-200 hover:text-[#0B1530] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C8A96A] after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Gold Outlined Primary Action + Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToVisitWithGoal('Free Club Visit')}
              className="hidden whitespace-nowrap shrink-0 rounded-lg border border-[#C8A96A] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#0B1530] transition-all duration-200 hover:bg-[#C8A96A] hover:text-[#0B1530] sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
            >
              Book a Visit
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0B1530]/15 text-[#0B1530] transition-colors hover:border-[#C8A96A] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Thin champagne-gold scroll-progress line directly under navbar */}
        <motion.div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#C8A96A]"
          style={{ scaleX }}
        />

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="border-b border-[#0B1530]/10 bg-[#FAF7F2]/96 px-6 pb-6 pt-3 backdrop-blur-md lg:hidden"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="border-b border-[#0B1530]/8 py-2.5 font-serif text-2xl text-[#0B1530] transition-colors hover:text-[#7D602B]"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => scrollToVisitWithGoal('Free Club Visit')}
                  className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#0B1530] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2]"
                >
                  Book a Free Visit
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top" className="pb-20 md:pb-0">
        {/* ====================================================================
         * 2. HERO SECTION (Editorial Split + Gallery-Framed Arch + Ribbon)
         * ==================================================================== */}
        <section
          ref={heroRef}
          className="relative overflow-hidden pt-28 pb-8 sm:pt-32 lg:pt-32 lg:pb-12"
        >
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Editorial Headline & CTAs */}
              <div className="flex flex-col justify-center lg:col-span-7 lg:pr-6">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                  className="text-xs font-medium uppercase tracking-[0.28em] text-[#7D602B]"
                >
                  {HERO_CONTENT.kicker}
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
                  className="mt-5 max-w-2xl font-serif text-[3rem] leading-[1.01] font-medium tracking-tight text-[#0B1530] sm:text-[4.25rem] lg:text-[5.15rem]"
                  style={{ textWrap: 'balance' }}
                >
                  {HERO_CONTENT.headline}
                </motion.h1>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
                  className="mt-7 h-[1px] w-24 origin-left bg-[#C8A96A]"
                />

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.24, ease: EDITORIAL_EASE }}
                  className="mt-6 max-w-xl text-base leading-relaxed text-[#0B1530]/75 sm:text-[1.08rem]"
                >
                  {HERO_CONTENT.subtext}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.32, ease: EDITORIAL_EASE }}
                  className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7"
                >
                  <button
                    type="button"
                    onClick={() => scrollToVisitWithGoal('Free Club Visit')}
                    className="inline-flex whitespace-nowrap shrink-0 items-center gap-3 rounded-lg bg-[#0B1530] px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] shadow-[0_14px_30px_-14px_rgba(11,21,48,0.45)] transition-all duration-200 hover:bg-[#16244A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
                  >
                    <span>{HERO_CONTENT.primaryCta}</span>
                    <ArrowRight className="h-4 w-4 text-[#C8A96A]" />
                  </button>

                  <a
                    href="#programs"
                    className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 border-b border-[#C8A96A] py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#0B1530] transition-colors hover:text-[#7D602B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
                  >
                    <span>{HERO_CONTENT.secondaryCta}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </a>
                </motion.div>

                {/* Quiet Location Metadata Line */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.42 }}
                  className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#0B1530]/65"
                >
                  <span>Batula Mansion, KPHB Phase 3</span>
                  <span aria-hidden="true" className="text-[#C8A96A]">
                    ·
                  </span>
                  <span>{CLUB_INFO.hoursLabel}</span>
                  <span aria-hidden="true" className="text-[#C8A96A]">
                    ·
                  </span>
                  <a
                    href={CLUB_INFO.phoneHref}
                    className="tabular-nums underline decoration-[#C8A96A]/70 underline-offset-4 hover:text-[#0B1530]"
                  >
                    {CLUB_INFO.phoneDisplay}
                  </a>
                </motion.div>
              </div>

              {/* Right Column: Gallery-Matted Arched Photo + Floating Glass Rating Card */}
              <div className="relative flex items-center justify-center lg:col-span-5">
                <motion.div
                  style={{ y: heroParallaxY }}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.95, delay: 0.14, ease: EDITORIAL_EASE }}
                  className="group relative w-full max-w-[430px]"
                >
                  {/* Gallery Mat Frame */}
                  <div className="rounded-t-[999px] rounded-b-3xl border border-[#C8A96A]/45 bg-[#F4EFE6] p-2.5 shadow-[0_28px_70px_-28px_rgba(11,21,48,0.22)]">
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl bg-[#EFE8DC]">
                      <EditorialImage
                        src={IMAGES.heroArch}
                        alt="Sunlit luxury training floor inside Arena Fitness in KPHB Phase 3, Hyderabad"
                        variant="hero"
                        className="h-full w-full"
                      />
                    </div>
                  </div>

                  {/* Overlapping Floating Glass Rating Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.45, ease: EDITORIAL_EASE }}
                    className="absolute -bottom-4 left-4 right-4 sm:-left-8 sm:right-auto sm:w-72 rounded-xl border border-[#C8A96A]/55 bg-[#FAF7F2]/92 px-5 py-4 shadow-[0_20px_44px_-16px_rgba(11,21,48,0.2)] backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-[#C8A96A] text-[#C8A96A]" />
                        <span className="font-serif text-2xl font-semibold leading-none text-[#0B1530] tabular-nums">
                          {CLUB_INFO.googleRating}
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7D602B]">
                        Google Verified
                      </span>
                    </div>
                    <div className="my-2.5 h-[1px] w-full bg-[#0B1530]/10" />
                    <p className="text-xs text-[#0B1530]/75 tabular-nums">
                      Trusted across {CLUB_INFO.googleReviewCount}+ local Google reviews
                    </p>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Slow Scrolling Text Ribbon */}
          <div className="mt-16 border-y border-[#0B1530]/10 bg-[#F4EFE6]/75 py-4 sm:mt-20">
            <div className="overflow-hidden">
              <div className="animate-arena-marquee">
                {[0, 1, 2, 3].map((group) => (
                  <div key={group} className="flex items-center">
                    {HERO_CONTENT.ribbonItems.map((word) => (
                      <span
                        key={`${group}-${word}`}
                        className="flex items-center text-xs font-medium uppercase tracking-[0.34em] text-[#0B1530]/75"
                      >
                        <span className="px-6 sm:px-9">{word}</span>
                        <span aria-hidden="true" className="text-[#C8A96A]">
                          ·
                        </span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 3. 01 THE ARENA STORY (Two-Column Intro + 3 Animated Counters)
         * ==================================================================== */}
        <section id="story" className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <RevealLine>
              <div className="flex items-center gap-4">
                <span className="font-serif text-3xl font-normal text-[#C8A96A] tabular-nums">
                  {STORY_CONTENT.sectionNumber}
                </span>
                <div className="h-[1px] w-12 bg-[#C8A96A]/65" />
                <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#0B1530]/70">
                  {STORY_CONTENT.eyebrow}
                </span>
              </div>
            </RevealLine>

            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <RevealLine delay={0.05}>
                  <h2
                    className="font-serif text-4xl leading-[1.08] font-medium text-[#0B1530] sm:text-5xl"
                    style={{ textWrap: 'balance' }}
                  >
                    {STORY_CONTENT.headline}
                  </h2>
                </RevealLine>
                <RevealLine delay={0.14}>
                  <div className="mt-8 border-t border-[#C8A96A]/55 pt-5">
                    <p className="font-serif text-2xl italic leading-snug text-[#0B1530]/85">
                      &ldquo;Strength here is never loud—it is built quietly, rep by unhurried rep.&rdquo;
                    </p>
                  </div>
                </RevealLine>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <RevealLine delay={0.1}>
                  <p className="text-base leading-relaxed text-[#0B1530]/85 sm:text-[1.08rem]">
                    {STORY_CONTENT.leadParagraph}
                  </p>
                </RevealLine>
                <RevealLine delay={0.16}>
                  <p className="text-base leading-relaxed text-[#0B1530]/70">
                    {STORY_CONTENT.bodyParagraph}
                  </p>
                </RevealLine>
              </div>
            </div>

            {/* 3 Animated Counters */}
            <div className="mt-16 grid grid-cols-1 divide-y divide-[#0B1530]/10 border-y border-[#0B1530]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {STORY_CONTENT.metrics.map((metric, idx) => (
                <RevealLine
                  key={metric.label}
                  delay={idx * 0.08}
                  className="py-8 sm:px-10 sm:py-12 first:sm:pl-0 last:sm:pr-0"
                >
                  <p className="font-serif text-5xl font-light text-[#0B1530] sm:text-6xl lg:text-[4.25rem]">
                    <AnimatedCounter
                      target={metric.value}
                      decimals={metric.decimals}
                      suffix={metric.suffix}
                    />
                  </p>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-[#7D602B]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-sm text-[#0B1530]/65">{metric.detail}</p>
                </RevealLine>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 4. 02 THE EXPERIENCE (Horizontal Scroll-Snap Gallery)
         * ==================================================================== */}
        <section id="experience" className="border-t border-[#0B1530]/10 bg-[#F4EFE6]/60 py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <RevealLine>
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-3xl text-[#C8A96A] tabular-nums">02</span>
                    <div className="h-[1px] w-12 bg-[#C8A96A]/65" />
                    <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#0B1530]/70">
                      The Experience
                    </span>
                  </div>
                </RevealLine>
                <RevealLine delay={0.08}>
                  <h2
                    className="mt-5 font-serif text-4xl leading-tight font-medium text-[#0B1530] sm:text-5xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Designed to feel unhurried.
                  </h2>
                </RevealLine>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Scroll experience gallery left"
                  onClick={() => scrollExperience('prev')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1530]/20 bg-[#FAF7F2] text-[#0B1530] transition-colors hover:border-[#C8A96A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll experience gallery right"
                  onClick={() => scrollExperience('next')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1530]/20 bg-[#FAF7F2] text-[#0B1530] transition-colors hover:border-[#C8A96A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Horizontal Scroll-Snap Cards */}
            <div
              ref={experienceScrollRef}
              className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-7 overflow-x-auto pb-4"
            >
              {EXPERIENCE_SPACES.map((space, index) => (
                <article
                  key={space.id}
                  className="group w-[85%] shrink-0 snap-start sm:w-[58%] lg:w-[40%]"
                >
                  <ImageRevealMask delay={index * 0.05}>
                    <div className="rounded-2xl border border-[#C8A96A]/30 bg-[#FAF7F2] p-2 shadow-[0_18px_40px_-24px_rgba(11,21,48,0.18)]">
                      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#EFE8DC]">
                        <EditorialImage
                          src={space.image}
                          alt={`${space.title} at Arena Fitness KPHB`}
                          variant={space.variant}
                          objectPosition={space.objectPosition}
                          className="h-full w-full"
                        />
                      </div>
                    </div>
                  </ImageRevealMask>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#0B1530]/10 pb-3">
                    <h3 className="font-serif text-2xl font-medium text-[#0B1530]">
                      {space.title}
                    </h3>
                    <span className="text-xs font-medium text-[#7D602B] tabular-nums">
                      0{index + 1} / 05
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#0B1530]/72">
                    {space.caption}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 5. 03 PROGRAMS (Interactive Accordion + Sliding Visual Preview)
         * ==================================================================== */}
        <section id="programs" className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <RevealLine>
              <div className="flex items-center gap-4">
                <span className="font-serif text-3xl text-[#C8A96A] tabular-nums">03</span>
                <div className="h-[1px] w-12 bg-[#C8A96A]/65" />
                <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#0B1530]/70">
                  Programs
                </span>
              </div>
            </RevealLine>

            <RevealLine delay={0.06}>
              <h2
                className="mt-5 max-w-2xl font-serif text-4xl leading-tight font-medium text-[#0B1530] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Thoughtful pathways for every chapter of fitness.
              </h2>
            </RevealLine>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Accordion List */}
              <div className="divide-y divide-[#0B1530]/12 border-y border-[#0B1530]/12 lg:col-span-7">
                {PROGRAMS.map((program, idx) => {
                  const isOpen = program.id === activeProgramId;
                  return (
                    <div
                      key={program.id}
                      onMouseEnter={() => setActiveProgramId(program.id)}
                      className="py-6 sm:py-7"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setActiveProgramId(program.id)}
                        className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="text-xs font-medium text-[#C8A96A] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span
                            className={`font-serif text-2xl transition-colors duration-200 sm:text-4xl ${
                              isOpen ? 'text-[#0B1530]' : 'text-[#0B1530]/60 hover:text-[#0B1530]'
                            }`}
                          >
                            {program.title}
                          </span>
                        </div>
                        <span className="shrink-0 text-[#7D602B]">
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 pl-8 sm:pl-10">
                              <p className="text-sm leading-relaxed text-[#0B1530]/75 sm:text-base">
                                {program.summary}
                              </p>
                              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#0B1530]/70">
                                {program.highlights.map((item, hIdx) => (
                                  <span key={item} className="inline-flex items-center gap-2">
                                    {hIdx > 0 && (
                                      <span aria-hidden="true" className="text-[#C8A96A]">
                                        ·
                                      </span>
                                    )}
                                    <span>{item}</span>
                                  </span>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => scrollToVisitWithGoal(program.goalValue)}
                                className="mt-5 inline-flex items-center gap-2 border-b border-[#C8A96A] pb-1 text-xs font-medium uppercase tracking-[0.15em] text-[#7D602B] transition-colors hover:text-[#0B1530]"
                              >
                                <span>Book a visit for {program.title}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Sliding Visual Preview Beside Accordion */}
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProgram.id}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="overflow-hidden rounded-2xl border border-[#C8A96A]/40 bg-[#F4EFE6] p-4 shadow-[0_24px_55px_-26px_rgba(11,21,48,0.18)]"
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#EFE8DC]">
                        <EditorialImage
                          src={activeProgram.image}
                          alt={`${activeProgram.title} program at Arena Fitness`}
                          variant={activeProgram.variant}
                          objectPosition={activeProgram.objectPosition}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="mt-4 flex items-center justify-between px-1 pb-1">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D602B]">
                            Selected Track
                          </p>
                          <p className="mt-0.5 font-serif text-2xl font-medium text-[#0B1530]">
                            {activeProgram.title}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => scrollToVisitWithGoal(activeProgram.goalValue)}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A96A] bg-[#FAF7F2] text-[#0B1530] transition-colors hover:bg-[#C8A96A]"
                          aria-label={`Inquire about ${activeProgram.title}`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 6. 04 MEMBER JOURNEYS (Main Feature — Before/After Drag Slider)
         * ==================================================================== */}
        <section id="journeys" className="border-t border-[#0B1530]/10 bg-[#F4EFE6]/65 py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <RevealLine>
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-3xl text-[#C8A96A] tabular-nums">04</span>
                    <div className="h-[1px] w-12 bg-[#C8A96A]/65" />
                    <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#0B1530]/70">
                      Member Journeys
                    </span>
                  </div>
                </RevealLine>
                <RevealLine delay={0.08}>
                  <h2
                    className="mt-5 max-w-2xl font-serif text-4xl leading-tight font-medium text-[#0B1530] sm:text-5xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Quiet consistency, visible change.
                  </h2>
                </RevealLine>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#0B1530]/70">
                Drag the gold handle across any portrait to compare Day 01 with their current milestone. Sample member journeys shown for preview.
              </p>
            </div>

            {/* 3 Sample Transformation Story Cards */}
            <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {MEMBER_STORIES.map((story, idx) => (
                <RevealLine
                  key={story.id}
                  delay={idx * 0.08}
                  className="flex flex-col justify-between rounded-2xl border border-[#C8A96A]/35 bg-[#FAF7F2] p-5 shadow-[0_20px_48px_-26px_rgba(11,21,48,0.16)]"
                >
                  <div>
                    <BeforeAfterSlider
                      beforeSrc={story.beforeImage}
                      afterSrc={story.afterImage}
                      beforeAlt={`${story.name} Day 01 baseline`}
                      afterAlt={`${story.name} after ${story.duration} at Arena Fitness`}
                      beforeStats={`${story.startWeight} ${story.unit}`}
                      afterStats={`${story.currentWeight} ${story.unit}`}
                      objectPosition={story.objectPosition}
                    />

                    {/* Animated Weight Transition + Duration Chip */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#0B1530]/10 pb-4">
                      <div className="flex items-baseline gap-2.5 font-serif text-2xl font-medium text-[#0B1530] sm:text-[1.75rem]">
                        <AnimatedCounter target={story.startWeight} suffix={` ${story.unit}`} />
                        <span aria-hidden="true" className="text-base text-[#C8A96A]">
                          →
                        </span>
                        <span className="text-[#7D602B]">
                          <AnimatedCounter target={story.currentWeight} suffix={` ${story.unit}`} />
                        </span>
                      </div>

                      <span className="border border-[#C8A96A]/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B1530] tabular-nums">
                        {story.duration}
                      </span>
                    </div>

                    <p className="mt-4 font-serif text-[1.35rem] leading-snug text-[#0B1530]/90 italic">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#0B1530]/8 pt-4 text-xs text-[#0B1530]/65">
                    <span className="font-medium text-[#0B1530]">{story.name}</span>
                    <span>{story.context}</span>
                  </div>
                </RevealLine>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 7. INTERACTIVE "PLAN YOUR ARENA" 3-STEP WIDGET
         * ==================================================================== */}
        <section id="planner" className="py-20 sm:py-24">
          <div className="mx-auto max-w-[1040px] px-6 lg:px-10">
            <div className="overflow-hidden rounded-3xl border border-[#C8A96A]/45 bg-[#FAF7F2] shadow-[0_28px_65px_-30px_rgba(11,21,48,0.18)]">
              {/* Subtle Gold Top Progress Rule */}
              <div className="h-[3px] w-full bg-[#EFE8DC]">
                <div
                  className="h-full bg-[#C8A96A] transition-all duration-500 ease-out"
                  style={{ width: `${(Math.min(plannerStep, 4) / 4) * 100}%` }}
                />
              </div>

              <div className="p-7 sm:p-12">
                <div className="flex flex-col justify-between gap-4 border-b border-[#0B1530]/10 pb-6 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7D602B]">
                      Plan Your Arena
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-medium text-[#0B1530] sm:text-4xl">
                      Find your ideal starting rhythm.
                    </h2>
                  </div>

                  {/* Calm 3-Step Indicator */}
                  <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#0B1530]/65 tabular-nums">
                    {[1, 2, 3].map((step) => (
                      <span
                        key={step}
                        className={`transition-colors ${
                          plannerStep === step || plannerStep === 4
                            ? 'text-[#0B1530]'
                            : 'text-[#0B1530]/35'
                        }`}
                      >
                        0{step}
                      </span>
                    ))}
                    {plannerStep > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setPlannerStep(1);
                          setPlannerAnswers({ goal: null, experience: null, days: null });
                        }}
                        className="ml-2 border-b border-[#C8A96A] text-[11px] text-[#7D602B] hover:text-[#0B1530]"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {plannerStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="pt-8"
                    >
                      <p className="font-serif text-2xl text-[#0B1530]">
                        1. What matters most to you over the next 90 days?
                      </p>
                      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {PLANNER_CONFIG.goals.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setPlannerAnswers((prev) => ({ ...prev, goal: opt.id }));
                              setPlannerStep(2);
                            }}
                            className={`flex flex-col items-start rounded-xl border p-5 text-left transition-all duration-200 hover:border-[#C8A96A] hover:bg-[#F4EFE6]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A] ${
                              plannerAnswers.goal === opt.id
                                ? 'border-[#C8A96A] bg-[#F4EFE6]/80'
                                : 'border-[#0B1530]/12 bg-transparent'
                            }`}
                          >
                            <span className="font-serif text-2xl font-medium text-[#0B1530]">
                              {opt.label}
                            </span>
                            <span className="mt-1 text-sm text-[#0B1530]/65">{opt.sub}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {plannerStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="pt-8"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-serif text-2xl text-[#0B1530]">
                          2. How familiar are you with strength training?
                        </p>
                        <button
                          type="button"
                          onClick={() => setPlannerStep(1)}
                          className="text-xs uppercase tracking-[0.15em] text-[#7D602B] hover:text-[#0B1530]"
                        >
                          Back
                        </button>
                      </div>
                      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {PLANNER_CONFIG.experience.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setPlannerAnswers((prev) => ({ ...prev, experience: opt.id }));
                              setPlannerStep(3);
                            }}
                            className="flex flex-col items-start rounded-xl border border-[#0B1530]/12 p-5 text-left transition-all duration-200 hover:border-[#C8A96A] hover:bg-[#F4EFE6]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
                          >
                            <span className="font-serif text-2xl font-medium text-[#0B1530]">
                              {opt.label}
                            </span>
                            <span className="mt-1.5 text-sm leading-relaxed text-[#0B1530]/65">
                              {opt.sub}
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {plannerStep === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="pt-8"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-serif text-2xl text-[#0B1530]">
                          3. How many days per week feel realistic?
                        </p>
                        <button
                          type="button"
                          onClick={() => setPlannerStep(2)}
                          className="text-xs uppercase tracking-[0.15em] text-[#7D602B] hover:text-[#0B1530]"
                        >
                          Back
                        </button>
                      </div>
                      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {PLANNER_CONFIG.days.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setPlannerAnswers((prev) => ({ ...prev, days: opt.id }));
                              setPlannerStep(4);
                            }}
                            className="flex flex-col items-start rounded-xl border border-[#0B1530]/12 p-5 text-left transition-all duration-200 hover:border-[#C8A96A] hover:bg-[#F4EFE6]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
                          >
                            <span className="font-serif text-2xl font-medium text-[#0B1530]">
                              {opt.label}
                            </span>
                            <span className="mt-1.5 text-sm leading-relaxed text-[#0B1530]/65">
                              {opt.sub}
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {plannerStep === 4 && (
                    <motion.div
                      key="step-result"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="pt-8"
                    >
                      <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#C8A96A]/45 bg-[#0B1530] p-7 text-[#FAF7F2] sm:p-9 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C8A96A]">
                            Recommended For You · {recommendation.cadence}
                          </p>
                          <h3 className="mt-2 font-serif text-3xl font-medium text-[#FAF7F2] sm:text-4xl">
                            {recommendation.program.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/80 sm:text-base">
                            {recommendation.rationale}
                          </p>
                        </div>
                        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                          <button
                            type="button"
                            onClick={() => scrollToVisitWithGoal(recommendation.program.goalValue)}
                            className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C8A96A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B1530] transition-colors hover:bg-[#D5B97F] lg:w-auto"
                          >
                            <span>Book a Free Visit</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPlannerStep(1)}
                            className="text-xs text-[#FAF7F2]/75 underline decoration-[#C8A96A] underline-offset-4 hover:text-[#FAF7F2]"
                          >
                            Adjust my answers
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 8. 05 COACHES (4 Portrait Cards with Grayscale-to-Color Hover)
         * ==================================================================== */}
        <section id="coaches" className="border-t border-[#0B1530]/10 py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <RevealLine>
              <div className="flex items-center gap-4">
                <span className="font-serif text-3xl text-[#C8A96A] tabular-nums">05</span>
                <div className="h-[1px] w-12 bg-[#C8A96A]/65" />
                <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#0B1530]/70">
                  Coaches
                </span>
              </div>
            </RevealLine>

            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <RevealLine delay={0.06}>
                <h2
                  className="max-w-xl font-serif text-4xl leading-tight font-medium text-[#0B1530] sm:text-5xl"
                  style={{ textWrap: 'balance' }}
                >
                  Guided by coaches who teach with patience.
                </h2>
              </RevealLine>
              <p className="max-w-md text-sm leading-relaxed text-[#0B1530]/70">
                Led by Jagadeesh and a dedicated team of certified specialists focused on proper form, injury prevention, and long-term confidence.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {COACHES.map((coach, idx) => (
                <RevealLine key={coach.id} delay={idx * 0.07} className="group">
                  <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#C8A96A]/35 bg-[#EFE8DC] shadow-[0_18px_40px_-26px_rgba(11,21,48,0.2)]">
                    <EditorialImage
                      src={coach.image}
                      alt={`${coach.name} — ${coach.specialty}`}
                      variant="coach"
                      label={coach.initials}
                      sublabel={coach.specialty}
                      objectPosition={coach.objectPosition || '50% 20%'}
                      grayscaleHover
                      className="h-full w-full"
                    />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-serif text-2xl font-medium text-[#0B1530]">
                      {coach.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#7D602B]">
                      {coach.specialty}
                    </p>
                    <p className="mt-1 text-xs text-[#0B1530]/60">{coach.certification}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#0B1530]/75 italic">
                      &ldquo;{coach.quote}&rdquo;
                    </p>
                  </div>
                </RevealLine>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 9. MEMBERSHIP (3-Column Pricing + Billing Toggle + Gold "Most Chosen")
         * ==================================================================== */}
        <section id="membership" className="border-t border-[#0B1530]/10 bg-[#F4EFE6]/60 py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <RevealLine>
                  <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7D602B]">
                    Membership
                  </p>
                </RevealLine>
                <RevealLine delay={0.06}>
                  <h2
                    className="mt-3 font-serif text-4xl leading-tight font-medium text-[#0B1530] sm:text-5xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Transparent plans, zero pressure.
                  </h2>
                </RevealLine>
              </div>

              {/* Billing Display Toggle */}
              <div
                role="group"
                aria-label="Billing display toggle"
                className="inline-flex rounded-lg border border-[#0B1530]/15 bg-[#FAF7F2] p-1"
              >
                <button
                  type="button"
                  onClick={() => setBillingView('monthly')}
                  className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                    billingView === 'monthly'
                      ? 'bg-[#0B1530] text-[#FAF7F2]'
                      : 'text-[#0B1530]/70 hover:text-[#0B1530]'
                  }`}
                >
                  Per Month View
                </button>
                <button
                  type="button"
                  onClick={() => setBillingView('full')}
                  className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                    billingView === 'full'
                      ? 'bg-[#0B1530] text-[#FAF7F2]'
                      : 'text-[#0B1530]/70 hover:text-[#0B1530]'
                  }`}
                >
                  Full Term Total
                </button>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
              {MEMBERSHIP_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-2xl bg-[#FAF7F2] p-8 transition-all duration-300 ${
                    plan.featured
                      ? 'border-2 border-[#C8A96A] shadow-[0_28px_64px_-28px_rgba(200,169,106,0.38)] lg:-translate-y-2'
                      : 'border border-[#0B1530]/12'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-3xl font-medium text-[#0B1530]">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7D602B]">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 border-b border-[#0B1530]/10 pb-6">
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-5xl font-medium text-[#0B1530] tabular-nums">
                          {billingView === 'monthly' ? plan.monthlyRate : plan.fullTermRate}
                        </span>
                        <span className="text-xs text-[#0B1530]/60">
                          {billingView === 'monthly' ? '/ month' : 'total'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#0B1530]/60">{plan.fullTermNote}</p>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#0B1530]/75">
                      {plan.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#0B1530]/80">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96A]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={() => scrollToVisitWithGoal(`${plan.name} Membership & Offers`)}
                      className={`w-full rounded-lg py-3.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                        plan.featured
                          ? 'bg-[#0B1530] text-[#FAF7F2] hover:bg-[#16244A]'
                          : 'border border-[#0B1530]/20 text-[#0B1530] hover:border-[#C8A96A] hover:bg-[#F4EFE6]'
                      }`}
                    >
                      Book a Visit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <p className="text-xs text-[#0B1530]/60">
                Sample membership rates shown. Seasonal, student, and family plans available in person.
              </p>
              <button
                type="button"
                onClick={() => scrollToVisitWithGoal('Current Membership Offers')}
                className="text-xs font-medium uppercase tracking-[0.16em] text-[#7D602B] underline decoration-[#C8A96A] underline-offset-4 hover:text-[#0B1530]"
              >
                Ask about current offers
              </button>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 10. REVIEWS (Serif Pull-Quote Slider + 4.9 on Google)
         * ==================================================================== */}
        <section id="reviews" className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1040px] px-6 lg:px-10">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B1530]/10 pb-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Star className="h-4 w-4 fill-[#C8A96A] text-[#C8A96A]" />
                <span className="font-serif text-xl font-medium text-[#0B1530] tabular-nums">
                  {CLUB_INFO.googleRating} on Google
                </span>
                <span aria-hidden="true" className="text-[#0B1530]/35">
                  ·
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-[#7D602B]">
                  {CLUB_INFO.googleReviewCount}+ Reviews
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous member review"
                  onClick={() =>
                    setReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1530]/18 text-[#0B1530] transition-colors hover:border-[#C8A96A]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next member review"
                  onClick={() => setReviewIndex((prev) => (prev + 1) % REVIEWS.length)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1530]/18 text-[#0B1530] transition-colors hover:border-[#C8A96A]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-10 min-h-[250px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={currentReview.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7D602B]">
                      {currentReview.theme}
                    </p>
                    <span aria-hidden="true" className="font-serif text-6xl leading-none text-[#C8A96A]/45">
                      &ldquo;
                    </span>
                  </div>
                  <p className="mt-2 font-serif text-3xl leading-[1.28] font-normal text-[#0B1530] sm:text-4xl">
                    &ldquo;{currentReview.quote}&rdquo;
                  </p>
                  <footer className="mt-8 flex items-center gap-3 text-sm text-[#0B1530]/75">
                    <span className="font-medium text-[#0B1530]">{currentReview.author}</span>
                    <span aria-hidden="true" className="text-[#C8A96A]">
                      ·
                    </span>
                    <span>{currentReview.context}</span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Slide Indicators */}
            <div className="mt-8 flex items-center gap-2.5">
              {REVIEWS.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  aria-label={`Read review ${idx + 1}`}
                  onClick={() => setReviewIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    reviewIndex === idx ? 'w-8 bg-[#C8A96A]' : 'w-2.5 bg-[#0B1530]/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 11. FAQ (Minimal Plus/Minus Accordion)
         * ==================================================================== */}
        <section id="faq" className="border-t border-[#0B1530]/10 bg-[#F4EFE6]/50 py-20 sm:py-24">
          <div className="mx-auto max-w-[1040px] px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7D602B]">
                  Questions
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium text-[#0B1530]">
                  Before your first visit.
                </h2>
              </div>

              <div className="divide-y divide-[#0B1530]/12 border-y border-[#0B1530]/12 lg:col-span-8">
                {FAQS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="py-5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
                      >
                        <span className="font-serif text-xl font-medium text-[#0B1530] sm:text-2xl">
                          {item.question}
                        </span>
                        <span className="shrink-0 text-[#7D602B]">
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-sm leading-relaxed text-[#0B1530]/75 sm:text-base">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 12. 06 VISIT US (Dark Navy Section + Booking Form + KPHB Map Card)
         * ==================================================================== */}
        <section id="visit" className="bg-[#0B1530] py-20 text-[#FAF7F2] sm:py-28">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <div className="flex items-center gap-4">
              <span className="font-serif text-3xl text-[#C8A96A] tabular-nums">06</span>
              <div className="h-[1px] w-12 bg-[#C8A96A]/65" />
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#C8A96A]">
                Visit Us
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Details, Quick Actions & Booking Form */}
              <div className="lg:col-span-6">
                <h2
                  className="font-serif text-4xl leading-tight font-medium tracking-[0.01em] text-[#FAF7F2] sm:text-5xl"
                  style={{ textWrap: 'balance' }}
                >
                  Step onto the floor in KPHB Phase 3.
                </h2>

                <div className="mt-7 space-y-3 text-sm leading-relaxed text-[#FAF7F2]/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96A]" />
                    <p>{CLUB_INFO.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#C8A96A]" />
                    <a
                      href={CLUB_INFO.phoneHref}
                      className="tabular-nums transition-colors hover:text-[#C8A96A]"
                    >
                      {CLUB_INFO.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#C8A96A]" />
                    <p>{CLUB_INFO.hoursLabel}</p>
                  </div>
                </div>

                {/* Quick Contact Action Buttons */}
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={CLUB_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#C8A96A]/60 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:border-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#0B1530]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Directions</span>
                  </a>
                  <a
                    href={CLUB_INFO.phoneHref}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#FAF7F2]/20 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:border-[#C8A96A]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
                    <span>Call</span>
                  </a>
                  <a
                    href={CLUB_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#FAF7F2]/20 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:border-[#C8A96A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#C8A96A]" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {/* Booking Form */}
                <div className="mt-10 rounded-2xl border border-[#FAF7F2]/14 bg-[#081026] p-6 sm:p-8">
                  {bookingSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-6"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A96A] text-[#C8A96A]">
                        <Check className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-serif text-3xl font-medium text-[#FAF7F2]">
                        Your visit is requested, {bookingForm.name.trim()}.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/75">
                        We have noted your interest in{' '}
                        <span className="text-[#C8A96A]">{bookingForm.goal}</span> for{' '}
                        <span className="text-[#FAF7F2]">{bookingForm.preferredTime}</span>. Our front
                        desk will reach out on{' '}
                        <span className="tabular-nums">{bookingForm.phone}</span> shortly, or feel
                        free to call{' '}
                        <a href={CLUB_INFO.phoneHref} className="underline decoration-[#C8A96A]">
                          {CLUB_INFO.phoneDisplay}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setBookingSubmitted(false);
                          setBookingForm((prev) => ({ ...prev, name: '', phone: '' }));
                        }}
                        className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-[#C8A96A] underline underline-offset-4"
                      >
                        Book another visit
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} noValidate className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif text-2xl font-medium text-[#FAF7F2]">
                          Book a Free Visit
                        </h3>
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#C8A96A]">
                          No obligation
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="visit-name"
                            className="block text-xs uppercase tracking-[0.14em] text-[#FAF7F2]/70"
                          >
                            Full Name
                          </label>
                          <input
                            id="visit-name"
                            type="text"
                            value={bookingForm.name}
                            onChange={(e) => {
                              setBookingForm((prev) => ({ ...prev, name: e.target.value }));
                              if (bookingErrors.name) {
                                setBookingErrors((prev) => ({ ...prev, name: '' }));
                              }
                            }}
                            placeholder="Your name"
                            className="mt-1.5 w-full rounded-lg border border-[#FAF7F2]/18 bg-[#0B1530] px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#C8A96A] focus:outline-none"
                          />
                          {bookingErrors.name && (
                            <p className="mt-1 text-xs text-[#E8A598]">{bookingErrors.name}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="visit-phone"
                            className="block text-xs uppercase tracking-[0.14em] text-[#FAF7F2]/70"
                          >
                            Phone Number
                          </label>
                          <input
                            id="visit-phone"
                            type="tel"
                            value={bookingForm.phone}
                            onChange={(e) => {
                              setBookingForm((prev) => ({ ...prev, phone: e.target.value }));
                              if (bookingErrors.phone) {
                                setBookingErrors((prev) => ({ ...prev, phone: '' }));
                              }
                            }}
                            placeholder="10-digit mobile number"
                            className="mt-1.5 w-full rounded-lg border border-[#FAF7F2]/18 bg-[#0B1530] px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 tabular-nums focus:border-[#C8A96A] focus:outline-none"
                          />
                          {bookingErrors.phone && (
                            <p className="mt-1 text-xs text-[#E8A598]">{bookingErrors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="visit-goal"
                            className="block text-xs uppercase tracking-[0.14em] text-[#FAF7F2]/70"
                          >
                            Primary Goal
                          </label>
                          <select
                            id="visit-goal"
                            value={bookingForm.goal}
                            onChange={(e) =>
                              setBookingForm((prev) => ({ ...prev, goal: e.target.value }))
                            }
                            className="mt-1.5 w-full rounded-lg border border-[#FAF7F2]/18 bg-[#0B1530] px-3.5 py-2.5 text-sm text-[#FAF7F2] focus:border-[#C8A96A] focus:outline-none"
                          >
                            <option value="Free Club Visit">Free Club Visit</option>
                            <option value="Personal Coaching">Personal Coaching</option>
                            <option value="Weight Loss Journey">Weight Loss Journey</option>
                            <option value="Strength & Muscle">Strength &amp; Muscle</option>
                            <option value="Functional Fitness">Functional Fitness</option>
                            <option value="Nutrition Guidance">Nutrition Guidance</option>
                            <option value="Monthly Membership & Offers">
                              Monthly Membership &amp; Offers
                            </option>
                            <option value="Quarterly Membership & Offers">
                              Quarterly Membership &amp; Offers
                            </option>
                            <option value="Annual Membership & Offers">
                              Annual Membership &amp; Offers
                            </option>
                            <option value="Current Membership Offers">
                              Current Membership Offers
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="visit-time"
                            className="block text-xs uppercase tracking-[0.14em] text-[#FAF7F2]/70"
                          >
                            Preferred Time
                          </label>
                          <select
                            id="visit-time"
                            value={bookingForm.preferredTime}
                            onChange={(e) =>
                              setBookingForm((prev) => ({ ...prev, preferredTime: e.target.value }))
                            }
                            className="mt-1.5 w-full rounded-lg border border-[#FAF7F2]/18 bg-[#0B1530] px-3.5 py-2.5 text-sm text-[#FAF7F2] focus:border-[#C8A96A] focus:outline-none"
                          >
                            <option value="Morning (6 AM – 10 AM)">Morning (6 AM – 10 AM)</option>
                            <option value="Midday (10 AM – 4 PM)">Midday (10 AM – 4 PM)</option>
                            <option value="Evening (6 PM – 8:30 PM)">Evening (6 PM – 8:30 PM)</option>
                            <option value="Late Evening (8:30 PM – 10 PM)">
                              Late Evening (8:30 PM – 10 PM)
                            </option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C8A96A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1530] transition-colors hover:bg-[#D5B97F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
                      >
                        <Calendar className="h-4 w-4" />
                        <span>Request My Free Visit</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Right Column: KPHB Phase 3 Architectural Map Card */}
              <div className="lg:col-span-6">
                <VisitMapCard
                  address={CLUB_INFO.address}
                  directionsUrl={CLUB_INFO.directionsUrl}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
       * 13. FOOTER
       * ==================================================================== */}
      <footer className="border-t border-[#FAF7F2]/10 bg-[#0B1530] pb-24 pt-14 text-[#FAF7F2] md:pb-14">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-10 border-b border-[#FAF7F2]/12 pb-12 lg:flex-row lg:items-end">
            <div>
              <p className="font-serif text-5xl font-medium tracking-tight text-[#FAF7F2] sm:text-6xl">
                Your Arena awaits.
              </p>
              <p className="mt-3 text-sm text-[#FAF7F2]/65">
                {CLUB_INFO.shortAddress} · {CLUB_INFO.hoursLabel}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.18em] text-[#FAF7F2]/75">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-[#C8A96A]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs text-[#FAF7F2]/55">
              &copy; {new Date().getFullYear()} {CLUB_INFO.brandPrimary} {CLUB_INFO.brandSecondary}. KPHB Phase 3, Hyderabad.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arena Fitness on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF7F2]/15 text-[#FAF7F2]/75 transition-colors hover:border-[#C8A96A] hover:text-[#C8A96A]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arena Fitness on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF7F2]/15 text-[#FAF7F2]/75 transition-colors hover:border-[#C8A96A] hover:text-[#C8A96A]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={CLUB_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arena Fitness on Google Maps"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF7F2]/15 text-[#FAF7F2]/75 transition-colors hover:border-[#C8A96A] hover:text-[#C8A96A]"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
       * MOBILE FLOATING PILL-SHAPED BOTTOM BAR (Call, WhatsApp, Book a Visit)
       * ==================================================================== */}
      <div className="fixed inset-x-0 bottom-3 z-30 flex justify-center px-4 md:hidden">
        <div className="flex items-center gap-1.5 rounded-full border border-[#C8A96A]/55 bg-[#0B1530]/95 p-1.5 text-[#FAF7F2] shadow-[0_14px_32px_-8px_rgba(11,21,48,0.45)] backdrop-blur-md">
          <a
            href={CLUB_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
          >
            <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
            <span>Call</span>
          </a>
          <a
            href={CLUB_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#C8A96A]" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => scrollToVisitWithGoal('Free Club Visit')}
            className="inline-flex items-center whitespace-nowrap rounded-full bg-[#C8A96A] px-4 py-2 text-xs font-semibold text-[#0B1530]"
          >
            Book a Visit
          </button>
        </div>
      </div>
    </div>
  );
}
