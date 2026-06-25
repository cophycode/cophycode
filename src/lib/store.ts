import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import { toast } from "sonner";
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

export const DEFAULT_PROJECTS: Project[] = [
  { id: "verra",     n: "01", title: "Verra Studio",        client: "Verra Co.",         year: "2025", tag: "Website",  img: work1, featured: true },
  { id: "northbean", n: "02", title: "Northbean Coffee",    client: "Northbean Roasters",year: "2025", tag: "Website",  img: work2, featured: true },
  { id: "lumen",     n: "03", title: "Lumen Wellness",      client: "Lumen Labs",        year: "2024", tag: "Branding", img: work3, featured: true },
  { id: "helio",     n: "04", title: "Helio Magazine CMS",  client: "Helio Press",       year: "2024", tag: "Website",  img: work4, featured: true },
  { id: "field",     n: "05", title: "Field Notes Identity",client: "Field Studio",      year: "2024", tag: "Branding", img: work1, featured: false },
  { id: "noor",      n: "06", title: "Noor Boutique SEO",   client: "Noor Hospitality",  year: "2025", tag: "SEO",      img: work3, featured: false },
  { id: "campus",    n: "07", title: "Campus Fest Posters", client: "Student Council",   year: "2024", tag: "Graphic",  img: work2, featured: false },
  { id: "atlas",     n: "08", title: "Atlas Studio Brand",  client: "Atlas Studio",      year: "2025", tag: "Branding", img: work4, featured: false },
];

export const DEFAULT_DETAILS: CompanyDetails = {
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

export const DEFAULT_PACKAGES: PricingPackage[] = [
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

const KEYS = {
  PROJECTS: "cophycode_projects",
  DETAILS: "cophycode_details",
  PACKAGES: "cophycode_packages",
};

// Initialize Store Fallback values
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

// Local cache getters/setters
export const getLocalProjects = (): Project[] => {
  if (typeof window === "undefined") return DEFAULT_PROJECTS;
  const data = localStorage.getItem(KEYS.PROJECTS);
  return data ? JSON.parse(data) : DEFAULT_PROJECTS;
};

export const getLocalDetails = (): CompanyDetails => {
  if (typeof window === "undefined") return DEFAULT_DETAILS;
  const data = localStorage.getItem(KEYS.DETAILS);
  return data ? JSON.parse(data) : DEFAULT_DETAILS;
};

export const getLocalPackages = (): PricingPackage[] => {
  if (typeof window === "undefined") return DEFAULT_PACKAGES;
  const data = localStorage.getItem(KEYS.PACKAGES);
  return data ? JSON.parse(data) : DEFAULT_PACKAGES;
};

// Supabase Authentication wrappers
export const checkIsAuthenticated = (): boolean => {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem("cophycode_admin_session") === "true";
};

export const login = async (password: string, email = "admin@cophycode.com"): Promise<boolean> => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    console.error("Login error:", error.message);
    toast.error(error.message);
    return false;
  }
  sessionStorage.setItem("cophycode_admin_session", "true");
  return true;
};

export const logout = async () => {
  sessionStorage.removeItem("cophycode_admin_session");
  await supabase.auth.signOut();
};

export const changePassword = async (newPass: string): Promise<boolean> => {
  const { error } = await supabase.auth.updateUser({
    password: newPass
  });
  if (error) {
    console.error("Password update error:", error.message);
    toast.error("Failed to change password: " + error.message);
    return false;
  }
  return true;
};

