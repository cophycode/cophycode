import { useState, useEffect } from "react";
import work1 from "../assets/work-1.jpg";
import work2 from "../assets/work-2.jpg";
import work3 from "../assets/work-3.jpg";
import work4 from "../assets/work-4.jpg";

export interface Project {
  id: string;
  n: string;
  title: string;
  client: string;
  year: string;
  tag: "Website" | "Branding" | "SEO" | "Graphic";
  img: string;
  featured: boolean;
}

export interface CompanyDetails {
  name: string;
  tagline: string;
  established: string;
  subtitle: string;
  description: string;
  contact: {
    email: string;
    whatsapp: string;
    location: string;
    timezone: string;
    instagram: string;
    linkedin: string;
    dribbble: string;
    github: string;
  };
  stats: {
    websitesShipped: number;
    brandsLaunched: number;
    avgPageSpeed: number;
    deliveryTime: number;
  };
  whoWeWorkWith: {
    n: string;
    t: string;
    d: string;
  }[];
}

export interface PricingPackage {
  n: string;
  name: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  featured: boolean;
}

const DEFAULT_PROJECTS: Project[] = [
  { id: "verra",     n: "01", title: "Verra Studio",        client: "Verra Co.",         year: "2025", tag: "Website",  img: work1, featured: true },
  { id: "northbean", n: "02", title: "Northbean Coffee",    client: "Northbean Roasters",year: "2025", tag: "Website",  img: work2, featured: true },
  { id: "lumen",     n: "03", title: "Lumen Wellness",      client: "Lumen Labs",        year: "2024", tag: "Branding", img: work3, featured: true },
  { id: "helio",     n: "04", title: "Helio Magazine CMS",  client: "Helio Press",       year: "2024", tag: "Website",  img: work4, featured: true },
  { id: "field",     n: "05", title: "Field Notes Identity",client: "Field Studio",      year: "2024", tag: "Branding", img: work1, featured: false },
  { id: "noor",      n: "06", title: "Noor Boutique SEO",   client: "Noor Hospitality",  year: "2025", tag: "SEO",      img: work3, featured: false },
  { id: "campus",    n: "07", title: "Campus Fest Posters", client: "Student Council",   year: "2024", tag: "Graphic",  img: work2, featured: false },
  { id: "atlas",     n: "08", title: "Atlas Studio Brand",  client: "Atlas Studio",      year: "2025", tag: "Branding", img: work4, featured: false },
];

const DEFAULT_DETAILS: CompanyDetails = {
  name: "cophycode",
  tagline: "Design. Develop. Grow.",
  established: "2025",
  subtitle: "cophycode · Vol. 01",
  description: "cophycode. is a modern digital agency helping small businesses, creators and startups build a strong online presence — websites, branding, and growth, done right.",
  contact: {
    email: "hello@cophycode.com",
    whatsapp: "+91 · on request",
    location: "Remote · India",
    timezone: "GMT +5:30",
    instagram: "#",
    linkedin: "#",
    dribbble: "#",
    github: "#",
  },
  stats: {
    websitesShipped: 38,
    brandsLaunched: 24,
    avgPageSpeed: 96,
    deliveryTime: 7,
  },
  whoWeWorkWith: [
    { n: "01", t: "Small businesses", d: "Local shops, salons, restaurants, studios — getting online with confidence." },
    { n: "02", t: "Startups", d: "Pre-seed to Series A teams that need a landing page, brand or full marketing site." },
    { n: "03", t: "Creators", d: "Personal brands, coaches and authors who need a serious online home." },
    { n: "04", t: "Student-led orgs", d: "Clubs, fests and campus startups that punch above their weight." },
  ],
};

const DEFAULT_PACKAGES: PricingPackage[] = [
  {
    n: "01",
    name: "Launch Website",
    price: "₹4,999",
    tagline: "Get online, fast.",
    features: [
      "Up to 3 pages",
      "Mobile-responsive design",
      "Contact form + WhatsApp",
      "Basic on-page SEO",
      "1 round of revisions",
      "Delivery in 7 days",
    ],
    cta: "Start small",
    featured: false,
  },
  {
    n: "02",
    name: "Business Website",
    price: "₹9,999",
    tagline: "The complete online home.",
    features: [
      "Up to 7 custom pages",
      "Custom brand-aligned design",
      "Blog or CMS setup",
      "Technical + on-page SEO",
      "Google Analytics + Search Console",
      "2 rounds of revisions",
      "Delivery in 14 days",
    ],
    cta: "Most popular",
    featured: true,
  },
  {
    n: "03",
    name: "Growth Package",
    price: "₹14,999+",
    tagline: "Website + brand + marketing.",
    features: [
      "Everything in Business",
      "Logo + brand identity kit",
      "Social media templates",
      "Monthly SEO + content support",
      "Ads setup (Meta / Google)",
      "Priority support",
      "Custom scope on request",
    ],
    cta: "Scale up",
    featured: false,
  },
];

