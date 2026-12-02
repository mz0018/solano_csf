export type DocxRatings = {
  accessFacilities: number;
  assurance: number;
  communication: number;
  costs: number;
  integrity: number;
  outcome: number;
  reliability: number;
  responsiveness: number;
}

export type DocxFeedbackItem = {
  _id: string;
  service: string | string[];
  comments: string;
  client: {
    address: string;
    affiliation: string;
    ageGroup: string;
    employmentStatus: string;
    gender: string;
  };
  ratings: DocxRatings
  createdAt: Date;
}

export type DocxInputRequest = {
  chartImages: string[];
  feedback: DocxFeedbackItem[];
  selectedOfficeName?: string;
  selectedDateFrom?: string;
  selectedDateTo?: string;
  serviceTransactions: { service: string; totalTransactions: number }[]; 
  services: { service: string; type: string }[];
};
