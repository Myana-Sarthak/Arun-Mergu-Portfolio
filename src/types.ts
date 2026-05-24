/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  category: string;
  title: string;
  client: string;
  year: string;
  role: string;
  description: string;
  image: string;
  aspectRatio?: string;
  stats?: { label: string; value: string };
  keyDeliverables?: string[];
  externalUrl?: string;
}

export interface TimelineItem {
  id: string;
  type: 'education' | 'experience';
  title: string;
  subtitle: string;
  period: string;
  location?: string;
  details?: string[];
  iconName: string;
  current?: boolean;
}

export interface SkillItem {
  name: string;
  category: 'core' | 'software' | 'ui-ux';
  level: number; // percentage
  iconName: string;
  color: string; // Tailwind accent color class, e.g. 'from-cyan-500 to-blue-500'
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  items: string[];
  iconName: string;
  accentClass: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company?: string;
  quote: string;
  rating: number;
  avatarSeed: string; // for custom avatars
}
