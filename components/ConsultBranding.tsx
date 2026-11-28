import Image from "next/image";
import { ArrowRight, BadgeCheck, CalendarDays, ImageUp, Mail } from "lucide-react";

export const consultationMailto =
  "mailto:consultingarborist@icloud.com?subject=Request%20a%20Tree%20Assessment";

export const inventoryMailto =
  "mailto:consultingarborist@icloud.com?subject=Tree%20Inventory%20or%20Arborist%20Consulting%20Inquiry";

export const reportVerificationMailto =
  "mailto:consultingarborist@icloud.com?subject=Verify%20Report";

export const isaCredentialUrl =
  "https://certificates.directory.isa-arbor.com/profile/becbda421a7e286db985d6fe607e5436b09df137?search_term=toler&page=1";

export const calendlySchedulingUrl =
  "https://calendly.com/petertoler/tree-care-phone-consultation";

export const jotformConsultationUrl = "https://form.jotform.com/221198646412861";

export const facebookUrl = "https://www.facebook.com/ptarborist";
export const instagramUrl = "https://www.instagram.com/ptarborist";
export const linkedinUrl = "https://www.linkedin.com/in/ptarborist";
export const substackUrl = "https://substack.com/@ptarborist";
export const youtubeUrl = "https://www.youtube.com/@TheArboristPT";
export const tiktokUrl = "https://www.tiktok.com/@arborist63";
export const redditUrl = "https://www.reddit.com/r/GulfCoastArborist/";
export const googleBusinessProfileUrl = "https://maps.app.goo.gl/cShPmYshpMQvxFTT6?g_st=ic";
export const googleReviewUrl = "https://g.page/r/CdmRJY0DlABmEAo/review";

export const socialLinks = [
  { label: "Facebook", href: facebookUrl },
  { label: "Instagram", href: instagramUrl },
  { label: "LinkedIn", href: linkedinUrl },
  { label: "Substack", href: substackUrl },
  { label: "Reddit", href: redditUrl },
  { label: "YouTube", href: youtubeUrl },
  { label: "TikTok", href: tiktokUrl },
  { label: "Google", href: googleBusinessProfileUrl }
] as const;

// Existing assessment CTA destinations use this alias; Jotform is the sole live intake system.
export const consultationAnchor = jotformConsultationUrl;
export const phoneConsultationAnchor = calendlySchedulingUrl;
export const scheduleCallAnchor = calendlySchedulingUrl;
export const schedulePagePath = "/schedule";
export const reportVerificationPath = "/verify";
export const treeBenefitsAnchor = "/#consultation-request";

export const professionalServiceLines = [
  "Tree Risk Assessments",
  "Storm Damage Evaluations",
  "Work Prioritization",
  "Tree Preservation Guidance"
];

export function ArboristLogo({
  className = "",
  showText = true,
  compact = false
}: {
  className?: string;
  showText?: boolean;
  compact?: boolean;
}) {
  return (
    <div className={`flex min-w-0 items-center gap-3 ${className}`}>
      <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-md bg-emerald-950 ring-1 ring-lime-300/25 ${compact ? "size-10 sm:size-12" : "size-12 sm:size-14"}`}>
        <Image
          src="/arborist-logo-optimized.webp"
          alt="The Arborist logo"
          width={56}
          height={56}
          className="h-full w-full object-contain"
          quality={65}
          loading="eager"
          sizes="56px"
        />
      </span>
      {showText ? (
        <span className="min-w-0 text-xs font-bold uppercase leading-tight tracking-[0.14em] text-[#f6c95a]">
          The Arborist
          <span className="block text-emerald-950">Peter Toler</span>
        </span>
      ) : null}
    </div>
  );
}

export const TreeVerifiedLogo = ArboristLogo;

export function RequestConsultationButton({
  href = consultationAnchor,
  className = ""
}: {
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      data-track-event="Request Assessment Click"
      data-track-location="site_cta"
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#f6c95a] px-6 py-3 text-center text-sm font-black uppercase tracking-[0.04em] text-[#06110d] shadow-[0_18px_38px_rgba(246,201,90,0.2)] transition hover:bg-[#ffdc70] focus-ring sm:w-auto ${className}`}
    >
      Request a Tree Assessment
      <ArrowRight className="size-4" aria-hidden="true" />
    </a>
  );
}

export function EmailPeterButton({
  href = inventoryMailto,
  className = "",
  label = "Email Peter"
}: {
  href?: string;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      data-track-event="Email Peter Click"
      data-track-location="site_cta"
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#f6c95a]/55 bg-[#07131b] px-5 py-3 text-center text-sm font-black uppercase tracking-[0.04em] text-white transition hover:border-[#f6c95a] hover:bg-[#0b1f17] focus-ring sm:w-auto ${className}`}
    >
      <Mail className="size-4 text-[#f6c95a]" aria-hidden="true" />
      {label}
    </a>
  );
}

export function VerifyIsaButton({
  href = isaCredentialUrl,
  className = ""
}: {
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-track-event="Verify ISA Click"
      data-track-location="site_cta"
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-teal-300/35 bg-[#07131b] px-5 py-3 text-center text-sm font-black text-white transition hover:border-[#f6c95a]/70 hover:bg-[#0b1f17] focus-ring sm:w-auto ${className}`}
    >
      <BadgeCheck className="size-4 text-[#f6c95a]" aria-hidden="true" />
      Verify ISA Credentials
    </a>
  );
}

export const VerifyReportButton = VerifyIsaButton;

export function SchedulePhoneButton({
  href = calendlySchedulingUrl,
  className = ""
}: {
  href?: string;
  className?: string;
}) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      data-track-event="Schedule Phone Click"
      data-track-location="site_cta"
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-teal-300/35 bg-[#07131b] px-5 py-3 text-center text-sm font-black uppercase tracking-[0.04em] text-white transition hover:border-[#f6c95a]/70 hover:bg-[#0b1f17] focus-ring sm:w-auto ${className}`}
    >
      <CalendarDays className="size-4 text-[#f6c95a]" aria-hidden="true" />
      Schedule a Phone Consultation
    </a>
  );
}

export function SubmitPhotosButton({
  href = consultationAnchor,
  className = ""
}: {
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      data-track-event="Submit Photos Click"
      data-track-location="site_cta"
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-teal-300/35 bg-[#07131b] px-4 py-3 text-center text-sm font-bold text-white transition hover:border-[#f6c95a]/70 hover:bg-[#0b1f17] focus-ring sm:w-auto ${className}`}
    >
      <ImageUp className="size-4 text-[#f6c95a]" aria-hidden="true" />
      Submit Photos With Request
    </a>
  );
}

export const TreeBenefitsButton = SubmitPhotosButton;
