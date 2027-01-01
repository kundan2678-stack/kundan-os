import type { AppId } from './portfolioData';
import type { WallpaperId } from '../store/useOSStore';

export interface AppDefinition {
  id: AppId;
  label: string;
  dockLabel: string;
  description: string;
  version: string;
  size: string;
  created: string;
  lastOpened: string;
  shortcut: string;
}

export const APPS_LIST: AppDefinition[] = [
  {
    id: 'finder',
    label: 'Finder',
    dockLabel: 'Finder',
    description: 'Browse all applications, documents, portfolio folders & bio.',
    version: 'v2.6.0',
    size: '14.2 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 9:00 PM',
    shortcut: '⌘1',
  },
  {
    id: 'ai',
    label: 'KUNDAN AI',
    dockLabel: 'KUNDAN AI',
    description:
      'Personal AI assistant grounded in Kundan’s portfolio, skills & journey.',
    version: 'v1.4.0',
    size: '18.6 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:55 PM',
    shortcut: '⌘2',
  },
  {
    id: 'notes',
    label: 'Notes',
    dockLabel: 'Notes',
    description: 'Profile notes, engineering philosophy, ideas & quick thoughts.',
    version: 'v1.2.0',
    size: '8.4 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:42 PM',
    shortcut: '⌘3',
  },
  {
    id: 'projects',
    label: 'Projects',
    dockLabel: 'Projects',
    description: 'Interactive showcase of AI / ML and Full-Stack products.',
    version: 'v2.1.0',
    size: '24.8 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:40 PM',
    shortcut: '⌘4',
  },
  {
    id: 'experience',
    label: 'Experience',
    dockLabel: 'Experience',
    description: 'Internships, engineering roles & real-world product impact.',
    version: 'v1.1.0',
    size: '6.2 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:30 PM',
    shortcut: '⌘5',
  },
  {
    id: 'skills',
    label: 'Skills',
    dockLabel: 'Skills',
    description: 'Technologies, frameworks, and tools across AI & Full-Stack.',
    version: 'v1.5.0',
    size: '9.1 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:25 PM',
    shortcut: '⌘6',
  },
  {
    id: 'achievements',
    label: 'Achievements',
    dockLabel: 'Achievements',
    description: 'Hackathons, wins, certifications & recognitions.',
    version: 'v1.0.4',
    size: '5.8 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:15 PM',
    shortcut: '⌘7',
  },
  {
    id: 'education',
    label: 'Education',
    dockLabel: 'Education',
    description: 'Poornima University academic journey & certifications.',
    version: 'v1.0.2',
    size: '5.4 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:10 PM',
    shortcut: '⌘8',
  },
  {
    id: 'resume',
    label: 'Resume',
    dockLabel: 'Resume',
    description: 'Formatted interactive resume preview with instant PDF export.',
    version: 'v2.0.0',
    size: '4.1 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:05 PM',
    shortcut: '⌘9',
  },
  {
    id: 'terminal',
    label: 'Terminal',
    dockLabel: 'Terminal',
    description: 'Interactive kundan@macos ~ % zsh shell for developers.',
    version: 'v3.0.1',
    size: '7.5 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 8:00 PM',
    shortcut: '⌥T',
  },
  {
    id: 'mail',
    label: 'Mail',
    dockLabel: 'Mail',
    description: 'Dedicated composer & direct channels to reach Kundan.',
    version: 'v1.3.0',
    size: '11.0 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Unread (1)',
    shortcut: '⌥M',
  },
  {
    id: 'settings',
    label: 'Settings',
    dockLabel: 'Settings',
    description: 'Customize wallpapers, glassmorphism blur & OS appearance.',
    version: 'v2.0.0',
    size: '10.2 MB',
    created: 'Jan 1, 2027',
    lastOpened: 'Today, 7:50 PM',
    shortcut: '⌥,',
  },
];

export const APP_MAP: Record<AppId, AppDefinition> = APPS_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<AppId, AppDefinition>
);

export interface WallpaperPreset {
  id: WallpaperId;
  name: string;
  subtitle: string;
  imageUrl?: string;
  fallbackGradient: string;
  previewGradient: string;
}

