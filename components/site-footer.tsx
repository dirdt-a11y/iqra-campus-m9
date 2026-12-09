import { campuses } from "@/lib/university";

export function SiteFooter() {
  const reachable = campuses.filter((campus) => campus.phone);

  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-arabic text-3xl text-gilt">اقرأ</p>
          <p className="mt-3 max-w-sm font-heading text-3xl leading-tight">
            Iqra University
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-paper/70">
            Chartered by the Government of Sindh under Ordinance VI of 2000.
            Recognized by the Higher Education Commission of Pakistan.
          </p>
        </div>

        <div className="lg:col-span-4">
          <h2 className="text-xs tracking-[0.18em] text-gilt uppercase">
            Switchboard
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {reachable.map((campus) => (
              <li key={campus.name} className="flex items-baseline justify-between gap-4">
                <span className="text-paper/75">{campus.name.replace(" Campus", "")}</span>
                <a href={`tel:${campus.phone.replace(/[^\d]/g, "")}`} className="whitespace-nowrap text-paper hover:text-gilt">
                  {campus.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs tracking-[0.18em] text-gilt uppercase">
            Visit
          </h2>
          <p className="mt-4 text-sm leading-6 text-paper/75">
            Main Campus
            <br />
            Shaheed-e-Millat Road
            <br />
            Defence View, Karachi 75500
          </p>
          <a
            href="https://iqra.edu.pk/campuses/"
            className="mt-5 inline-flex text-sm text-paper underline decoration-brass underline-offset-4"
          >
            All campus pages
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Iqra University · Karachi, Hyderabad, and Islamabad</p>
          <p>Rankings and counts are as published by the university.</p>
        </div>
      </div>
    </footer>
  );
}
