export interface ContentSection {
  id: string;
  heading: string;
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    text: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
  heroBadge: string;
  heroIntro: string;
  heroImage: {
    src: string;
    alt: string;
  };
  whenProNeeded: string[];
  processSteps: ProcessStep[];
  sections: ContentSection[];
  callerReadyNotes: string[];
  faqs: FaqItem[];
  relatedServiceSlugs: string[];
  relatedLocationSlugs: string[];
  externalAuthorityKey: "epaGuide" | "epaCommercial" | "cdcMold" | "iicrc" | "cslb" | "aiha";
}

export interface LocationItem {
  slug: string;
  city: string;
  state: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
  responseTime: string;
  distanceFromBase: string;
  zipCodes: string[];
  neighborhoods: string[];
  heroBadge: string;
  heroIntro: string;
  heroImage: {
    src: string;
    alt: string;
  };
  housingAngle: string;
  commercialAngle: string;
  commonCauses: string[];
  localCaseStudies: {
    neighborhood: string;
    propertyType: string;
    problem: string;
    resolution: string;
  }[];
  sections: ContentSection[];
  faqs: FaqItem[];
  nearbyLocationSlugs: string[];
  externalAuthorityKey: "epaGuide" | "epaCommercial" | "cdcMold" | "iicrc" | "cslb" | "aiha";
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  heroImage: {
    src: string;
    alt: string;
  };
  sections: ContentSection[];
  keyTakeaways: string[];
  externalAuthorityKey: "epaGuide" | "epaCommercial" | "cdcMold" | "iicrc" | "cslb" | "aiha";
}
