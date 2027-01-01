import React from 'react';
import type { AppId } from '../../data/portfolioData';
import { FinderApp } from './FinderApp';
import { KundanAIApp } from './KundanAIApp';
import { NotesApp } from './NotesApp';
import { ProjectsApp } from './ProjectsApp';
import { ExperienceApp } from './ExperienceApp';
import { SkillsApp } from './SkillsApp';
import { AchievementsApp } from './AchievementsApp';
import { EducationApp } from './EducationApp';
import { ResumeApp } from './ResumeApp';
import { TerminalApp } from './TerminalApp';
import { MailApp } from './MailApp';
import { SettingsApp } from './SettingsApp';

interface AppRendererProps {
  appId: AppId;
}

export const AppRenderer: React.FC<AppRendererProps> = ({ appId }) => {
  switch (appId) {
    case 'finder':
      return <FinderApp />;
    case 'ai':
      return <KundanAIApp />;
    case 'notes':
      return <NotesApp />;
    case 'projects':
      return <ProjectsApp />;
    case 'experience':
      return <ExperienceApp />;
    case 'skills':
      return <SkillsApp />;
    case 'achievements':
      return <AchievementsApp />;
    case 'education':
      return <EducationApp />;
    case 'resume':
      return <ResumeApp />;
    case 'terminal':
      return <TerminalApp />;
    case 'mail':
      return <MailApp />;
    case 'settings':
      return <SettingsApp />;
  }
};
