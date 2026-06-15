// serviceHeroMap.ts

export interface ServiceTestimonial {
  quote?: string;
  name?: string;
  title?: string;
  company?: string;
  image?: string;
  rating?: number;
}

export interface ServiceHeroContent {
  heading: string;
  testimonial?: ServiceTestimonial;
}

export const serviceHeroMap: Record<string, ServiceHeroContent> = {
  "ai-agents": {
    heading: "Start Building Your AI Agent Strategy",

    testimonial: {
      quote:
        "Their team helped us design and deploy AI agents that automated repetitive workflows, reduced response times, and improved operational efficiency across departments.",
      name: "Robert K Burger",
      title: "COO",
      company: "Sterne Kessler",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
      rating: 5
    }
  },
  "intelligent-automation": {
    heading: "Start Your Automation Journey Today",

    testimonial: {
      quote:
        "tkxel completely transformed the way we manage our customer relationships. Their customized CRM system streamlined our processes and improved customer satisfaction. We highly recommend their services to any business looking for real results.",
      name: "Nick Drogo",
      title: "Global Director IT",
      company: "deployed",
      image:
        "Screenshot 2026-06-11 at 11.11.30 AM.jpg",
      rating: 4.9
    }
  },
  "data-science-predictive-analytics": {
    heading: "Let's build your data strategy",

    testimonial: {
      quote:
        "tkxel shared our vision right from the get go, and helped us achieve the unthinkable through perseverance and a thorough attention to detail. Their team was highly professional and possessed a firm grasp on technicalities, a combination that is hard to find in the industry.",
      name: "Pam Chitwood",
      title: "Product Manager",
      company: "ABB",
      image:
        "Screenshot 2026-06-11 at 11.14.43 AM.jpg",
      rating: 4.9
    }
  },
  "mlops-ai-infrastructure": {
    heading: "Build a strong foundation for scalable AI",

    testimonial: {
      quote:
        "They helped us build a docketing app with an intuitive user interface, allowing our attorneys to track over 10,000 U.S. and international patent systems.",
      name: "Robert K Burger",
      title: "COO",
      company: "Sterne Kessler",
      image:
        "Screenshot 2026-06-11 at 11.16.56 AM.jpg",
      rating: 4.9
    }
  },
  "discovery-workshops": {
    heading: "Let's start your product the right way",

    testimonial: {
      quote:
        "They helped us build a docketing app with an intuitive user interface, allowing our attorneys to track over 10,000 U.S. and international patent systems.",
      name: "Robert K Burger",
      title: "COO",
      company: "Sterne Kessler",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
      rating: 4.9
    }
  },
  "product-strategy": {
    heading: "Start Your Project Today",

    testimonial: {
      quote:
        "tkxel completely transformed the way we manage our customer relationships. Their customized CRM system streamlined our processes and improved customer satisfaction. We highly recommend their services to any business looking for real results.",
      name: "Nick Drogo",
      title: "Global Director IT",
      company: "Knowles",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
      rating: 4.9
    }
  },
  "digital-transformation-consulting": {
    heading: "Start Building Your Digital Core for the Future",

    testimonial: {
      quote:
        "They helped us build a docketing app with an intuitive user interface, allowing our attorneys to track over 10,000 U.S. and international patent systems.",
      name: "Robert K Burger",
      title: "COO",
      company: "Sterne Kessler",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
      rating: 4.9
    }
  },
  "technical-feasibility-study": {
    heading: "Validate your idea with a technical feasibility assessment",

    testimonial: {
      quote:
        "Tkxel has proven beyond par that they excel not just in building and integrating with our team but building at a level that is at par with any US development team. Working with Tkxel is one of the best decisions we have made.",
      name: "Umair Bashir",
      title: "CTO",
      company: "Replenium",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
      rating: 4.9
    }
  },
  "ui-ux-design-workshops": {
    heading: "Let's transform your product vision with a one-day workshop",

    testimonial: {
      quote:
        "tkxel completely transformed the way we manage our customer relationships. Their customized CRM system streamlined our processes and improved customer satisfaction. We highly recommend their services to any business looking for real results.",
      name: "Nick Drogo",
      title: "Global Director IT",
      company: "Knowles",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
      rating: 4.9
    }
  },
  "process-optimization": {
  heading: "Let’s improve your operational performance",

  testimonial: {
    quote:
      "tkxel shared our vision right from the get go, and helped us achieve the unthinkable through perseverance and a thorough attention to detail. Their team was highly professional and possessed a firm grasp on technicalities, a combination that is hard to find in the industry.",
    name: "Pam Chitwood",
    title: "Product Manager",
    company: "ABB",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face", // Placeholder URL
    rating: 4.9
  }
}
};

export const getFormByService = (
  serviceSlug: string
): ServiceHeroContent | undefined => {
  return serviceHeroMap[serviceSlug];
};