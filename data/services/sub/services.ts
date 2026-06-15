interface ServiceItem {
  id: string;
  label: string;
  description: string;
  href: string;
}
 
interface ServiceCategory {
  id: string;
  icon: React.ReactNode;
  heading: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  services: ServiceItem[];
}


