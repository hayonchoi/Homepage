import { Link } from "wouter";
import { HeroFilm } from "@/components/HeroFilm";
import { FilmButton, films } from "@/components/FilmPlayer";
import { ButtonLink, textLink } from "@/components/site";
import { newsItems, type NewsItem } from "@/pages/News";

const BASE = import.meta.env.BASE_URL;

// 대표 연구 결과: 폭염 때 사망 위험이 얼마나 높아지는지 (Choi et al., 2022)
const heatRisk = [
  { place: "least green places", percent: 46, color: "#c8502c" },
  { place: "in between", percent: 24, color: "#c08a35" },
  { place: "greenest places", percent: 19, color: "#2c8a5a" },
];

const areas = [
  { id: "climate-health", title: "Climate and health", text: "Heat, energy access, and the people most vulnerable to both" },
  { id: "industrial-pollution", title: "Industrial exposure", text: "Living near industry, from birth outcomes to cognitive aging" },
  { id: "greenspace", title: "Nature and biodiversity", text: "Greenspace, biodiversity, and mental health" },
  { id: "technology", title: "Health technology", text: "Early warning, personal risk apps, and healthy buildings" },
];

// 소식은 News.tsx 목록에서 자동으로 가져옵니다: 사진 있는 최신 소식 2개 + 사진 없는 최신 소식 1개
const withPhotos = newsItems.filter((n) => n.images?.length).slice(0, 2);
const [lead, second] = withPhotos;
const latestText = newsItems.find((n) => !withPhotos.includes(n));

function NewsCard({ item, big }: { item: NewsItem; big?: boolean }) {
  return (
    <Link href={`/news#news-${item.id}`} className="group block">
      {item.images?.[0] && (
        <img
          src={`${BASE}news/${item.images[0]}`}
          alt=""
          loading="lazy"
          className={`mb-5 w-full rounded object-cover object-[50%_70%] ${big ? "aspect-[3/2]" : "aspect-video"}`}
        />
      )}
      <h3 className={`${big ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"} underline-offset-4 group-hover:underline`}>{item.title}</h3>
      <p className="mt-2 text-[15px] text-muted-foreground">{item.date}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="-mt-20">
      <section className="relative bg-[#050b10] text-[#f3efe4] md:flex md:h-[min(860px,100svh)] md:min-h-[620px] md:items-end">
        <HeroFilm />
        <div className="wrap relative pb-14 pt-9 md:pointer-events-none md:pb-24 md:[&_a]:pointer-events-auto md:[&_button]:pointer-events-auto">
          <h1 className="max-w-[8.5em] text-5xl md:text-7xl lg:text-[80px]">We make the invisible visible.</h1>
          <p className="mb-8 mt-6 max-w-[29em] text-lg leading-relaxed text-[#cfd8d8] md:text-xl">
            STEP Lab at KAIST studies how the environment shapes human health, and turns the evidence into tools that protect people.
          </p>
          <div className="flex flex-wrap gap-3">
            <FilmButton
              film="research"
              className="min-h-12 rounded bg-[#2fd3c6] px-6 py-3 font-semibold text-[#04211f] transition-colors hover:bg-white focus-visible:outline-white"
            >
              Watch our research ({films.research.length})
            </FilmButton>
            <ButtonLink href="/contact" look="line">Join the lab</ButtonLink>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-24">
        <div>
          <h2 className="text-4xl md:text-[52px]">Extreme heat is less deadly where there is more green.</h2>
          <p className="mt-6 max-w-[31em] text-lg leading-relaxed">
            We compared 452 locations in 24 countries. The link between heat and death was weaker in greener places.
          </p>
          <p className="mt-4 max-w-[36em] text-sm leading-relaxed text-muted-foreground">
            Choi et al., eBioMedicine, 2022. Increase in the risk of death at extreme heat, compared with the lowest-risk temperature.
          </p>
          <a
            href="https://www.thelancet.com/journals/ebiom/article/PIIS2352-3964%2822%2900433-9/fulltext"
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-6 inline-block ${textLink}`}
          >
            Read the study
          </a>
        </div>
        <dl className="grid gap-7">
          {heatRisk.map((r) => (
            <div key={r.place}>
              <div className="flex flex-row-reverse items-baseline justify-end gap-3">
                <dt>{r.place}</dt>
                <dd className="font-serif text-[46px] font-semibold leading-none lining-nums">+{r.percent}%</dd>
              </div>
              <div className="mt-3 h-3.5 rounded-sm" style={{ width: `${(r.percent / 46) * 100}%`, background: r.color }} />
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-[#0b3b3a] py-20 text-[#eef5f3] md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-24">
          <h2 className="text-4xl md:text-[52px]">See it in one minute</h2>
          <div>
            {(["why", "research"] as const).map((key) => (
              <FilmButton
                key={key}
                film={key}
                className="group flex w-full items-baseline justify-between gap-6 border-t border-white/25 py-6 text-left focus-visible:outline-white"
              >
                <span className="font-serif text-2xl font-semibold leading-tight underline-offset-4 group-hover:underline md:text-[29px]">{films[key].title}</span>
                <span className="shrink-0 text-[#b9d3cf]">Play, {films[key].length}</span>
              </FilmButton>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="wrap">
          <h2 className="mb-10 text-4xl md:text-[52px]">What we study</h2>
          <ul>
            {areas.map((a) => (
              <li key={a.id}>
                <Link href={`/research#${a.id}`} className="group grid gap-2 border-t border-border py-7 lg:grid-cols-[5fr_6fr] lg:items-baseline lg:gap-24">
                  <h3 className="text-2xl underline-offset-4 group-hover:text-accent group-hover:underline md:text-3xl">{a.title}</h3>
                  <p className="text-lg text-muted-foreground">{a.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-4xl md:text-[52px]">News</h2>
          <Link href="/news" className={textLink}>All news</Link>
        </div>
        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-14">
          {lead && <NewsCard item={lead} big />}
          <div className="grid content-start gap-9">
            {second && <NewsCard item={second} />}
            {latestText && (
              <div className="border-t border-border pt-7">
                <NewsCard item={latestText} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-[5fr_6fr] lg:items-end lg:gap-24">
        <h2 className="text-4xl md:text-6xl">Come and ask the next question.</h2>
        <div>
          <p className="mb-7 max-w-[32em] text-lg leading-relaxed">
            We welcome graduate students, undergraduate researchers, and partners who want to put evidence to work.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact#students">Students: how to join</ButtonLink>
            <ButtonLink href="/contact#partners" look="line">Companies: work with us</ButtonLink>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
}