// React hook to make states reactive in components
export const useCompanyStore = () => {
  const [projects, setProjectsState] = useState<Project[]>(getLocalProjects);
  const [details, setDetailsState] = useState<CompanyDetails>(getLocalDetails);
  const [packages, setPackagesState] = useState<PricingPackage[]>(getLocalPackages);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Fetch projects
        const { data: projData, error: projErr } = await supabase
          .from("projects")
          .select("*")
          .order("n", { ascending: true });

        if (projErr) throw projErr;
        if (projData && projData.length > 0) {
          setProjectsState(projData);
          localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projData));
        }

        // Fetch details
        const { data: detData, error: detErr } = await supabase
          .from("company_details")
          .select("*")
          .eq("id", 1)
          .single();

        if (detErr) throw detErr;
        if (detData) {
          setDetailsState(detData);
          localStorage.setItem(KEYS.DETAILS, JSON.stringify(detData));
        }

        // Fetch packages
        const { data: pkgData, error: pkgErr } = await supabase
          .from("pricing_packages")
          .select("*")
          .order("n", { ascending: true });

        if (pkgErr) throw pkgErr;
        if (pkgData && pkgData.length > 0) {
          setPackagesState(pkgData);
          localStorage.setItem(KEYS.PACKAGES, JSON.stringify(pkgData));
        }
      } catch (err) {
        console.error("[v0] Error loading data from Supabase:", err);
        // Use localStorage as fallback only when Supabase is unavailable
        console.log("[v0] Falling back to localStorage");
        toast.error("Could not sync with database. Using cached data.");
      } finally {
        setLoading(false);
      }
    };

    loadData();

    const handleUpdate = () => {
      setProjectsState(getLocalProjects());
      setDetailsState(getLocalDetails());
      setPackagesState(getLocalPackages());
    };

    const unsubscribe = subscribe(handleUpdate);
    return () => unsubscribe();
  }, []);

  // CRUD for Projects
  const addProject = async (project: Omit<Project, "id" | "n">) => {
    const nextNum = (projects.length + 1).toString().padStart(2, "0");
    const id = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newProject: Project = {
      ...project,
      id,
      n: nextNum,
    };

    // Optimistic Update
    const updated = [...projects, newProject];
    setProjectsState(updated);
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(updated));
    notify();

    // Supabase Update
    const { error } = await supabase.from("projects").insert([newProject]);
    if (error) {
      console.error("Error adding project to Supabase:", error);
      toast.error("Failed to save project to Supabase: " + error.message);
      // Revert optimistic update
      const reverted = projects.filter((p) => p.id !== id);
      setProjectsState(reverted);
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(reverted));
      notify();
      throw error;
    }
  };

  const updateProject = async (id: string, updated: Omit<Project, "id" | "n">) => {
    const previous = [...projects];

    // Optimistic Update
    const updatedList = projects.map((p) => {
      if (p.id === id) {
        return { ...p, ...updated };
      }
      return p;
    });
    setProjectsState(updatedList);
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(updatedList));
    notify();

    // Supabase Update
    const { error } = await supabase
      .from("projects")
      .update(updated)
      .eq("id", id);

    if (error) {
      console.error("Error updating project in Supabase:", error);
      toast.error("Failed to update project in Supabase: " + error.message);
      // Revert
      setProjectsState(previous);
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(previous));
      notify();
      throw error;
    }
  };

  const deleteProject = async (id: string) => {
    const previous = [...projects];

    // Optimistic Update
    const filtered = projects.filter((p) => p.id !== id);
    const reIndexed = filtered.map((p, idx) => ({
      ...p,
      n: (idx + 1).toString().padStart(2, "0"),
    }));
    setProjectsState(reIndexed);
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(reIndexed));
    notify();

    // Supabase Update
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      console.error("Error deleting project from Supabase:", error);
      toast.error("Failed to delete project from Supabase: " + error.message);
      // Revert
      setProjectsState(previous);
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(previous));
      notify();
      throw error;
    }
  };

  const updateDetails = async (newDetails: CompanyDetails) => {
    const previous = details;

    // Optimistic Update
    setDetailsState(newDetails);
    localStorage.setItem(KEYS.DETAILS, JSON.stringify(newDetails));
    notify();

    // Supabase Update
    const { error } = await supabase
      .from("company_details")
      .update(newDetails)
      .eq("id", 1);

    if (error) {
      console.error("Error updating details in Supabase:", error);
      toast.error("Failed to save details to Supabase: " + error.message);
      // Revert
      setDetailsState(previous);
      localStorage.setItem(KEYS.DETAILS, JSON.stringify(previous));
      notify();
      throw error;
    }
  };

  const updatePackages = async (newPackages: PricingPackage[]) => {
    const previous = packages;

    // Optimistic Update
    setPackagesState(newPackages);
    localStorage.setItem(KEYS.PACKAGES, JSON.stringify(newPackages));
    notify();

    // Supabase Update
    const { error } = await supabase
      .from("pricing_packages")
      .upsert(newPackages);

    if (error) {
      console.error("Error updating packages in Supabase:", error);
      toast.error("Failed to save packages to Supabase: " + error.message);
      // Revert
      setPackagesState(previous);
      localStorage.setItem(KEYS.PACKAGES, JSON.stringify(previous));
      notify();
      throw error;
    }
  };

  return {
    projects,
    details,
    packages,
    loading,
    addProject,
    updateProject,
    deleteProject,
    updateDetails,
    updatePackages,
  };
};
