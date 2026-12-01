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
        src: '/food-app-preview.png',
        alt: 'Food Delivery App UI screens',
        label: 'App Screens',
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
        src: '/radiology-app-preview.png',
        alt: 'Radiology & Laboratory Management System screens',
        label: 'App Screens',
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
];