export const WALLPAPER_PRESETS: WallpaperPreset[] = [
  {
    id: 'starry-coast',
    name: 'Starry Coast',
    subtitle: 'Midnight cobalt ocean & stars',
    imageUrl: '/wallpapers/starry-coast.jpg',
    fallbackGradient:
      'radial-gradient(ellipse at 25% 18%, #102a5c 0%, #071330 48%, #030714 100%)',
    previewGradient:
      'linear-gradient(155deg, #0b1b42 0%, #103a7a 55%, #071326 100%)',
  },
  {
    id: 'sequoia-dusk',
    name: 'Sequoia Dusk',
    subtitle: 'Twilight pines & amber ridge',
    imageUrl: '/wallpapers/sequoia-dusk.jpg',
    fallbackGradient:
      'linear-gradient(180deg, #0b132b 0%, #2a2448 52%, #7d4a50 85%, #12151f 100%)',
    previewGradient:
      'linear-gradient(180deg, #131b38 0%, #48325e 58%, #b36b5e 100%)',
  },
  {
    id: 'sonoma-horizon',
    name: 'Sonoma Horizon',
    subtitle: 'Blue-hour valley mist & hills',
    imageUrl: '/wallpapers/sonoma-horizon.jpg',
    fallbackGradient:
      'linear-gradient(180deg, #0d1b38 0%, #153e5c 55%, #0b1a24 100%)',
    previewGradient:
      'linear-gradient(180deg, #0f2147 0%, #165e63 60%, #0a191e 100%)',
  },
  {
    id: 'ventura-bloom',
    name: 'Ventura Bloom',
    subtitle: 'Sculptural obsidian & amber glass',
    imageUrl: '/wallpapers/ventura-bloom.jpg',
    fallbackGradient:
      'radial-gradient(circle at 45% 45%, rgba(245,158,11,0.28), rgba(59,130,246,0.22), #050507 75%)',
    previewGradient:
      'linear-gradient(135deg, #0a0a0e 0%, #92400e 50%, #1e3a8a 100%)',
  },
  {
    id: 'monterey-canyon',
    name: 'Monterey Canyon',
    subtitle: 'Layered royal indigo & neon rim',
    imageUrl: '/wallpapers/monterey-canyon.jpg',
    fallbackGradient:
      'linear-gradient(180deg, #090418 0%, #2e1065 55%, #701a75 85%, #0b0518 100%)',
    previewGradient:
      'linear-gradient(180deg, #12062a 0%, #4c1d95 55%, #be185d 100%)',
  },
  {
    id: 'alpine-midnight',
    name: 'Alpine Midnight',
    subtitle: 'Milky Way reflection on mountain lake',
    imageUrl: '/wallpapers/alpine-midnight.jpg',
    fallbackGradient:
      'linear-gradient(180deg, #081226 0%, #1e293b 50%, #060b16 100%)',
    previewGradient:
      'linear-gradient(180deg, #0f172a 0%, #334155 55%, #020617 100%)',
  },
  {
    id: 'deep-space-mesh',
    name: 'Deep Space Mesh',
    subtitle: 'Aurora indigo nebula field',
    fallbackGradient:
      'radial-gradient(circle at 20% 25%, rgba(225,29,72,0.26), transparent 45%), radial-gradient(circle at 80% 75%, rgba(10,132,255,0.30), transparent 48%), radial-gradient(circle at 55% 40%, rgba(191,90,242,0.22), transparent 40%), linear-gradient(135deg, #040612 0%, #0a1026 50%, #060414 100%)',
    previewGradient:
      'linear-gradient(135deg, #1f0a2e 0%, #071a3e 55%, #050814 100%)',
  },
  {
    id: 'minimal-obsidian',
    name: 'Minimal Obsidian',
    subtitle: 'Architectural dark studio glass',
    fallbackGradient:
      'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 60%), linear-gradient(180deg, #0a0b0f 0%, #050507 100%)',
    previewGradient:
      'linear-gradient(160deg, #1f222a 0%, #090a0d 65%, #040406 100%)',
  },
];
