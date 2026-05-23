export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  tags: string[];
  techs: string[];
  specs: {
    mcu?: string;
    sensors?: string[];
    actuators?: string[];
    languages?: string[];
    achievements?: string[];
  };
  codeSnippet?: string;
  schematics?: string[];
}

export interface TimelineExperience {
  id: string;
  year: string;
  title: string;
  description: string;
  role?: string;
  team?: string;
  tags?: string[];
}

export interface Certification {
  id: string;
  title: string;
  subtitle: string;
  type: 'award' | 'cert';
  organization: string;
  year: string;
}
