"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  deleteEnquiryAction,
  deleteFaqAction,
  deletePortfolioAction,
  deleteServiceAction,
  logoutAction,
  reorderItemAction,
  savePageContentAction,
  saveSeoSettingAction,
  saveSiteSettingsAction,
  toggleFaqVisibilityAction,
  togglePortfolioVisibilityAction,
  toggleServiceVisibilityAction,
  updateEnquiryStatusAction,
  upsertFaqAction,
  upsertPortfolioAction,
  upsertServiceAction,
  type ActionResult,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import type {
  AdminProfile,
  EnquiryRecord,
  EnquiryStatus,
  FaqItem,
  PageContentRecord,
  PortfolioMockupVariant,
  PortfolioProject,
  SeoSettingRecord,
  ServiceIconKey,
  ServiceItem,
  SiteSettings,
} from "@/types";

type TabId =
  | "overview"
  | "settings"
  | "pages"
  | "services"
  | "portfolio"
  | "faqs"
  | "enquiries"
  | "seo";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "settings", label: "Website Settings" },
  { id: "pages", label: "Page Content" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "faqs", label: "FAQs" },
  { id: "enquiries", label: "Enquiries" },
  { id: "seo", label: "SEO Settings" },
];

type AdminDashboardClientProps = {
  profile: AdminProfile;
  initialSiteSettings: SiteSettings;
  initialPages: PageContentRecord[];
  initialServices: ServiceItem[];
  initialPortfolio: PortfolioProject[];
  initialFaqs: FaqItem[];
  initialEnquiries: EnquiryRecord[];
  initialSeo: SeoSettingRecord[];
};

const INPUT_CLASS =
  "w-full rounded-xl border border-white/15 bg-[#080B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]";

