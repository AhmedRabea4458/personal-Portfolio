import type { ElementType } from 'react';
import { Layers, Network } from 'lucide-react';
import { SiCloudinary, SiDart, SiFirebase, SiFlutter } from 'react-icons/si';

export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface ProjectTechnology {
  label: string;
  icon?: ElementType;
  color?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label?: string;
}

export interface ProjectCaseStudy {
  overview: string;
  architectureNotes?: string;
  roles?: string[];
  features?: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  /**
   * Set `featured: true` on at most one project to display it in the
   * full-width featured slot above the regular project grid.
   */
  featured?: boolean;
  architecture?: string;
  technologies: ProjectTechnology[];
  screenshots?: ProjectScreenshot[];
  gradient?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  caseStudy?: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    id: 'food-delivery-app',
    title: 'Food Delivery App',
    description:
      'A full-featured food delivery application built with Flutter using MVVM architecture and Riverpod for state management. Integrated REST APIs for dynamic data and optimized UI performance for a seamless user experience.',
    status: 'completed',
    architecture: 'MVVM · Riverpod',
    technologies: [
      { label: 'Flutter', icon: SiFlutter, color: 'text-[#02569B]' },
      { label: 'Dart', icon: SiDart, color: 'text-[#0175C2]' },
      { label: 'Riverpod', icon: Layers, color: 'text-[#06B6D4]' },
      { label: 'REST API', icon: Network, color: 'text-primary' },
    ],
    screenshots: [
      {
        src: '/projects/food-home.jpg',
        alt: 'Hungry? Food Delivery App home screen with search, categories, and burger menu',
        label: 'Home',
      },
      {
        src: '/projects/food-cart.jpg',
        alt: 'Food Delivery App shopping cart with item quantities and checkout total',
        label: 'Cart',
      },
      {
        src: '/projects/food-order-history.jpg',
        alt: 'Food Delivery App order history showing confirmed orders and totals',
        label: 'Order History',
      },
      {
        src: '/projects/food-profile.jpg',
        alt: 'Food Delivery App user profile screen',
        label: 'Profile',
      },
      {
        src: '/projects/food-login.jpg',
        alt: 'Hungry? Food Delivery App login screen',
        label: 'Login',
      },
    ],
    gradient: 'from-blue-600 to-cyan-500',
    repositoryUrl: 'https://github.com/AhmedRabea4458/FoodApp',
    demoUrl:
      'https://www.linkedin.com/posts/ahmedrabea886_flutter-riverpod-mvvm-activity-7414607003710627840-t7WT',
    demoLabel: 'LinkedIn Showcase',
    caseStudy: {
      overview:
        'A full-featured food delivery application built with Flutter using MVVM architecture and Riverpod for state management, integrating REST APIs for dynamic data.',
      architectureNotes: 'Structured with MVVM separation and Riverpod state management.',
    },
  },
  {
    id: 'ecommerce-app',
    title: 'E-commerce App',
    description:
      'A scalable e-commerce mobile application with role-based functionality built using Flutter and Firebase. Implemented state management with Bloc/Cubit and structured the codebase using clean architecture patterns for long-term maintainability.',
    status: 'completed',
    architecture: 'Clean Architecture · Bloc/Cubit',
    technologies: [
      { label: 'Flutter', icon: SiFlutter, color: 'text-[#02569B]' },
      { label: 'Firebase', icon: SiFirebase, color: 'text-[#FFCA28]' },
      { label: 'Firestore', icon: SiFirebase, color: 'text-[#FFA000]' },
      { label: 'Bloc/Cubit', icon: Layers, color: 'text-[#7C3AED]' },
    ],
    screenshots: [
      {
        src: '/projects/ecommerce-home-dark.jpg',
        alt: 'MobiTech E-commerce App dark mode home screen with product search and categories',
        label: 'Home',
      },
      {
        src: '/projects/ecommerce-cart-dark.jpg',
        alt: 'MobiTech E-commerce App dark mode shopping cart and payment summary',
        label: 'Cart',
      },
      {
        src: '/projects/ecommerce-my-products.jpg',
        alt: 'MobiTech Admin My Products management screen',
        label: 'My Products',
      },
      {
        src: '/projects/ecommerce-add-product.jpg',
        alt: 'MobiTech Admin Add Product creation form',
        label: 'Add Product',
      },
      {
        src: '/projects/ecommerce-login.png',
        alt: 'MobiTech E-commerce App login screen',
        label: 'Login',
      },
      {
        src: '/projects/ecommerce-profile.jpg',
        alt: 'MobiTech E-commerce App profile and settings screen',
        label: 'Profile',
      },
    ],
    gradient: 'from-violet-600 to-fuchsia-500',
    repositoryUrl: 'https://github.com/AhmedRabea4458/Ecommerce_app',
    demoUrl:
      'https://www.linkedin.com/posts/ahmedrabea886_flutter-ecommerce-mobiledevelopment-activity-7407539410470285312-3d12',
    demoLabel: 'LinkedIn Showcase',
    caseStudy: {
      overview:
        'A scalable e-commerce mobile application with role-based functionality built with Flutter, Firebase, and Cloud Firestore.',
      architectureNotes: 'Clean architecture structure with Bloc/Cubit state management.',
    },
  },
  {
    id: 'radiology-lab-system',
    title: 'Radiology & Laboratory Management System',
    description:
      'A realtime hospital workflow management system built with Flutter and Firebase for handling radiology and laboratory operations between patients, doctors, and admins.',
    status: 'completed',
    architecture: 'Clean Architecture · Cubit',
    technologies: [
      { label: 'Flutter', icon: SiFlutter, color: 'text-[#02569B]' },
      { label: 'Firebase', icon: SiFirebase, color: 'text-[#FFCA28]' },
      { label: 'Firestore', icon: SiFirebase, color: 'text-[#FFA000]' },
      { label: 'Cubit', icon: Layers, color: 'text-[#7C3AED]' },
      { label: 'Clean Architecture', icon: Layers, color: 'text-[#06B6D4]' },
      { label: 'Cloudinary', icon: SiCloudinary, color: 'text-[#3448C5]' },
    ],
    screenshots: [
      {
        src: '/projects/radiology-patient-dashboard.jpg',
        alt: 'Patient dashboard showing appointment statistics and quick actions',
        label: 'Patient Home',
      },
      {
        src: '/projects/radiology-book-appointment.jpg',
        alt: 'Book Appointment screen for selecting Radiology or Laboratory test type and date',
        label: 'Book Appointment',
      },
      {
        src: '/projects/radiology-my-appointments.jpg',
        alt: 'My Appointments screen with status filters and approval tracking',
        label: 'Appointments',
      },
      {
        src: '/projects/radiology-doctor-dashboard.jpg',
        alt: 'Doctor dashboard showing pending reviews and critical cases',
        label: 'Doctor Home',
      },
      {
        src: '/projects/radiology-queue-management.jpg',
        alt: 'Queue Management screen for calling and serving patients',
        label: 'Queue',
      },
    ],
    gradient: 'from-teal-600 to-emerald-500',
    repositoryUrl: 'https://github.com/tahtawy1/radiology_and_lab_app',
    demoUrl:
      'https://www.linkedin.com/posts/ahmedrabea886_flutter-firebase-cleanarchitecture-ugcPost-7462662812176310272-Krsr/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFtq-RwBLyNLnBFzk7ZmWa37XXrEdyqxZiI',
    demoLabel: 'LinkedIn Showcase',
    caseStudy: {
      overview:
        'A realtime hospital workflow management system built with Flutter and Firebase for handling radiology and laboratory operations.',
      architectureNotes:
        'Clean Architecture with Cubit state management, Firestore realtime data, and Cloudinary media storage.',
      roles: ['Patient', 'Doctor', 'Admin'],
    },
  },
  {
    id: 'wallety-shop',
    title: 'Wallety Shop',
    description:
      'A Flutter application for managing a Vodafone Cash and InstaPay shop, supporting active shift tracking, multi-wallet balances, cash drawer accounting, deposit and withdrawal transactions, customer credit, and shift summaries.',
    status: 'completed',
    technologies: [
      { label: 'Flutter', icon: SiFlutter, color: 'text-[#02569B]' },
      { label: 'Dart', icon: SiDart, color: 'text-[#0175C2]' },
    ],
    screenshots: [
      {
        src: '/projects/wallety-dashboard.jpg',
        alt: 'Wallety Shop Arabic RTL dashboard showing active shift and current wallet, InstaPay, and cash drawer balances',
        label: 'Dashboard',
      },
      {
        src: '/projects/wallety-wallets.jpg',
        alt: 'Wallet management screen with cash drawer, active wallets, and archived tabs',
        label: 'Wallets',
      },
      {
        src: '/projects/wallety-add-transaction.jpg',
        alt: 'Add transaction screen supporting deposit or withdrawal across Vodafone Cash and InstaPay',
        label: 'New Transaction',
      },
      {
        src: '/projects/wallety-transaction-details.jpg',
        alt: 'Transaction fee, phone number, notes, timestamp, and credit toggle fields',
        label: 'Fees & Credit',
      },
      {
        src: '/projects/wallety-transactions-history.jpg',
        alt: 'Transactions history with search and filters by type, provider, and date',
        label: 'History',
      },
      {
        src: '/projects/wallety-debts.jpg',
        alt: 'Customer debts and shop payables ledger with call and message actions',
        label: 'Debts',
      },
      {
        src: '/projects/wallety-shift-details.jpg',
        alt: 'Shift details summary with opening/closing cash drawer, wallet balances, and print option',
        label: 'Shift Summary',
      },
    ],
    gradient: 'from-cyan-600 to-indigo-500',
    caseStudy: {
      overview:
        'An Arabic RTL Flutter application built for daily operations of a Vodafone Cash and InstaPay shop, tracking cash drawer balances, multiple wallets, transactions, customer credit, and shift closures.',
      features: [
        'Active shift tracking with opening and closing cash drawer reconciliation',
        'Multi-wallet and InstaPay balance management with active and archived views',
        'Deposit and withdrawal logging with commission and network fee fields',
        'Searchable transaction history filtered by type, provider, and date',
        'Customer credit and shop payables ledger with direct call and SMS actions',
        'Printable shift summary covering drawer, wallet, InstaPay, and transaction totals',
      ],
    },
  },
];
