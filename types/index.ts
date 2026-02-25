export interface Scheme {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  eligibility: {
    ageMin: number;
    ageMax: number;
    incomeMax: number;
    occupation: string[];
    occupationHi: string[];
    location: string[];
  };
  documents: string[];
  documentsHi: string[];
  steps: string[];
  stepsHi: string[];
  officialLink: string;
  category: string;
  categoryHi: string;
}

export interface UserProfile {
  age: number;
  income: number;
  occupation: string;
  location: string;
}
