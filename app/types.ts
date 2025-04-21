import { IconType } from 'react-icons/lib';

export type ToolType =
  | 'Tech Stack'
  | 'Build & Test'
  | 'Software & Collaboration';

export type Tool = {
  name: string;
  icon: IconType;
};

export type Company = {
  name: string;
  logoPath: string;
};

export type Project = {
  name: string;
  link: string;
  logo: string;
  appTreatment?: boolean;
  images: string[];
  tools: Tool[];
  info: React.ReactNode;
};