export function AdminDashboardClient({
  profile,
  initialSiteSettings,
  initialPages,
  initialServices,
  initialPortfolio,
  initialFaqs,
  initialEnquiries,
  initialSeo,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [toast, setToast] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const [busy, setBusy] = useState(false);

  // Website Settings state
  const [siteForm, setSiteForm] = useState({
    siteName: initialSiteSettings.siteName,
    tagline: initialSiteSettings.tagline,
    contactEmail: initialSiteSettings.contactEmail,
    contactPhone: initialSiteSettings.contactPhone,
    contactLocation: initialSiteSettings.contactLocation,
    github: initialSiteSettings.socialLinks.github ?? "",
    linkedin: initialSiteSettings.socialLinks.linkedin ?? "",
    x: initialSiteSettings.socialLinks.x ?? "",
  });

  // Page Content state
  const [selectedPageId, setSelectedPageId] = useState(
    initialPages[0]?.id ?? ""
  );
  const selectedPage =
    initialPages.find((p) => p.id === selectedPageId) ?? initialPages[0];
  const [pageForm, setPageForm] = useState({
    heroEyebrow: selectedPage?.heroEyebrow ?? "",
    heroTitle: selectedPage?.heroTitle ?? "",
    heroSubtitle: selectedPage?.heroSubtitle ?? "",
    isPublished: selectedPage?.isPublished ?? true,
  });

  // Service Editor state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    slug: "",
    title: "",
    shortDescription: "",
    description: "",
    iconKey: "building" as ServiceIconKey,
    deliverablesText: "",
    ctaLabel: "Request Quote",
    ctaHref: "/contact",
    sortOrder: initialServices.length + 1,
    isPublished: true,
  });

  // Portfolio Editor state
  const [editingPortfolioId, setEditingPortfolioId] = useState<string | null>(
    null
  );
  const [portfolioForm, setPortfolioForm] = useState({
    slug: "",
    title: "",
    category: "",
    badgeLabel: "Demo Concept — Not a Client Project",
    summary: "",
    highlightsText: "",
    techStackText: "Next.js, TypeScript, Tailwind CSS",
    mockupVariant: "agency" as PortfolioMockupVariant,
    sortOrder: initialPortfolio.length + 1,
    isPublished: true,
  });

  // FAQ Editor state
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [faqForm, setFaqForm] = useState({
    question: "",
    answer: "",
    sortOrder: initialFaqs.length + 1,
    isPublished: true,
  });

  // Enquiry filter & note drafts
  const [enquiryFilter, setEnquiryFilter] = useState<"all" | EnquiryStatus>(
    "all"
  );
  const [enquiryDrafts, setEnquiryDrafts] = useState<
    Record<string, { status: EnquiryStatus; adminNotes: string }>
  >(() =>
    Object.fromEntries(
      initialEnquiries.map((e) => [
        e.id,
        { status: e.status, adminNotes: e.adminNotes ?? "" },
      ])
    )
  );

  // SEO Editor state
  const [selectedSeoId, setSelectedSeoId] = useState(initialSeo[0]?.id ?? "");
  const selectedSeo =
    initialSeo.find((s) => s.id === selectedSeoId) ?? initialSeo[0];
  const [seoForm, setSeoForm] = useState({
    metaTitle: selectedSeo?.metaTitle ?? "",
    metaDescription: selectedSeo?.metaDescription ?? "",
    ogTitle: selectedSeo?.ogTitle ?? "",
    ogDescription: selectedSeo?.ogDescription ?? "",
    noIndex: selectedSeo?.noIndex ?? false,
  });

  async function runAction(fn: () => Promise<ActionResult>) {
    setBusy(true);
    setToast(null);
    try {
      const result = await fn();
      setToast({ ok: result.ok, message: result.message });
      if (result.ok) {
        router.refresh();
      }
      return result;
    } catch {
      setToast({ ok: false, message: "Unexpected error. Please try again." });
      return { ok: false, message: "Unexpected error." };
    } finally {
      setBusy(false);
    }
  }

  const handleSelectPage = (id: string) => {
    setSelectedPageId(id);
    const found = initialPages.find((p) => p.id === id);
    if (found) {
      setPageForm({
        heroEyebrow: found.heroEyebrow,
        heroTitle: found.heroTitle,
        heroSubtitle: found.heroSubtitle,
        isPublished: found.isPublished,
      });
    }
  };

  const handleSelectSeo = (id: string) => {
    setSelectedSeoId(id);
    const found = initialSeo.find((s) => s.id === id);
    if (found) {
      setSeoForm({
        metaTitle: found.metaTitle,
        metaDescription: found.metaDescription,
        ogTitle: found.ogTitle,
        ogDescription: found.ogDescription,
        noIndex: found.noIndex,
      });
    }
  };

  const handleMoveItem = async <T extends { id: string }>(
    table: "services" | "portfolio_projects" | "faqs",
    list: T[],
    index: number,
    direction: -1 | 1
  ) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= list.length) return;
    const reordered = [...list];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);

    const payload = reordered.map((item, idx) => ({
      id: item.id,
      sortOrder: idx + 1,
    }));
    await runAction(() => reorderItemAction(table, payload));
  };

  const resetServiceForm = () => {
    setEditingServiceId(null);
    setServiceForm({
      slug: "",
      title: "",
      shortDescription: "",
      description: "",
      iconKey: "building",
      deliverablesText: "",
      ctaLabel: "Request Quote",
      ctaHref: "/contact",
      sortOrder: initialServices.length + 1,
      isPublished: true,
    });
  };

  const resetPortfolioForm = () => {
    setEditingPortfolioId(null);
    setPortfolioForm({
      slug: "",
      title: "",
      category: "",
      badgeLabel: "Demo Concept — Not a Client Project",
      summary: "",
      highlightsText: "",
      techStackText: "Next.js, TypeScript, Tailwind CSS",
      mockupVariant: "agency",
      sortOrder: initialPortfolio.length + 1,
      isPublished: true,
    });
  };

  const resetFaqForm = () => {
    setEditingFaqId(null);
    setFaqForm({
      question: "",
      answer: "",
      sortOrder: initialFaqs.length + 1,
      isPublished: true,
    });
  };

  const filteredEnquiries =
    enquiryFilter === "all"
      ? initialEnquiries
      : initialEnquiries.filter((e) => e.status === enquiryFilter);

  const newEnquiryCount = initialEnquiries.filter(
    (e) => e.status === "new"
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
            Owner Dashboard
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            {siteForm.siteName || "WebNova Aura Enterprises"}
          </h1>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Signed in as {profile.email} ({profile.role})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="rounded-xl border border-white/15 bg-[#101525] px-4 py-2 text-sm font-medium text-[#F8FAFC] hover:border-[#38BDF8]/50"
          >
            View Live Site
          </Link>
          <Link
            href="/admin/settings"
            className="rounded-xl border border-white/15 bg-[#101525] px-4 py-2 text-sm font-medium text-[#F8FAFC] hover:border-[#8B5CF6]/50"
          >
            Account Settings
          </Link>
          <form action={logoutAction}>
            <Button type="submit" variant="ghost" size="sm">
              Sign Out
            </Button>
          </form>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role={toast.ok ? "status" : "alert"}
          className={`mt-6 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
            toast.ok
              ? "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#F8FAFC]"
              : "border-red-400/40 bg-red-500/10 text-red-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.ok && <CheckIcon className="h-4 w-4 text-[#38BDF8]" />}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs text-[#A1A1AA] hover:text-[#F8FAFC]"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Dashboard sections"
        className="mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-4"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] font-semibold text-[#080B14]"
                  : "border border-white/10 bg-[#101525] text-[#A1A1AA] hover:text-[#F8FAFC]"
              }`}
            >
              {tab.label}
              {tab.id === "enquiries" && newEnquiryCount > 0 && (
                <span className="ml-2 rounded-full bg-[#080B14]/30 px-2 py-0.5 text-xs">
                  {newEnquiryCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#101525] p-6">
            <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
              Services
            </p>
            <p className="mt-2 text-3xl font-bold text-[#F8FAFC]">
              {initialServices.length}
            </p>
            <p className="mt-1 text-xs text-[#38BDF8]">
              {initialServices.filter((s) => s.isPublished).length} published
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#101525] p-6">
            <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
              Portfolio Concepts
            </p>
            <p className="mt-2 text-3xl font-bold text-[#F8FAFC]">
              {initialPortfolio.length}
            </p>
            <p className="mt-1 text-xs text-[#38BDF8]">
              {initialPortfolio.filter((p) => p.isPublished).length} published
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#101525] p-6">
            <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
              FAQs
            </p>
            <p className="mt-2 text-3xl font-bold text-[#F8FAFC]">
              {initialFaqs.length}
            </p>
            <p className="mt-1 text-xs text-[#38BDF8]">
              {initialFaqs.filter((f) => f.isPublished).length} published
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#101525] p-6">
            <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
              Enquiries
            </p>
            <p className="mt-2 text-3xl font-bold text-[#F8FAFC]">
              {initialEnquiries.length}
            </p>
            <p className="mt-1 text-xs text-[#C4B5FD]">
              {newEnquiryCount} new awaiting review
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: WEBSITE SETTINGS */}
      {activeTab === "settings" && (
        <form
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            void runAction(() => saveSiteSettingsAction(siteForm));
          }}
          className="mt-8 rounded-2xl border border-white/10 bg-[#101525] p-6 sm:p-8"
        >
          <h2 className="text-xl font-bold text-[#F8FAFC]">Website Settings</h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Manage brand identity, contact details, and social profile URLs.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                Website Name
              </label>
              <input
                type="text"
                required
                value={siteForm.siteName}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, siteName: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                Tagline
              </label>
              <input
                type="text"
                required
                value={siteForm.tagline}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, tagline: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                Contact Email
              </label>
              <input
                type="email"
                required
                value={siteForm.contactEmail}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, contactEmail: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                Contact Phone
              </label>
              <input
                type="text"
                required
                value={siteForm.contactPhone}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, contactPhone: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                Location
              </label>
              <input
                type="text"
                required
                value={siteForm.contactLocation}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, contactLocation: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                GitHub URL
              </label>
              <input
                type="url"
                placeholder="https://github.com/..."
                value={siteForm.github}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, github: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                LinkedIn URL
              </label>
              <input
                type="url"
                placeholder="https://linkedin.com/company/..."
                value={siteForm.linkedin}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, linkedin: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                X (Twitter) URL
              </label>
              <input
                type="url"
                placeholder="https://x.com/..."
                value={siteForm.x}
                onChange={(e) => setSiteForm({ ...siteForm, x: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="mt-6">
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : "Save Website Settings"}
            </Button>
          </div>
        </form>
      )}

      {/* TAB 3: PAGE CONTENT */}
      {activeTab === "pages" && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#101525] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#F8FAFC]">Page Content</h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Select a public page to edit its hero eyebrow, headline, and
            subtitle.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {initialPages.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPage(p.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold uppercase ${
                  selectedPageId === p.id
                    ? "bg-[#8B5CF6] text-[#F8FAFC]"
                    : "border border-white/15 bg-[#080B14] text-[#A1A1AA]"
                }`}
              >
                {p.pageSlug}
              </button>
            ))}
          </div>

          {selectedPage && (
            <form
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                void runAction(() =>
                  savePageContentAction({
                    pageSlug: selectedPage.pageSlug,
                    ...pageForm,
                  })
                );
              }}
              className="mt-6 flex flex-col gap-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                  Hero Eyebrow
                </label>
                <input
                  type="text"
                  required
                  value={pageForm.heroEyebrow}
                  onChange={(e) =>
                    setPageForm({ ...pageForm, heroEyebrow: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                  Hero Title
                </label>
                <input
                  type="text"
                  required
                  value={pageForm.heroTitle}
                  onChange={(e) =>
                    setPageForm({ ...pageForm, heroTitle: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                  Hero Subtitle
                </label>
                <textarea
                  rows={3}
                  required
                  value={pageForm.heroSubtitle}
                  onChange={(e) =>
                    setPageForm({ ...pageForm, heroSubtitle: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <label className="inline-flex items-center gap-2 text-sm text-[#F8FAFC]">
                <input
                  type="checkbox"
                  checked={pageForm.isPublished}
                  onChange={(e) =>
                    setPageForm({ ...pageForm, isPublished: e.target.checked })
                  }
                />
                <span>Published on public website</span>
              </label>

              <div className="pt-2">
                <Button type="submit" disabled={busy}>
                  {busy ? "Saving..." : "Save Page Content"}
                </Button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* TAB 4: SERVICES */}
      {activeTab === "services" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              Services ({initialServices.length})
            </h2>
            {initialServices.map((s, idx) => (
              <div
                key={s.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#101525] p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#38BDF8]">
                      #{idx + 1}
                    </span>
                    <h3 className="font-semibold text-[#F8FAFC]">{s.title}</h3>
                    {!s.isPublished && (
                      <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[11px] text-amber-200">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    {s.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={busy || idx === 0}
                    onClick={() =>
                      void handleMoveItem("services", initialServices, idx, -1)
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#A1A1AA] hover:text-[#F8FAFC] disabled:opacity-40"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    disabled={busy || idx === initialServices.length - 1}
                    onClick={() =>
                      void handleMoveItem("services", initialServices, idx, 1)
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#A1A1AA] hover:text-[#F8FAFC] disabled:opacity-40"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      void runAction(() =>
                        toggleServiceVisibilityAction(s.id, !s.isPublished)
                      )
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#38BDF8] hover:border-[#38BDF8]/50"
                  >
                    {s.isPublished ? "Hide" : "Show"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingServiceId(s.id);
                      setServiceForm({
                        slug: s.slug ?? "",
                        title: s.title,
                        shortDescription: s.shortDescription,
                        description: s.description,
                        iconKey: s.icon,
                        deliverablesText: s.deliverables.join("\n"),
                        ctaLabel: s.ctaLabel,
                        ctaHref: s.ctaHref,
                        sortOrder: s.sortOrder ?? idx + 1,
                        isPublished: s.isPublished ?? true,
                      });
                    }}
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#F8FAFC]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      void runAction(() => deleteServiceAction(s.id))
                    }
                    className="rounded-lg border border-red-400/30 px-2.5 py-1 text-xs text-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={async (e: FormEvent) => {
              e.preventDefault();
              const res = await runAction(() =>
                upsertServiceAction({
                  id: editingServiceId ?? undefined,
                  slug: serviceForm.slug,
                  title: serviceForm.title,
                  shortDescription: serviceForm.shortDescription,
                  description: serviceForm.description,
                  iconKey: serviceForm.iconKey,
                  deliverables: serviceForm.deliverablesText.split("\n"),
                  ctaLabel: serviceForm.ctaLabel,
                  ctaHref: serviceForm.ctaHref,
                  sortOrder: serviceForm.sortOrder,
                  isPublished: serviceForm.isPublished,
                })
              );
              if (res.ok) resetServiceForm();
            }}
            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#101525] p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                {editingServiceId ? "Edit Service" : "Add New Service"}
              </h3>
              {editingServiceId && (
                <button
                  type="button"
                  onClick={resetServiceForm}
                  className="text-xs text-[#38BDF8]"
                >
                  Cancel Edit
                </button>
              )}
            </div>
            <input
              type="text"
              required
              placeholder="Slug (e.g. web-app-dev)"
              value={serviceForm.slug}
              onChange={(e) =>
                setServiceForm({ ...serviceForm, slug: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <input
              type="text"
              required
              placeholder="Service Title"
              value={serviceForm.title}
              onChange={(e) =>
                setServiceForm({ ...serviceForm, title: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <input
              type="text"
              required
              placeholder="Short Description"
              value={serviceForm.shortDescription}
              onChange={(e) =>
                setServiceForm({
                  ...serviceForm,
                  shortDescription: e.target.value,
                })
              }
              className={INPUT_CLASS}
            />
            <textarea
              rows={3}
              required
              placeholder="Full Description"
              value={serviceForm.description}
              onChange={(e) =>
                setServiceForm({ ...serviceForm, description: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <select
              value={serviceForm.iconKey}
              onChange={(e) =>
                setServiceForm({
                  ...serviceForm,
                  iconKey: e.target.value as ServiceIconKey,
                })
              }
              className={INPUT_CLASS}
            >
              <option value="building">Icon: Building</option>
              <option value="rocket">Icon: Rocket</option>
              <option value="shopping-bag">Icon: Shopping Bag</option>
              <option value="refresh">Icon: Refresh</option>
            </select>
            <textarea
              rows={3}
              placeholder="Deliverables (one per line)"
              value={serviceForm.deliverablesText}
              onChange={(e) =>
                setServiceForm({
                  ...serviceForm,
                  deliverablesText: e.target.value,
                })
              }
              className={INPUT_CLASS}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="CTA Label"
                value={serviceForm.ctaLabel}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, ctaLabel: e.target.value })
                }
                className={INPUT_CLASS}
              />
              <input
                type="text"
                placeholder="CTA Href"
                value={serviceForm.ctaHref}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, ctaHref: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-[#F8FAFC]">
              <input
                type="checkbox"
                checked={serviceForm.isPublished}
                onChange={(e) =>
                  setServiceForm({
                    ...serviceForm,
                    isPublished: e.target.checked,
                  })
                }
              />
              <span>Published</span>
            </label>
            <Button type="submit" disabled={busy}>
              {editingServiceId ? "Update Service" : "Add Service"}
            </Button>
          </form>
        </div>
      )}

      {/* TAB 5: PORTFOLIO */}
      {activeTab === "portfolio" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              Portfolio Concepts ({initialPortfolio.length})
            </h2>
            {initialPortfolio.map((p, idx) => (
              <div
                key={p.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#101525] p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#38BDF8]">
                      #{idx + 1}
                    </span>
                    <h3 className="font-semibold text-[#F8FAFC]">{p.title}</h3>
                    {!p.isPublished && (
                      <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[11px] text-amber-200">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    {p.category} · {p.badge}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={busy || idx === 0}
                    onClick={() =>
                      void handleMoveItem(
                        "portfolio_projects",
                        initialPortfolio,
                        idx,
                        -1
                      )
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#A1A1AA] hover:text-[#F8FAFC] disabled:opacity-40"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    disabled={busy || idx === initialPortfolio.length - 1}
                    onClick={() =>
                      void handleMoveItem(
                        "portfolio_projects",
                        initialPortfolio,
                        idx,
                        1
                      )
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#A1A1AA] hover:text-[#F8FAFC] disabled:opacity-40"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      void runAction(() =>
                        togglePortfolioVisibilityAction(p.id, !p.isPublished)
                      )
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#38BDF8]"
                  >
                    {p.isPublished ? "Hide" : "Show"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPortfolioId(p.id);
                      setPortfolioForm({
                        slug: p.slug ?? "",
                        title: p.title,
                        category: p.category,
                        badgeLabel: p.badge,
                        summary: p.summary,
                        highlightsText: p.highlights.join("\n"),
                        techStackText: p.techStack.join(", "),
                        mockupVariant: p.variant,
                        sortOrder: p.sortOrder ?? idx + 1,
                        isPublished: p.isPublished ?? true,
                      });
                    }}
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#F8FAFC]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      void runAction(() => deletePortfolioAction(p.id))
                    }
                    className="rounded-lg border border-red-400/30 px-2.5 py-1 text-xs text-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={async (e: FormEvent) => {
              e.preventDefault();
              const res = await runAction(() =>
                upsertPortfolioAction({
                  id: editingPortfolioId ?? undefined,
                  slug: portfolioForm.slug,
                  title: portfolioForm.title,
                  category: portfolioForm.category,
                  badgeLabel: portfolioForm.badgeLabel,
                  summary: portfolioForm.summary,
                  highlights: portfolioForm.highlightsText.split("\n"),
                  techStack: portfolioForm.techStackText
                    .split(",")
                    .map((t) => t.trim()),
                  mockupVariant: portfolioForm.mockupVariant,
                  sortOrder: portfolioForm.sortOrder,
                  isPublished: portfolioForm.isPublished,
                })
              );
              if (res.ok) resetPortfolioForm();
            }}
            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#101525] p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                {editingPortfolioId
                  ? "Edit Portfolio Concept"
                  : "Add Portfolio Concept"}
              </h3>
              {editingPortfolioId && (
                <button
                  type="button"
                  onClick={resetPortfolioForm}
                  className="text-xs text-[#38BDF8]"
                >
                  Cancel Edit
                </button>
              )}
            </div>
            <input
              type="text"
              required
              placeholder="Slug (e.g. fintech-concept)"
              value={portfolioForm.slug}
              onChange={(e) =>
                setPortfolioForm({ ...portfolioForm, slug: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <input
              type="text"
              required
              placeholder="Project Title"
              value={portfolioForm.title}
              onChange={(e) =>
                setPortfolioForm({ ...portfolioForm, title: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <input
              type="text"
              required
              placeholder="Category"
              value={portfolioForm.category}
              onChange={(e) =>
                setPortfolioForm({ ...portfolioForm, category: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <input
              type="text"
              required
              placeholder="Badge Label"
              value={portfolioForm.badgeLabel}
              onChange={(e) =>
                setPortfolioForm({
                  ...portfolioForm,
                  badgeLabel: e.target.value,
                })
              }
              className={INPUT_CLASS}
            />
            <textarea
              rows={3}
              required
              placeholder="Summary"
              value={portfolioForm.summary}
              onChange={(e) =>
                setPortfolioForm({ ...portfolioForm, summary: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <textarea
              rows={2}
              placeholder="Highlights (one per line)"
              value={portfolioForm.highlightsText}
              onChange={(e) =>
                setPortfolioForm({
                  ...portfolioForm,
                  highlightsText: e.target.value,
                })
              }
              className={INPUT_CLASS}
            />
            <input
              type="text"
              placeholder="Tech stack (comma separated)"
              value={portfolioForm.techStackText}
              onChange={(e) =>
                setPortfolioForm({
                  ...portfolioForm,
                  techStackText: e.target.value,
                })
              }
              className={INPUT_CLASS}
            />
            <select
              value={portfolioForm.mockupVariant}
              onChange={(e) =>
                setPortfolioForm({
                  ...portfolioForm,
                  mockupVariant: e.target.value as PortfolioMockupVariant,
                })
              }
              className={INPUT_CLASS}
            >
              <option value="real-estate">Mockup: Real Estate</option>
              <option value="ecommerce">Mockup: E-commerce</option>
              <option value="agency">Mockup: Business Agency</option>
            </select>
            <label className="inline-flex items-center gap-2 text-sm text-[#F8FAFC]">
              <input
                type="checkbox"
                checked={portfolioForm.isPublished}
                onChange={(e) =>
                  setPortfolioForm({
                    ...portfolioForm,
                    isPublished: e.target.checked,
                  })
                }
              />
              <span>Published</span>
            </label>
            <Button type="submit" disabled={busy}>
              {editingPortfolioId ? "Update Project" : "Add Project"}
            </Button>
          </form>
        </div>
      )}

      {/* TAB 6: FAQS */}
      {activeTab === "faqs" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              FAQs ({initialFaqs.length})
            </h2>
            {initialFaqs.map((f, idx) => (
              <div
                key={f.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#101525] p-5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#38BDF8]">
                      #{idx + 1}
                    </span>
                    <h3 className="font-semibold text-[#F8FAFC]">
                      {f.question}
                    </h3>
                    {!f.isPublished && (
                      <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[11px] text-amber-200">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-[#A1A1AA]">{f.answer}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={busy || idx === 0}
                    onClick={() =>
                      void handleMoveItem("faqs", initialFaqs, idx, -1)
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#A1A1AA] hover:text-[#F8FAFC] disabled:opacity-40"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    disabled={busy || idx === initialFaqs.length - 1}
                    onClick={() =>
                      void handleMoveItem("faqs", initialFaqs, idx, 1)
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#A1A1AA] hover:text-[#F8FAFC] disabled:opacity-40"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      void runAction(() =>
                        toggleFaqVisibilityAction(f.id, !f.isPublished)
                      )
                    }
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#38BDF8]"
                  >
                    {f.isPublished ? "Hide" : "Show"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFaqId(f.id);
                      setFaqForm({
                        question: f.question,
                        answer: f.answer,
                        sortOrder: f.sortOrder ?? idx + 1,
                        isPublished: f.isPublished ?? true,
                      });
                    }}
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-[#F8FAFC]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void runAction(() => deleteFaqAction(f.id))}
                    className="rounded-lg border border-red-400/30 px-2.5 py-1 text-xs text-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={async (e: FormEvent) => {
              e.preventDefault();
              const res = await runAction(() =>
                upsertFaqAction({
                  id: editingFaqId ?? undefined,
                  question: faqForm.question,
                  answer: faqForm.answer,
                  sortOrder: faqForm.sortOrder,
                  isPublished: faqForm.isPublished,
                })
              );
              if (res.ok) resetFaqForm();
            }}
            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#101525] p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                {editingFaqId ? "Edit FAQ" : "Add New FAQ"}
              </h3>
              {editingFaqId && (
                <button
                  type="button"
                  onClick={resetFaqForm}
                  className="text-xs text-[#38BDF8]"
                >
                  Cancel Edit
                </button>
              )}
            </div>
            <input
              type="text"
              required
              placeholder="Question"
              value={faqForm.question}
              onChange={(e) =>
                setFaqForm({ ...faqForm, question: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <textarea
              rows={4}
              required
              placeholder="Answer"
              value={faqForm.answer}
              onChange={(e) =>
                setFaqForm({ ...faqForm, answer: e.target.value })
              }
              className={INPUT_CLASS}
            />
            <label className="inline-flex items-center gap-2 text-sm text-[#F8FAFC]">
              <input
                type="checkbox"
                checked={faqForm.isPublished}
                onChange={(e) =>
                  setFaqForm({ ...faqForm, isPublished: e.target.checked })
                }
              />
              <span>Published</span>
            </label>
            <Button type="submit" disabled={busy}>
              {editingFaqId ? "Update FAQ" : "Add FAQ"}
            </Button>
          </form>
        </div>
      )}

      {/* TAB 7: ENQUIRIES */}
      {activeTab === "enquiries" && (
        <div className="mt-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              Customer Enquiries ({filteredEnquiries.length})
            </h2>
            <div className="flex gap-2">
              {(["all", "new", "in_progress", "closed"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setEnquiryFilter(st)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase ${
                    enquiryFilter === st
                      ? "bg-[#8B5CF6] text-[#F8FAFC]"
                      : "border border-white/15 bg-[#101525] text-[#A1A1AA]"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {filteredEnquiries.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#101525] p-8 text-center text-sm text-[#A1A1AA]">
              No enquiries found for this filter.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredEnquiries.map((item) => {
                const draft = enquiryDrafts[item.id] ?? {
                  status: item.status,
                  adminNotes: item.adminNotes ?? "",
                };

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-[#101525] p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-lg font-semibold text-[#F8FAFC]">
                            {item.fullName}
                          </h3>
                          <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 text-xs font-medium text-[#38BDF8]">
                            {item.projectType}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#A1A1AA]">
                          {item.email} · Submitted{" "}
                          {new Date(item.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void runAction(() => deleteEnquiryAction(item.id))
                        }
                        className="rounded-lg border border-red-400/30 px-3 py-1 text-xs text-red-300"
                      >
                        Delete
                      </button>
                    </div>

                    <p className="mt-4 rounded-xl border border-white/10 bg-[#080B14] p-4 text-sm leading-relaxed text-[#F8FAFC]/90">
                      {item.message}
                    </p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-3">
                        <select
                          value={draft.status}
                          onChange={(e) =>
                            setEnquiryDrafts((prev) => ({
                              ...prev,
                              [item.id]: {
                                ...draft,
                                status: e.target.value as EnquiryStatus,
                              },
                            }))
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="new">Status: New</option>
                          <option value="in_progress">Status: In Progress</option>
                          <option value="closed">Status: Closed</option>
                        </select>
                      </div>
                      <div className="sm:col-span-7">
                        <input
                          type="text"
                          placeholder="Internal admin notes..."
                          value={draft.adminNotes}
                          onChange={(e) =>
                            setEnquiryDrafts((prev) => ({
                              ...prev,
                              [item.id]: {
                                ...draft,
                                adminNotes: e.target.value,
                              },
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <Button
                          type="button"
                          size="sm"
                          disabled={busy}
                          onClick={() =>
                            void runAction(() =>
                              updateEnquiryStatusAction({
                                id: item.id,
                                status: draft.status,
                                adminNotes: draft.adminNotes,
                              })
                            )
                          }
                          className="w-full"
                        >
                          Save
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 8: SEO SETTINGS */}
      {activeTab === "seo" && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#101525] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#F8FAFC]">SEO Settings</h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Manage per-page meta titles, descriptions, and Open Graph tags.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {initialSeo.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectSeo(s.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold uppercase ${
                  selectedSeoId === s.id
                    ? "bg-[#38BDF8] text-[#080B14]"
                    : "border border-white/15 bg-[#080B14] text-[#A1A1AA]"
                }`}
              >
                {s.pageSlug}
              </button>
            ))}
          </div>

          {selectedSeo && (
            <form
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                void runAction(() =>
                  saveSeoSettingAction({
                    pageSlug: selectedSeo.pageSlug,
                    ...seoForm,
                  })
                );
              }}
              className="mt-6 flex flex-col gap-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                  Meta Title
                </label>
                <input
                  type="text"
                  required
                  value={seoForm.metaTitle}
                  onChange={(e) =>
                    setSeoForm({ ...seoForm, metaTitle: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                  Meta Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={seoForm.metaDescription}
                  onChange={(e) =>
                    setSeoForm({ ...seoForm, metaDescription: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                  Open Graph Title
                </label>
                <input
                  type="text"
                  value={seoForm.ogTitle}
                  onChange={(e) =>
                    setSeoForm({ ...seoForm, ogTitle: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#F8FAFC]">
                  Open Graph Description
                </label>
                <textarea
                  rows={2}
                  value={seoForm.ogDescription}
                  onChange={(e) =>
                    setSeoForm({ ...seoForm, ogDescription: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <label className="inline-flex items-center gap-2 text-sm text-[#F8FAFC]">
                <input
                  type="checkbox"
                  checked={seoForm.noIndex}
                  onChange={(e) =>
                    setSeoForm({ ...seoForm, noIndex: e.target.checked })
                  }
                />
                <span>Set noindex on this page</span>
              </label>

              <div className="pt-2">
                <Button type="submit" disabled={busy}>
                  {busy ? "Saving..." : "Save SEO Settings"}
                </Button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