// LocalStorage Keys
const KEYS = {
  PROJECTS: "cophycode_projects",
  DETAILS: "cophycode_details",
  PACKAGES: "cophycode_packages",
  PASSWORD_HASH: "cophycode_password_hash",
};

// Simple hashing for client-side password protection (fallback helper)
const getPasswordHash = (password: string): string => {
  // Simple hashing algorithm since we are on frontend client only.
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return hash.toString(36);
};

// Initialize Store
const initializeStore = () => {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem(KEYS.PROJECTS)) {
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(DEFAULT_PROJECTS));
  }
  if (!localStorage.getItem(KEYS.DETAILS)) {
    localStorage.setItem(KEYS.DETAILS, JSON.stringify(DEFAULT_DETAILS));
  }
  if (!localStorage.getItem(KEYS.PACKAGES)) {
    localStorage.setItem(KEYS.PACKAGES, JSON.stringify(DEFAULT_PACKAGES));
  }
  if (!localStorage.getItem(KEYS.PASSWORD_HASH)) {
    // Default password is "admin"
    localStorage.setItem(KEYS.PASSWORD_HASH, getPasswordHash("admin"));
  }
};

initializeStore();

// Subscription system
let listeners: Array<() => void> = [];
const subscribe = (listener: () => void) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};

const notify = () => {
  listeners.forEach((l) => l());
};

// Getters and Setters
export const getProjects = (): Project[] => {
  if (typeof window === "undefined") return DEFAULT_PROJECTS;
  const data = localStorage.getItem(KEYS.PROJECTS);
  return data ? JSON.parse(data) : DEFAULT_PROJECTS;
};

export const saveProjects = (projects: Project[]) => {
  localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
  notify();
};

export const getDetails = (): CompanyDetails => {
  if (typeof window === "undefined") return DEFAULT_DETAILS;
  const data = localStorage.getItem(KEYS.DETAILS);
  return data ? JSON.parse(data) : DEFAULT_DETAILS;
};

export const saveDetails = (details: CompanyDetails) => {
  localStorage.setItem(KEYS.DETAILS, JSON.stringify(details));
  notify();
};

export const getPackages = (): PricingPackage[] => {
  if (typeof window === "undefined") return DEFAULT_PACKAGES;
  const data = localStorage.getItem(KEYS.PACKAGES);
  return data ? JSON.parse(data) : DEFAULT_PACKAGES;
};

export const savePackages = (packages: PricingPackage[]) => {
  localStorage.setItem(KEYS.PACKAGES, JSON.stringify(packages));
  notify();
};

// Authentication Helpers
export const verifyPassword = (password: string): boolean => {
  if (typeof window === "undefined") return false;
  const hash = localStorage.getItem(KEYS.PASSWORD_HASH);
  return hash === getPasswordHash(password);
};

export const changePassword = (oldPass: string, newPass: string): boolean => {
  if (!verifyPassword(oldPass)) return false;
  localStorage.setItem(KEYS.PASSWORD_HASH, getPasswordHash(newPass));
  return true;
};

export const checkIsAuthenticated = (): boolean => {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem("cophycode_admin_session") === "true";
};

export const login = (password: string): boolean => {
  if (verifyPassword(password)) {
    sessionStorage.setItem("cophycode_admin_session", "true");
    return true;
  }
  return false;
};

export const logout = () => {
  sessionStorage.removeItem("cophycode_admin_session");
};

// React hook to make states reactive in components
export const useCompanyStore = () => {
  const [projects, setProjectsState] = useState<Project[]>(getProjects);
  const [details, setDetailsState] = useState<CompanyDetails>(getDetails);
  const [packages, setPackagesState] = useState<PricingPackage[]>(getPackages);

  useEffect(() => {
    const handleUpdate = () => {
      setProjectsState(getProjects());
      setDetailsState(getDetails());
      setPackagesState(getPackages());
    };

    const unsubscribe = subscribe(handleUpdate);
    return () => unsubscribe();
  }, []);

  // CRUD for Projects
  const addProject = (project: Omit<Project, "id" | "n">) => {
    const current = getProjects();
    const nextNum = (current.length + 1).toString().padStart(2, "0");
    const id = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newProject: Project = {
      ...project,
      id,
      n: nextNum,
    };
    saveProjects([...current, newProject]);
  };

  const updateProject = (id: string, updated: Omit<Project, "id" | "n">) => {
    const current = getProjects();
    const updatedList = current.map((p) => {
      if (p.id === id) {
        return { ...p, ...updated };
      }
      return p;
    });
    saveProjects(updatedList);
  };

  const deleteProject = (id: string) => {
    const current = getProjects();
    const filtered = current.filter((p) => p.id !== id);
    // Re-index project numbers
    const reIndexed = filtered.map((p, idx) => ({
      ...p,
      n: (idx + 1).toString().padStart(2, "0"),
    }));
    saveProjects(reIndexed);
  };

  return {
    projects,
    details,
    packages,
    addProject,
    updateProject,
    deleteProject,
    updateDetails: saveDetails,
    updatePackages: savePackages,
  };
};
