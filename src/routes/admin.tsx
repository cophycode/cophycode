import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast, Toaster } from "sonner";
import {
  Lock,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Edit2,
  Save,
  LogOut,
  ExternalLink,
  Briefcase,
  Info,
  Settings,
  DollarSign,
  FileText,
  CheckCircle,
  Link as LinkIcon,
  X,
  ChevronRight,
  FolderOpen
} from "lucide-react";
import {
  useCompanyStore,
  login,
  logout,
  checkIsAuthenticated,
  changePassword,
  Project,
  PricingPackage
} from "../lib/store";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — cophycode." },
      { name: "description", content: "Management console for cophycode." },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("admin@cophycode.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loadingAuth, setLoadingAuth] = useState(false);
  
  // Tab control
  const [activeTab, setActiveTab] = useState<"overview" | "details" | "projects" | "packages" | "security">("overview");

  // Load from store hook
  const {
    projects,
    details,
    packages,
    loading: loadingStore,
    addProject,
    updateProject,
    deleteProject,
    updateDetails,
    updatePackages,
  } = useCompanyStore();

  // Authentication check on mount
  useEffect(() => {
    setAuthenticated(checkIsAuthenticated());
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingAuth(true);
    setLoginError("");
    const success = await login(password, email);
    setLoadingAuth(false);
    if (success) {
      setAuthenticated(true);
      toast.success("Welcome back! Authenticated successfully.");
    } else {
      setLoginError("Invalid email/password. Please try again.");
    }
  };

  const handleLogout = async () => {
    await logout();
    setAuthenticated(false);
    setPassword("");
    toast.info("Logged out successfully.");
  };

  // Details State & Handles
  const [detailForm, setDetailForm] = useState(details);
  useEffect(() => {
    setDetailForm(details);
  }, [details]);

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateDetails(detailForm);
      toast.success("Agency details updated successfully!");
    } catch (err: any) {
      toast.error("Failed to update details.");
    }
  };

  // Projects Modal/Editor State
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<Omit<Project, "id" | "n">>({
    title: "",
    client: "",
    year: new Date().getFullYear().toString(),
    tag: "Website",
    img: "",
    featured: false,
  });

  const openAddProject = () => {
    setEditingProjectId(null);
    setProjectForm({
      title: "",
      client: "",
      year: new Date().getFullYear().toString(),
      tag: "Website",
      img: "",
      featured: false,
    });
    setProjectModalOpen(true);
  };

  const openEditProject = (p: Project) => {
    setEditingProjectId(p.id);
    setProjectForm({
      title: p.title,
      client: p.client,
      year: p.year,
      tag: p.tag,
      img: p.img,
      featured: p.featured,
    });
    setProjectModalOpen(true);
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.client || !projectForm.img) {
      toast.error("Please fill in all required fields, including the image link.");
      return;
    }

    try {
      if (editingProjectId) {
        await updateProject(editingProjectId, projectForm);
        toast.success(`Project "${projectForm.title}" updated successfully!`);
      } else {
        await addProject(projectForm);
        toast.success(`Project "${projectForm.title}" added successfully!`);
      }
      setProjectModalOpen(false);
    } catch (err) {
      // toast is already handled in store
    }
  };

  const handleDeleteProject = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await deleteProject(id);
        toast.success("Project deleted successfully.");
      } catch (err) {
        // toast is already handled in store
      }
    }
  };

  // Packages Editor State
  const [packagesForm, setPackagesForm] = useState<PricingPackage[]>(packages);
  useEffect(() => {
    setPackagesForm(packages);
  }, [packages]);

  const handlePackageChange = (index: number, field: keyof PricingPackage, value: any) => {
    const updated = [...packagesForm];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setPackagesForm(updated);
  };

  const handleSavePackages = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updatePackages(packagesForm);
      toast.success("Pricing packages saved successfully!");
    } catch (err) {
      // toast handled in store
    }
  };

  // Security Form State
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }
    setLoadingAuth(true);
    const success = await changePassword(newPassword);
    setLoadingAuth(false);
    if (success) {
      toast.success("Password changed successfully! Keep it safe.");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  // LOGIN SCREEN
  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-cream">
        <Toaster position="top-right" theme="dark" />
        <div className="w-full max-w-md space-y-8 rounded-sm border border-border bg-card/40 p-8 backdrop-blur-xl md:p-10">
          <div className="text-center">
            <span className="font-display text-7xl leading-none text-cream">
              cc<span className="text-acid">.</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-cream">
              Admin console
            </h1>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              cophycode system administration
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-6">
            <div className="relative">
              <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-border bg-transparent py-3 text-xl text-cream outline-none focus:border-acid transition"
                placeholder="admin@cophycode.com"
              />
            </div>

            <div className="relative">
              <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-2 mt-4">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-b border-border bg-transparent py-3 pr-10 text-xl text-cream outline-none focus:border-acid transition"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-cream transition"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded px-3 py-2">
                {loginError}
              </p>
            )}

            <div className="rounded-sm border border-acid/20 bg-acid/5 p-4 text-xs text-cream/70 flex gap-3">
              <Info className="h-5 w-5 text-acid shrink-0" />
              <div>
                <p className="font-mono text-acid font-bold uppercase tracking-wider mb-1">
                  Supabase Credentials
                </p>
                <p>Log in with the email and password you created in your Supabase Auth dashboard.</p>
              </div>
            </div>

            <button
              type="submit"
              disabled={loadingAuth}
              className="w-full py-4 text-sm font-bold uppercase tracking-[0.2em] rounded-sm bg-acid text-ink hover:opacity-90 active:scale-[0.98] transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingAuth ? (
                <span>Unlocking...</span>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  <span>Unlock Console</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // AUTHENTICATED PANEL
  return (
    <div className="min-h-screen bg-background text-cream flex flex-col">
      <Toaster position="top-right" theme="dark" />
      
      {/* Header */}
      <header className="border-b border-border bg-card/30 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl leading-none">
              cc<span className="text-acid">.</span>admin
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full border border-acid/30 bg-acid/10 text-[9px] uppercase tracking-widest text-acid font-mono">
              authenticated
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-cream transition"
            >
              View Site
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 border border-cream/20 hover:border-acid hover:bg-acid hover:text-ink text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-sm transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar */}
        <nav className="lg:col-span-3 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r border-border/60 pr-0 lg:pr-6 h-fit sticky top-24">
          <TabButton
            active={activeTab === "overview"}
            onClick={() => setActiveTab("overview")}
            icon={<Briefcase className="h-4 w-4" />}
            label="Overview"
          />
          <TabButton
            active={activeTab === "details"}
            onClick={() => setActiveTab("details")}
            icon={<FileText className="h-4 w-4" />}
            label="Site Details"
          />
          <TabButton
            active={activeTab === "projects"}
            onClick={() => setActiveTab("projects")}
            icon={<FolderOpen className="h-4 w-4" />}
            label="Projects (CRUD)"
          />
          <TabButton
            active={activeTab === "packages"}
            onClick={() => setActiveTab("packages")}
            icon={<DollarSign className="h-4 w-4" />}
            label="Pricing Packages"
          />
          <TabButton
            active={activeTab === "security"}
            onClick={() => setActiveTab("security")}
            icon={<Settings className="h-4 w-4" />}
            label="Security"
          />
        </nav>

        {/* Dynamic Panel Content */}
        <main className="lg:col-span-9 space-y-8 animate-fadeIn">
          {loadingStore ? (
            <div className="flex h-64 flex-col items-center justify-center text-muted-foreground gap-3">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-acid border-t-transparent"></div>
              <span className="font-mono text-xs uppercase tracking-widest animate-pulse">Syncing with Supabase...</span>
            </div>
          ) : (
            <>
              {/* TAB: OVERVIEW */}
              {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-4xl text-cream md:text-5xl">Dashboard Overview</h2>
                <p className="mt-2 text-sm text-muted-foreground">Quick insights into your website metrics and dynamic content.</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <OverviewCard
                  title="Total Projects"
                  value={projects.length}
                  detail={`${projects.filter((p) => p.featured).length} featured on home`}
                  icon={<FolderOpen className="text-acid h-6 w-6" />}
                />
                <OverviewCard
                  title="Websites Shipped"
                  value={details.stats.websitesShipped}
                  detail={`Delivery: ${details.stats.deliveryTime} days avg.`}
                  icon={<CheckCircle className="text-acid h-6 w-6" />}
                />
                <OverviewCard
                  title="Studio Status"
                  value="◉ Online"
                  detail={`${details.name} (Est. ${details.established})`}
                  icon={<Settings className="text-acid h-6 w-6" />}
                />
              </div>

              {/* Quick Actions Panel */}
              <div className="border border-border bg-card/20 rounded-sm p-6 space-y-4">
                <h3 className="font-display text-2xl text-cream">Quick Shortcuts</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <button
                    onClick={() => { setActiveTab("projects"); openAddProject(); }}
                    className="flex items-center justify-between border border-cream/10 hover:border-acid bg-card/40 p-4 rounded-sm transition text-left cursor-pointer group"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">Projects</p>
                      <p className="font-display text-lg text-cream mt-1 group-hover:text-acid transition">Add New Project</p>
                    </div>
                    <Plus className="h-5 w-5 text-muted-foreground group-hover:text-acid" />
                  </button>

                  <button
                    onClick={() => setActiveTab("details")}
                    className="flex items-center justify-between border border-cream/10 hover:border-acid bg-card/40 p-4 rounded-sm transition text-left cursor-pointer group"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">General</p>
                      <p className="font-display text-lg text-cream mt-1 group-hover:text-acid transition">Edit Site Text</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-acid" />
                  </button>

                  <button
                    onClick={() => setActiveTab("packages")}
                    className="flex items-center justify-between border border-cream/10 hover:border-acid bg-card/40 p-4 rounded-sm transition text-left cursor-pointer group"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">Pricing</p>
                      <p className="font-display text-lg text-cream mt-1 group-hover:text-acid transition">Modify Rates</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-acid" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: SITE DETAILS */}
          {activeTab === "details" && (
            <form onSubmit={handleSaveDetails} className="space-y-8">
              <div>
                <h2 className="font-display text-4xl text-cream md:text-5xl">Site Details</h2>
                <p className="mt-2 text-sm text-muted-foreground">Modify studio name, descriptions, contact emails, and stats.</p>
              </div>

              {/* Brand Section */}
              <div className="border border-border bg-card/20 rounded-sm p-6 space-y-6">
                <h3 className="font-display text-2xl text-cream border-b border-border/40 pb-2">Branding</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Agency Name</label>
                    <input
                      type="text"
                      required
                      value={detailForm.name}
                      onChange={(e) => setDetailForm({ ...detailForm, name: e.target.value })}
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Established Year</label>
                    <input
                      type="text"
                      required
                      value={detailForm.established}
                      onChange={(e) => setDetailForm({ ...detailForm, established: e.target.value })}
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Hero Vol / Subtitle</label>
                    <input
                      type="text"
                      required
                      value={detailForm.subtitle}
                      onChange={(e) => setDetailForm({ ...detailForm, subtitle: e.target.value })}
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Hero Tagline</label>
                  <input
                    type="text"
                    required
                    value={detailForm.tagline}
                    onChange={(e) => setDetailForm({ ...detailForm, tagline: e.target.value })}
                    className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Description / Bio</label>
                  <textarea
                    rows={4}
                    required
                    value={detailForm.description}
                    onChange={(e) => setDetailForm({ ...detailForm, description: e.target.value })}
                    className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition resize-none"
                  />
                </div>
              </div>

              {/* Contact Details */}
              <div className="border border-border bg-card/20 rounded-sm p-6 space-y-6">
                <h3 className="font-display text-2xl text-cream border-b border-border/40 pb-2">Contact & Location</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Contact Email</label>
                    <input
                      type="email"
                      required
                      value={detailForm.contact.email}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          contact: { ...detailForm.contact, email: e.target.value },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">WhatsApp / Phone</label>
                    <input
                      type="text"
                      required
                      value={detailForm.contact.whatsapp}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          contact: { ...detailForm.contact, whatsapp: e.target.value },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Studio Location</label>
                    <input
                      type="text"
                      required
                      value={detailForm.contact.location}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          contact: { ...detailForm.contact, location: e.target.value },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Timezone</label>
                    <input
                      type="text"
                      required
                      value={detailForm.contact.timezone}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          contact: { ...detailForm.contact, timezone: e.target.value },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                </div>

                {/* Socials */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">Instagram Link</label>
                    <input
                      type="text"
                      value={detailForm.contact.instagram}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          contact: { ...detailForm.contact, instagram: e.target.value },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">LinkedIn Link</label>
                    <input
                      type="text"
                      value={detailForm.contact.linkedin}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          contact: { ...detailForm.contact, linkedin: e.target.value },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">Dribbble Link</label>
                    <input
                      type="text"
                      value={detailForm.contact.dribbble}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          contact: { ...detailForm.contact, dribbble: e.target.value },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">GitHub Link</label>
                    <input
                      type="text"
                      value={detailForm.contact.github}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          contact: { ...detailForm.contact, github: e.target.value },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                </div>
              </div>

              {/* Stats & Capabilities */}
              <div className="border border-border bg-card/20 rounded-sm p-6 space-y-6">
                <h3 className="font-display text-2xl text-cream border-b border-border/40 pb-2">Business Stats</h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Websites Shipped</label>
                    <input
                      type="number"
                      required
                      value={detailForm.stats.websitesShipped}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          stats: { ...detailForm.stats, websitesShipped: parseInt(e.target.value) || 0 },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Brands Launched</label>
                    <input
                      type="number"
                      required
                      value={detailForm.stats.brandsLaunched}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          stats: { ...detailForm.stats, brandsLaunched: parseInt(e.target.value) || 0 },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Avg. PageSpeed</label>
                    <input
                      type="number"
                      required
                      value={detailForm.stats.avgPageSpeed}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          stats: { ...detailForm.stats, avgPageSpeed: parseInt(e.target.value) || 0 },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Delivery Time (Days)</label>
                    <input
                      type="number"
                      required
                      value={detailForm.stats.deliveryTime}
                      onChange={(e) =>
                        setDetailForm({
                          ...detailForm,
                          stats: { ...detailForm.stats, deliveryTime: parseInt(e.target.value) || 0 },
                        })
                      }
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-acid text-ink uppercase tracking-widest text-xs font-bold rounded-sm hover:opacity-90 transition cursor-pointer flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Save Site Details
                </button>
              </div>
            </form>
          )}

          {/* TAB: PROJECTS (CRUD) */}
          {activeTab === "projects" && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="font-display text-4xl text-cream md:text-5xl">Projects Index</h2>
                  <p className="mt-2 text-sm text-muted-foreground">Manage the portfolios displayed across the index and homepage.</p>
                </div>
                <button
                  onClick={openAddProject}
                  className="px-4 py-2.5 bg-acid text-ink text-xs uppercase tracking-wider font-bold rounded-sm transition flex items-center gap-2 cursor-pointer border border-acid hover:opacity-90 self-start"
                >
                  <Plus className="h-4 w-4" />
                  Add Project
                </button>
              </div>

              {/* Projects Table */}
              <div className="border border-border/80 bg-card/25 rounded-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/60 bg-card/50 text-[10px] uppercase tracking-widest text-muted-foreground">
                        <th className="py-4 px-6 font-mono text-center w-[60px]">N°</th>
                        <th className="py-4 px-4">Title</th>
                        <th className="py-4 px-4">Client</th>
                        <th className="py-4 px-4">Tag</th>
                        <th className="py-4 px-4">Year</th>
                        <th className="py-4 px-4 text-center">Featured</th>
                        <th className="py-4 px-6 text-right w-[140px]">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30 text-sm">
                      {projects.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-12 text-center text-muted-foreground">
                            No projects found. Add one to get started!
                          </td>
                        </tr>
                      ) : (
                        projects.map((p) => (
                          <tr key={p.id} className="hover:bg-cream/[0.02] transition">
                            <td className="py-4 px-6 font-mono text-center text-cream/50 text-xs">
                              {p.n}
                            </td>
                            <td className="py-4 px-4 font-display text-lg text-cream">
                              <div className="flex items-center gap-3">
                                {p.img && (
                                  <img
                                    src={p.img}
                                    alt=""
                                    className="h-9 w-9 object-cover rounded border border-border shrink-0 bg-ink"
                                    onError={(e) => {
                                      // Fallback on error
                                      (e.target as HTMLImageElement).src = "https://placehold.co/100x100/1e1e1e/d4ff3f?text=Error";
                                    }}
                                  />
                                )}
                                <span>{p.title}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-cream/70">{p.client}</td>
                            <td className="py-4 px-4">
                              <span className="text-xs px-2 py-0.5 rounded border border-cream/10 bg-card text-cream/80">
                                {p.tag}
                              </span>
                            </td>
                            <td className="py-4 px-4 font-mono text-xs text-cream/60">{p.year}</td>
                            <td className="py-4 px-4 text-center">
                              {p.featured ? (
                                <span className="inline-block h-2 w-2 rounded-full bg-acid animate-pulse" title="Featured" />
                              ) : (
                                <span className="inline-block h-2 w-2 rounded-full bg-cream/20" title="Not Featured" />
                              )}
                            </td>
                            <td className="py-4 px-6 text-right">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => openEditProject(p)}
                                  className="p-2 border border-cream/10 hover:border-acid hover:text-acid rounded transition cursor-pointer"
                                  title="Edit Project"
                                >
                                  <Edit2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProject(p.id, p.title)}
                                  className="p-2 border border-cream/10 hover:border-red-500 hover:text-red-500 rounded transition cursor-pointer"
                                  title="Delete Project"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* PROJECT FORM MODAL */}
              {projectModalOpen && (
                <div className="fixed inset-0 bg-ink/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
                  <div className="bg-card border border-border w-full max-w-lg rounded-sm p-6 md:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleUp">
                    
                    {/* Modal Close */}
                    <button
                      onClick={() => setProjectModalOpen(false)}
                      className="absolute right-4 top-4 text-muted-foreground hover:text-cream transition cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>

                    <div>
                      <h3 className="font-display text-3xl text-cream">
                        {editingProjectId ? "Edit Project" : "Add Project"}
                      </h3>
                      <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                        {editingProjectId ? "Update portfolio record" : "Create new portfolio entry"}
                      </p>
                    </div>

                    <form onSubmit={handleProjectSubmit} className="space-y-4">
                      <div>
                        <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Project Title *</label>
                        <input
                          type="text"
                          required
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                          className="w-full border border-cream/20 bg-background rounded px-3 py-2 text-sm text-cream outline-none focus:border-acid transition"
                          placeholder="e.g. Acme Redesign"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Client Name *</label>
                          <input
                            type="text"
                            required
                            value={projectForm.client}
                            onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })}
                            className="w-full border border-cream/20 bg-background rounded px-3 py-2 text-sm text-cream outline-none focus:border-acid transition"
                            placeholder="e.g. Acme Corp."
                          />
                        </div>
                        <div>
                          <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Year *</label>
                          <input
                            type="text"
                            required
                            value={projectForm.year}
                            onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                            className="w-full border border-cream/20 bg-background rounded px-3 py-2 text-sm text-cream outline-none focus:border-acid transition"
                            placeholder="e.g. 2025"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Category / Tag *</label>
                          <select
                            value={projectForm.tag}
                            onChange={(e) =>
                              setProjectForm({ ...projectForm, tag: e.target.value as Project["tag"] })
                            }
                            className="w-full border border-cream/20 bg-background rounded px-3 py-2 text-sm text-cream outline-none focus:border-acid transition"
                          >
                            <option value="Website">Website</option>
                            <option value="Branding">Branding</option>
                            <option value="SEO">SEO</option>
                            <option value="Graphic">Graphic Design</option>
                          </select>
                        </div>
                        <div className="flex items-center pt-6">
                          <label className="flex items-center gap-2 text-sm text-cream/80 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={projectForm.featured}
                              onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                              className="rounded border-cream/30 bg-background text-acid focus:ring-0 h-4.5 w-4.5 accent-acid"
                            />
                            Featured on homepage?
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1 flex items-center gap-1.5">
                          <LinkIcon className="h-3 w-3" />
                          Project Image Link *
                        </label>
                        <input
                          type="url"
                          required
                          value={projectForm.img}
                          onChange={(e) => setProjectForm({ ...projectForm, img: e.target.value })}
                          className="w-full border border-cream/20 bg-background rounded px-3 py-2 text-sm text-cream outline-none focus:border-acid transition"
                          placeholder="e.g. https://images.unsplash.com/... or relative link"
                        />
                      </div>

                      {/* Image Preview */}
                      {projectForm.img && (
                        <div className="space-y-1">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Image Preview</p>
                          <div className="relative aspect-[16/9] bg-ink/40 border border-border rounded overflow-hidden flex items-center justify-center">
                            <img
                              src={projectForm.img}
                              alt="Preview"
                              className="max-h-full max-w-full object-contain"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://placehold.co/600x400/18181b/d4ff3f?text=Image+Load+Failed";
                              }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="pt-4 flex justify-end gap-2 border-t border-border/40">
                        <button
                          type="button"
                          onClick={() => setProjectModalOpen(false)}
                          className="px-4 py-2 border border-cream/20 text-cream/70 hover:text-cream text-xs uppercase tracking-wider rounded-sm transition cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 bg-acid text-ink hover:opacity-90 text-xs uppercase tracking-wider font-bold rounded-sm transition cursor-pointer"
                        >
                          {editingProjectId ? "Update" : "Create"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: PRICING PACKAGES */}
          {activeTab === "packages" && (
            <form onSubmit={handleSavePackages} className="space-y-8">
              <div>
                <h2 className="font-display text-4xl text-cream md:text-5xl">Pricing Packages</h2>
                <p className="mt-2 text-sm text-muted-foreground">Adjust the tiers, prices, and feature checklists of your offerings.</p>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {packagesForm.map((pkg, idx) => (
                  <div key={pkg.n} className={`border rounded-sm p-6 space-y-4 bg-card/25 ${pkg.featured ? "border-acid bg-acid/[0.02]" : "border-border"}`}>
                    <div className="flex items-center justify-between border-b border-border/40 pb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-muted-foreground">{pkg.n}</span>
                        <h3 className="font-display text-2xl text-cream">{pkg.name}</h3>
                      </div>
                      <label className="flex items-center gap-2 text-xs text-cream/80 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={pkg.featured}
                          onChange={(e) => handlePackageChange(idx, "featured", e.target.checked)}
                          className="rounded border-cream/30 bg-background text-acid focus:ring-0 h-4 w-4 accent-acid"
                        />
                        Popular / Featured
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">Package Name</label>
                        <input
                          type="text"
                          required
                          value={pkg.name}
                          onChange={(e) => handlePackageChange(idx, "name", e.target.value)}
                          className="w-full border border-cream/20 bg-card rounded px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">Price</label>
                        <input
                          type="text"
                          required
                          value={pkg.price}
                          onChange={(e) => handlePackageChange(idx, "price", e.target.value)}
                          className="w-full border border-cream/20 bg-card rounded px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">Tagline</label>
                        <input
                          type="text"
                          required
                          value={pkg.tagline}
                          onChange={(e) => handlePackageChange(idx, "tagline", e.target.value)}
                          className="w-full border border-cream/20 bg-card rounded px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-2">
                        <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                          Features Checklist (one per line)
                        </label>
                        <textarea
                          rows={6}
                          required
                          value={pkg.features.join("\n")}
                          onChange={(e) => handlePackageChange(idx, "features", e.target.value.split("\n"))}
                          className="w-full border border-cream/20 bg-card rounded px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition resize-none font-mono"
                          placeholder="Up to 3 pages&#10;Mobile-responsive design..."
                        />
                      </div>
                      <div className="flex flex-col justify-between">
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">Button Call-To-Action</label>
                          <input
                            type="text"
                            required
                            value={pkg.cta}
                            onChange={(e) => handlePackageChange(idx, "cta", e.target.value)}
                            className="w-full border border-cream/20 bg-card rounded px-3 py-1.5 text-xs text-cream outline-none focus:border-acid transition"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-acid text-ink uppercase tracking-widest text-xs font-bold rounded-sm hover:opacity-90 transition cursor-pointer flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Save Pricing Packages
                </button>
              </div>
            </form>
          )}

          {/* TAB: SECURITY */}
          {activeTab === "security" && (
            <form onSubmit={handlePasswordChange} className="space-y-8">
              <div>
                <h2 className="font-display text-4xl text-cream md:text-5xl">Console Security</h2>
                <p className="mt-2 text-sm text-muted-foreground">Change the password used to access this administrative board.</p>
              </div>

              <div className="border border-border bg-card/20 rounded-sm p-6 space-y-6 max-w-md">
                <h3 className="font-display text-2xl text-cream border-b border-border/40 pb-2">Change Password</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Current Password</label>
                    <input
                      type="password"
                      required
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                      placeholder="••••••••"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">New Password</label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                      placeholder="••••••••"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full border border-cream/20 bg-card rounded-sm px-4 py-2 text-cream outline-none focus:border-acid transition"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-acid text-ink uppercase tracking-widest text-xs font-bold rounded-sm hover:opacity-90 transition cursor-pointer flex items-center gap-2"
                >
                  <Lock className="h-4 w-4" />
                  Update Password
                </button>
              </div>
            </form>
          )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

/* Helper Components */

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

function TabButton({ active, onClick, icon, label }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider transition rounded-sm cursor-pointer whitespace-nowrap lg:whitespace-normal text-left ${
        active
          ? "bg-acid text-ink font-bold"
          : "text-cream/70 hover:text-cream hover:bg-cream/[0.04]"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

interface OverviewCardProps {
  title: string;
  value: string | number;
  detail: string;
  icon: React.ReactNode;
}

function OverviewCard({ title, value, detail, icon }: OverviewCardProps) {
  return (
    <div className="border border-border bg-card/25 p-6 rounded-sm flex items-start justify-between gap-4">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{title}</p>
        <p className="font-display text-4xl text-cream pt-2">{value}</p>
        <p className="text-xs text-muted-foreground pt-1">{detail}</p>
      </div>
      <div className="p-3 bg-card rounded border border-border/80">
        {icon}
      </div>
    </div>
  );
}
