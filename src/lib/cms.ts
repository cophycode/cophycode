// CMS data layer for cophycode — Supabase-backed
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "../integrations/supabase/client";

import work1 from "../assets/work-1.jpg";
import work2 from "../assets/work-2.jpg";
import work3 from "../assets/work-3.jpg";
import work4 from "../assets/work-4.jpg";

export const ADMIN_EMAIL = "admin@cophycode.com";

// ---------------- Image resolution ----------------
const SEED_IMG: Record<string, string> = {
  "/src/assets/work-1.jpg": work1,
  "/src/assets/work-2.jpg": work2,
  "/src/assets/work-3.jpg": work3,
  "/src/assets/work-4.jpg": work4,
};
export const resolveImg = (src: string | null | undefined): string => {
  if (!src) return work1;
  if (SEED_IMG[src]) return SEED_IMG[src];
  return src;
};

// ---------------- Types ----------------
export type ProjectTag = "Website" | "Branding" | "SEO" | "Graphic";

export type Project = {
  id: string;
  n: string;
  title: string;
  client: string;
  year: string;
  tag: ProjectTag;
  img: string;
  description: string | null;
  featured: boolean;
  sort_order: number;
};

export type Service = {
  id: string;
  n: string;
  title: string;
  text: string;
  tags: string[];
  sort_order: number;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  sort_order: number;
};

export type Package = {
  id: string;
  n: string;
  name: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  featured: boolean;
  sort_order: number;
};

// ---------------- Queries ----------------
const orderBy = { ascending: true } as const;

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async (): Promise<Project[]> => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", orderBy);
      if (error) throw error;
      return (data ?? []) as Project[];
    },
  });
}

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: async (): Promise<Service[]> => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("sort_order", orderBy);
      if (error) throw error;
      return (data ?? []) as Service[];
    },
  });
}

export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async (): Promise<Testimonial[]> => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("sort_order", orderBy);
      if (error) throw error;
      return (data ?? []) as Testimonial[];
    },
  });
}

export function usePackages() {
  return useQuery({
    queryKey: ["packages"],
    queryFn: async (): Promise<Package[]> => {
      const { data, error } = await supabase
        .from("packages")
        .select("*")
        .order("sort_order", orderBy);
      if (error) throw error;
      return (data ?? []) as Package[];
    },
  });
}

// ---------------- Mutations ----------------
type TableName = "projects" | "services" | "testimonials" | "packages";

export function useUpsertRow<T extends { id?: string }>(table: TableName) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (row: T) => {
      const payload = { ...row };
      if (!payload.id) delete (payload as { id?: string }).id;
      const { data, error } = await supabase
        .from(table)
        .upsert(payload as never)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [table] }),
  });
}

export function useDeleteRow(table: TableName) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) throw error;
      return id;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [table] }),
  });
}

// ---------------- Auth ----------------
export type AdminSession = {
  loading: boolean;
  email: string | null;
  isAdmin: boolean;
};

export function useAdminSession(): AdminSession {
  const [state, setState] = useState<AdminSession>({
    loading: true,
    email: null,
    isAdmin: false,
  });

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const email = data.session?.user?.email ?? null;
      setState({ loading: false, email, isAdmin: email === ADMIN_EMAIL });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      const email = session?.user?.email ?? null;
      setState({ loading: false, email, isAdmin: email === ADMIN_EMAIL });
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return state;
}

export async function adminSignIn(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function adminSignUp(email: string, password: string) {
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
}

export async function adminSignOut() {
  await supabase.auth.signOut();
}
