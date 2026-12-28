import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  GraduationCap,
  Handshake,
  Target,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buttonVariants } from "@/components/ui/Button";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { TrustedPartnersSection } from "@/components/shared/TrustedPartnersSection";
import {
  ABOUT_CORE_VALUES,
  ABOUT_FACILITIES,
  ABOUT_FACULTY_TRACKS,
  ABOUT_HERO_STATS,
  ABOUT_METHODOLOGY,
} from "@/components/features/about/about-data";

export function AboutContent() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF8F8] via-white to-[#FDF1F1] pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container-page space-y-10">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
                <span className="signature-slash" />
                <span>About Srikara Academy</span>
              </div>

              <h1 className="heading-1 text-[#111111]">
                Learn with Purpose.{" "}
                <span className="text-[#B5121B]">Grow with Confidence.</span>
              </h1>

              <p className="text-sm md:text-base leading-relaxed text-[#555555]">
                Srikara Training And Placement Academy in Coimbatore bridges the
                gap between academic theory and modern workplace expectations
                through practical training, guided projects, and structured
                career preparation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/courses"
                  className={buttonVariants({ variant: "primary", size: "md" })}
                >
                  <span>Explore Our Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/book-demo"
                  className={buttonVariants({ variant: "secondary", size: "md" })}
                >
                  Book Free Demo
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2 sm:max-w-md">
                {[
                  "Practical Lab Training",
                  "1-on-1 Mentorship",
                  "Coimbatore & Online",
                  "Placement Support",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-[#EAEAEA] bg-white px-3 py-2 text-xs font-medium text-[#292929]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B5121B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#141418] shadow-lg">
                <Image
                  src="/images/hero-students.jpg"
                  alt="Students learning at Srikara Academy Coimbatore"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6 rounded-2xl border border-[#EAEAEA] bg-white px-4 py-3 shadow-lg">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B5121B]">
                  Gandhipuram, Coimbatore
                </p>
                <p className="text-xs font-semibold text-[#111111]">
                  Practical Corporate Education &amp; Placement Desk
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-sm md:grid-cols-4">
            {ABOUT_HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-l-2 border-[#B5121B]/25 pl-4 first:border-l-0 first:pl-0 md:first:border-l-2 md:first:pl-4"
              >
                <p className="text-2xl md:text-3xl font-extrabold text-[#B5121B]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#555555]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container-page space-y-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
                <span className="signature-slash" />
                <span>Our Academy Story</span>
              </div>
              <h2 className="heading-2 text-[#111111]">
                Founded in Coimbatore to make practical training accessible
              </h2>
              <p className="text-sm md:text-base text-[#292929] leading-relaxed">
                Srikara Academy was founded in Coimbatore with a clear goal: to
                make practical, career-focused training accessible to students,
                graduates, and professionals seeking real skill competence.
              </p>
              <p className="text-sm md:text-base text-[#666666] leading-relaxed">
                Rather than focusing solely on theoretical lectures, every
                programme emphasizes hands-on application—whether building full
                stack applications, querying business data, preparing GST and
                Tally Prime accounts, managing cloud ledgers in Zoho Books, or
                executing digital campaigns and UX prototypes.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Full Stack Web",
                  "Data Analytics",
                  "TallyPrime & GST",
                  "Zoho Books",
                  "AI & GenAI",
                  "UX/UI Design",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#FDF2F2] px-2.5 py-1 text-xs font-semibold text-[#B5121B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/courses"
                  className={buttonVariants({ variant: "primary", size: "md" })}
                >
                  <span>Explore Our Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#EAEAEA] shadow-lg">
                <Image
                  src="/images/academy-campus.jpg"
                  alt="Srikara Academy Campus Interior in Coimbatore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-[#111827] p-7 text-white shadow-md">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2B400] text-[#111111]">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">Our Vision</h3>
              <p className="mt-3 text-sm md:text-base text-white/80 leading-relaxed">
                To be a trusted hub for practical professional education and
                career development—empowering learners across technology,
                analytics, AI, finance, and digital design to step into modern
                workplaces with confidence.
              </p>
            </div>

            <div className="rounded-2xl border border-[#F5D0D0] bg-[#FDF2F2] p-7 text-[#111111]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B5121B] text-white">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#111111]">
                Our Mission
              </h3>
              <p className="mt-3 text-sm md:text-base text-[#292929] leading-relaxed">
                To deliver structured, industry-relevant training anchored in
                daily hands-on practice, real-world projects, and dedicated
                career preparation support tailored to every learner&apos;s growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#EAEAEA] bg-[#FDF7F7] py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Our Core Values</span>
            </div>
            <h2 className="heading-2 mt-2 text-[#111111]">
              The principles behind every classroom session
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              The educational standards that guide our instruction, project
              reviews, and career conversations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ABOUT_CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  tabIndex={0}
                  className="group rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-xs outline-none transition-all duration-200 hover:-translate-y-1 hover:border-[#B5121B]/40 hover:shadow-md focus:border-[#B5121B] active:border-[#B5121B]/60"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#B5121B] transition-colors group-hover:bg-[#B5121B] group-hover:text-white group-focus:bg-[#B5121B] group-focus:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111111] transition-colors duration-300 group-hover:text-[#B5121B]">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-xs md:text-sm text-[#666666] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Training Methodology</span>
            </div>
            <h2 className="heading-2 mt-2 text-[#111111]">
              A six-stage pathway from first class to first role
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Built for deep comprehension, daily hands-on execution, and
              verifiable interview readiness.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {ABOUT_METHODOLOGY.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.step}
                  tabIndex={0}
                  className="group relative overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-5 pt-6 outline-none transition-all duration-200 hover:-translate-y-1 hover:border-[#B5121B]/35 hover:bg-white hover:shadow-md focus:border-[#B5121B] focus:bg-white active:bg-white"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left bg-[#B5121B] transition-all duration-300 group-hover:h-1.5 group-hover:bg-[#F2B400]"
                  />
                  <div className="flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FDF2F2] text-[#B5121B] transition-colors group-hover:bg-[#B5121B] group-hover:text-white group-focus:bg-[#B5121B] group-focus:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-extrabold text-[#999999] transition-colors group-hover:text-[#B5121B]">
                      {m.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111111] transition-colors duration-300 group-hover:text-[#B5121B]">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#666666] leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0F172A] text-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F2B400]">
              <span className="signature-slash" />
              <span>Domain Faculty &amp; Mentorship</span>
            </div>
            <h2 className="heading-2 mt-2 text-white">
              Five faculty tracks, one-on-one doubt resolution
            </h2>
            <p className="mt-2 text-sm md:text-base text-white/75">
              Our instructional teams combine industry practice with patient,
              personalized mentoring across five core domains.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ABOUT_FACULTY_TRACKS.map((track) => (
              <div
                key={track.domain}
                tabIndex={0}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.05] p-6 outline-none transition-all duration-200 hover:-translate-y-1 hover:border-[#F2B400]/60 hover:bg-white/[0.09] focus:border-[#F2B400] active:border-[#F2B400]/70"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2B400] text-[#111111] transition-transform group-hover:scale-105">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#F2B400]">
                    {track.domain}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {track.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-[#F2B400] transition-colors duration-300 group-hover:bg-[#F2B400]/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-white/75 leading-relaxed">
                    {track.summary}
                  </p>
                </div>
              </div>
            ))}

            <div className="group flex flex-col justify-between rounded-2xl border border-transparent bg-[#B5121B] p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F2B400]/60 hover:bg-[#C41620] hover:shadow-xl hover:shadow-black/40">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F2B400]">
                  Academic Counselling
                </p>
                <h3 className="text-xl font-bold text-white">
                  Not sure which track fits your background?
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Meet our faculty advisors in Coimbatore or online for a free
                  15-minute skill roadmap and live demo class.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/book-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#111111] shadow transition-colors hover:bg-[#F5F5F5]"
                >
                  <span>Book Free Demo</span>
                  <ArrowRight className="h-4 w-4 text-[#B5121B]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Campus Facilities</span>
            </div>
            <h2 className="heading-2 mt-2 text-[#111111]">
              Focused, technology-enabled spaces in Gandhipuram
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Located centrally at Cross Cut Road, Gandhipuram in Coimbatore,
              our campus provides dedicated labs and mentoring spaces.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ABOUT_FACILITIES.map((fac) => (
              <article
                key={fac.title}
                className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-xs"
              >
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={fac.image}
                    alt={fac.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#111111]">
                    {fac.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#666666] leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#F2D5D5] bg-[#FDF5F5] p-6 md:p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F2B400] text-[#111111]">
                <Handshake className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B5121B]">
                  Verified Official Training Tie-Up
                </p>
                <h3 className="text-lg md:text-xl font-bold text-[#111111]">
                  Official Zoho Partner for Zoho Books Training
                </h3>
                <p className="text-sm text-[#444444] leading-relaxed">
                  Srikara Academy is officially tied up with Zoho for Zoho Books
                  Training, equipping learners with real cloud accounting
                  workflows alongside our college workshops and corporate
                  upskilling programs.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/courses/zoho-books"
                className={buttonVariants({ variant: "primary", size: "md" })}
              >
                Explore Zoho Books
              </Link>
              <Link
                href="/college-partnerships"
                className={buttonVariants({ variant: "secondary", size: "md" })}
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustedPartnersSection surface="grey" />

      <CtaBanner />
    </div>
  );
}
