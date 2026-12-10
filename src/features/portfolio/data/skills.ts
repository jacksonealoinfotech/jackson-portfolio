import type { SkillCategory } from '@/features/portfolio/types';

/**
 * Skills are shown as "element" tiles grouped by category.
 * No percentage bars on purpose — add/remove tools freely.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    description: 'Cross-platform apps from a single, well-structured codebase.',
    skills: [
      { name: 'Flutter', symbol: 'Fl', color: '#54C5F8' },
      { name: 'Dart', symbol: 'Dt', color: '#0175C2' },
      { name: 'Firebase', symbol: 'Fb', color: '#FFCA28' },
      { name: 'Push Notifications', symbol: 'Pn', color: '#F97316' },
      { name: 'BLoC', symbol: 'Bl', color: '#A78BFA', note: 'state management' },
      { name: 'Dio', symbol: 'Di', color: '#0EA5E9', note: 'networking' },
      { name: 'Clean Architecture', symbol: 'Ca', color: '#C084FC', note: 'feature-first' },
      { name: 'REST API Integration', symbol: 'Ri', color: '#34D399' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Fast, accessible interfaces with modern React tooling.',
    skills: [
      { name: 'React.js', symbol: 'Re', color: '#61DAFB' },
      { name: 'Next.js', symbol: 'Nx', color: '#F5F5F7' },
      { name: 'TypeScript', symbol: 'Ts', color: '#3178C6' },
      { name: 'JavaScript', symbol: 'Js', color: '#F7DF1E' },
      { name: 'HTML5', symbol: 'Ht', color: '#E34F26' },
      { name: 'CSS3', symbol: 'Cs', color: '#2965F1' },
      { name: 'Tailwind CSS', symbol: 'Tw', color: '#38BDF8' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Typed, documented APIs and the services behind them.',
    skills: [
      { name: 'Python', symbol: 'Py', color: '#FFD43B' },
      { name: 'FastAPI', symbol: 'Fa', color: '#05998B' },
      { name: 'REST API Development', symbol: 'Ra', color: '#8B5CF6' },
      { name: 'Authentication', symbol: 'Au', color: '#F472B6' },
      { name: 'API Integration', symbol: 'Ai', color: '#22D3EE' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description: 'The everyday toolkit for shipping and collaborating.',
    skills: [
      { name: 'Git', symbol: 'Gt', color: '#F05032' },
      { name: 'GitHub', symbol: 'Gh', color: '#E6EDF3' },
      { name: 'Postman', symbol: 'Pm', color: '#FF6C37' },
      { name: 'VS Code', symbol: 'Vs', color: '#3B9EEA' },
      { name: 'Figma', symbol: 'Fg', color: '#A259FF' },
      { name: 'AI Development Tools', symbol: 'AI', color: '#C4B5FD' },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills);
