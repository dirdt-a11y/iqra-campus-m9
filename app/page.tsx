import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { campuses, faculties, life, rankings } from "@/lib/university";

const featured = campuses.find((campus) => campus.featured)!;
const directory = campuses.filter((campus) => !campus.featured);

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-ink/10">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:items-end lg:py-24">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.22em] text-brass uppercase">
                Karachi · Hyderabad · Islamabad
              </p>
              <h1 className="mt-4 max-w-xl font-heading text-[2.7rem] leading-[1.02] font-medium tracking-tight text-ink sm:text-6xl lg:text-7xl">
                A university named for the word <span className="italic">Read</span>.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-ink/75 sm:text-lg">
                Iqra opened in Karachi in January 1998 and was chartered by the
                Government of Sindh in 2000. The aim is unchanged: world-class
                study at a price families can plan for.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#academics"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-pine"
                >
                  Explore faculties
                </a>
                <a
                  href="#campuses"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-ink/20 px-6 text-sm font-medium text-ink transition-colors hover:bg-ink/5"
                >
                  Find a campus
                </a>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-3xl bg-ink p-6 text-paper shadow-[0_24px_60px_-32px_rgba(20,32,51,0.7)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.2em] text-gilt uppercase">
                      Featured campus
                    </p>
                    <h2 className="mt-2 font-heading text-3xl">{featured.name}</h2>
                    <p className="mt-1 text-sm text-paper/70">
                      {featured.address}
                    </p>
                  </div>
                  <p className="font-arabic text-4xl leading-none text-gilt">اقرأ</p>
                </div>
                <div
                  className="mt-6 grid grid-cols-6 gap-1.5"
                  aria-hidden="true"
                >
                  {Array.from({ length: 48 }, (_, index) => (
                    <span
                      key={index}
                      className={
                        index % 7 === 0
                          ? "h-2.5 rounded-[2px] bg-gilt"
                          : "h-2.5 rounded-[2px] bg-white/18"
                      }
                    />
                  ))}
                </div>
                <p className="mt-6 text-sm leading-6 text-paper/80">
                  {featured.detail} Telephone {featured.phone}.
                </p>
                <a
                  href="#campuses"
                  className="mt-5 inline-flex text-sm text-gilt underline decoration-gilt/40 underline-offset-4"
                >
                  See every campus
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section aria-label="Rankings reported by the university" className="border-b border-ink/10">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
            {rankings.map((item) => (
              <div
                key={item.label}
                className="border-ink/10 px-5 py-6 odd:border-r sm:px-8 lg:border-r lg:py-8 lg:last:border-r-0"
              >
                <dt className="font-heading text-3xl tracking-tight text-ink sm:text-4xl">
                  {item.figure}
                </dt>
                <dd className="mt-1 max-w-[12rem] text-sm leading-5 text-ink/65">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mx-auto max-w-6xl px-5 pb-6 text-xs text-ink/50 sm:px-8">
            Figures are those published by Iqra University, including a national
            rank of 15th and 2nd place among private-sector universities in Sindh.
          </p>
        </section>

        <section id="academics" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <p className="text-xs tracking-[0.2em] text-brass uppercase">Academics</p>
              <h2 className="mt-3 font-heading text-4xl leading-tight tracking-tight sm:text-5xl">
                Seven faculties, one charter.
              </h2>
              <p className="mt-4 text-sm leading-6 text-ink/70">
                Programs are recognized by the Higher Education Commission.
                Professional degrees are also accredited by bodies such as PEC,
                NBEAC, NCEAC, NACTE, the Pharmacy Council, the nursing council,
                and the Pakistan Bar Council.
              </p>
            </div>
            <ol className="lg:col-span-8">
              {faculties.map((faculty, index) => (
                <li
                  key={faculty.name}
                  className="grid gap-3 border-t border-ink/10 py-6 sm:grid-cols-[auto_1fr] sm:gap-6"
                >
                  <span className="font-heading text-sm text-brass">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-2xl tracking-tight">
                      {faculty.name}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-ink/70">
                      {faculty.summary}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {faculty.programs.map((program) => (
                        <li
                          key={program}
                          className="rounded-full bg-ink/5 px-3 py-1 text-xs text-ink/80"
                        >
                          {program}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="campuses" className="border-y border-ink/10 bg-[#ebe4d6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] text-brass uppercase">Campuses</p>
              <h2 className="mt-3 font-heading text-4xl leading-tight tracking-tight sm:text-5xl">
                Eight addresses. The same standard.
              </h2>
              <p className="mt-4 text-sm leading-6 text-ink/70">
                Classrooms are air-conditioned and fitted with audio-visual
                teaching tools. Across the network you will also find computing
                labs, libraries, incubation space, auditoriums, prayer halls,
                and sports facilities.
              </p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {directory.map((campus) => (
                <li key={campus.name} className="rounded-2xl bg-paper p-5 ring-1 ring-ink/10">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-heading text-xl">{campus.name}</h3>
                    <span className="text-xs tracking-wide text-brass uppercase">
                      {campus.city}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-ink/80">{campus.address}</p>
                  <p className="mt-2 text-sm leading-6 text-ink/65">{campus.detail}</p>
                  {campus.phone ? (
                    <a
                      href={`tel:${campus.phone.replace(/[^\d]/g, "")}`}
                      className="mt-3 inline-flex text-sm text-ink underline decoration-brass underline-offset-4"
                    >
                      {campus.phone}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="life" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs tracking-[0.2em] text-brass uppercase">Campus life</p>
          <h2 className="mt-3 max-w-xl font-heading text-4xl leading-tight tracking-tight sm:text-5xl">
            Study is the centre. It is not the whole day.
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {life.map((item) => (
              <article key={item.kicker} className="rounded-2xl border border-ink/10 p-6 sm:p-8">
                <p className="text-xs tracking-[0.18em] text-brass uppercase">{item.kicker}</p>
                <h3 className="mt-3 font-heading text-2xl tracking-tight sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-ink/70">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="admissions" className="bg-pine text-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs tracking-[0.2em] text-gilt uppercase">Admissions</p>
              <h2 className="mt-3 font-heading text-4xl leading-tight tracking-tight sm:text-5xl">
                Entry runs through the IU Admission Test.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-paper/75">
                Merit lists weigh matriculation, intermediate results, and the
                admission test. Some programs also interview. The percentage you
                need depends on the faculty — business pathways often start at
                45% in intermediate, while engineering and accredited computing
                programs ask for more.
              </p>
              <a
                href="https://iqra.edu.pk/"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-gilt px-6 text-sm font-medium text-ink transition-opacity hover:opacity-90"
              >
                Begin at iqra.edu.pk
              </a>
            </div>
            <ol className="lg:col-span-6 lg:pt-10">
              {[
                ["Choose a faculty", "Compare programs, then confirm which campuses actually teach the degree."],
                ["Sit the IUAT", "The admission test is required for undergraduate entry and is held in batches through the cycle."],
                ["Watch the merit list", "Offers follow relative grading on academics, the test, and interviews where they apply."],
              ].map(([title, body], index) => (
                <li key={title} className="border-t border-white/15 py-5">
                  <p className="text-xs tracking-[0.16em] text-gilt uppercase">Step 0{index + 1}</p>
                  <h3 className="mt-1 font-heading text-2xl">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-paper/75">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
