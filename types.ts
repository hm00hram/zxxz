
export interface WorkExperience {
  id: string;
  title: string;
  hotel: string;
  location: string;
  period: string;
  details: string[];
  imageUrl: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'Culinary' | 'Management' | 'Safety';
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
