import { Fragment } from "react";
import { Link } from "wouter";
import { PageHeader } from "@/components/site";

const BASE = import.meta.env.BASE_URL;

const researchAreas = [
  {
    id: "climate-health",
    paperTopic: "Temperature", // Publications 페이지에서 보여줄 주제
    image: `${BASE}research-plate-1.webp`,
    ground: "#d9562f", // 그림 바탕색과 같은 배경색
    ink: "#2b0d10",
    focus: "74%", // 휴대폰에서 그림의 어느 쪽을 보여줄지 (왼쪽 0% ~ 오른쪽 100%)
    title: "Climate-Health Impact",
    description: "The group examines how climate extremes — heat waves and shifting ecosystems — affect human health, using spatiotemporal data from global multi-country datasets to individual-level records. A central focus is identifying who is most vulnerable and why, including the role of energy access and adaptive capacity.",
    topics: [
      "Heat-related mortality across multiple countries",
      "Electricity use, energy access, and heat vulnerability",
      "Climate change, invasive species, and emerging infectious disease risk",
      "Early warning systems for climate-health risks"
    ]
  },
  {
    id: "industrial-pollution",
    paperTopic: "Air Pollution", // Publications 페이지에서 보여줄 주제
    image: `${BASE}research-plate-2.webp`,
    ground: "#d9a441", // 그림 바탕색과 같은 배경색
    ink: "#231a10",
    focus: "46%", // 휴대폰에서 그림의 어느 쪽을 보여줄지 (왼쪽 0% ~ 오른쪽 100%)
    title: "Industrial Pollution & Environmental Justice",
    description: "The group investigates how living near industrial facilities shapes health across the life course, from birth outcomes to cognitive aging. Combining nationwide surveys, cohort data, and geospatial exposure modeling, this work highlights socioeconomic disparities in pollution burden, in collaboration with Yale University.",
    topics: [
      "Industrial-complex proximity and cognitive decline",
      "Industrial sector emissions and adverse birth outcomes",
      "Socioeconomic vulnerability and environmental justice",
      "Address-linked environmental exposure in cohort studies",
      "Wildfire, industry, and financial risk"
    ]
  },
  {
    id: "greenspace",
    paperTopic: "Greenspace", // Publications 페이지에서 보여줄 주제
    image: `${BASE}research-plate-3.webp`,
    ground: "#1f6148", // 그림 바탕색과 같은 배경색
    ink: "#f1f6e4",
    focus: "50%", // 휴대폰에서 그림의 어느 쪽을 보여줄지 (왼쪽 0% ~ 오른쪽 100%)
    title: "Nature, Biodiversity & Health",
    description: "The group applies GIS, land-cover data, and species distribution modeling to explore how greenspace, landscape structure, and biodiversity relate to mental and physical health. The lab also investigates Green Finance and the Taskforce on Nature-related Financial Disclosures (TNFD) as mechanisms for addressing nature-related risks.",
    topics: [
      "Biodiversity (bird species richness) and perceived stress",
      "Landscape ecological characteristics and mental health",
      "Greenspace, blue space, and health outcomes",
      "Applying GIS and ML to environmental exposures",
      "Green Finance and TNFD"
    ]
  },
  {
    id: "technology",
    paperTopic: "Digital Health", // Publications 페이지에서 보여줄 주제
    image: `${BASE}research-plate-4.webp`,
    ground: "#0b3b3a", // 그림 바탕색과 같은 배경색
    ink: "#e6f6f2",
    focus: "66%", // 휴대폰에서 그림의 어느 쪽을 보여줄지 (왼쪽 0% ~ 오른쪽 100%)
    title: "Technology-Based Health Solutions",
    description: "The lab develops technology-based solutions that turn research insights into actionable public health tools, from early warning systems and smartphone applications to sensor-based monitoring of healthy indoor environments.",
    topics: [
      "Early warning systems and heat action plans",
      "Smartphone applications for personalized risk",
      "Healthy buildings and multimodal indoor sensing",
      "Public health communication tools"
    ]
  }
];

const stepName = [
  { word: "Smart", ko: "데이터 속에서 의미를 찾고", en: "Finding meaning within data" },
  { word: "Transformation", ko: "그 결과가 사회에 실제로 활용될 수 있는 지식으로의 전환", en: "Translating findings into knowledge that society can truly use" },
  { word: "Environmental", ko: "환경과", en: "The environment, and" },
  { word: "Public-health", ko: "더 많은 사람이 더 건강한 삶을 누릴 수 있도록", en: "So that more people can live healthier lives" },
];

export default function Research() {
  return (
    <div>
      <PageHeader title="Research">
        Our research group's goal is to improve health and promote health equity, and advance our understanding of the impacts of climate change on health. We utilize spatiotemporal data ranging from global to individual scales to examine the relationships between climate extremes and human health.
      </PageHeader>

      {researchAreas.map((area) => (
        <section key={area.id} id={area.id} className="scroll-mt-20 overflow-hidden" style={{ background: area.ground, color: area.ink }}>
          <div className="wrap grid gap-8 pb-10 pt-16 md:pt-28 lg:grid-cols-[6fr_5fr] lg:gap-20 lg:pb-14">
            <h2 className="text-[42px] leading-[1.04] md:text-7xl xl:text-[84px]">
              {/* 낱말 중간의 하이픈(-)에서 줄이 바뀌지 않게 낱말끼리 묶음 */}
              {area.title.split(" ").map((word, i) => (
                <Fragment key={i}><span className="whitespace-nowrap">{word}</span> </Fragment>
              ))}
            </h2>
            <div>
              <p className="max-w-[36em] text-lg leading-relaxed">{area.description}</p>
              <Link
                href={`/publications?topic=${encodeURIComponent(area.paperTopic)}`}
                className="mt-6 inline-block font-semibold underline underline-offset-4 hover:decoration-2 focus-visible:outline-current"
              >
                Related publications
              </Link>
            </div>
          </div>
          <img
            src={area.image}
            alt=""
            width={2200}
            height={943}
            loading="lazy"
            style={{ objectPosition: `${area.focus} 50%` }}
            className="aspect-[5/4] w-full object-cover sm:aspect-[7/3]"
          />
          <ul className="wrap grid pb-16 pt-10 md:grid-cols-2 md:gap-x-14 md:pb-24 md:pt-14">
            {area.topics.map((topic) => (
              <li key={topic} className="border-t border-current/30 py-4 text-lg leading-snug">{topic}</li>
            ))}
          </ul>
        </section>
      ))}

      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="text-4xl md:text-[52px]">What STEP stands for</h2>
          <dl className="mt-10">
            {stepName.map((s) => (
              <div key={s.word} className="grid gap-2 border-t border-border py-6 lg:grid-cols-[5fr_6fr] lg:items-baseline lg:gap-24">
                <dt className="font-serif text-2xl font-semibold md:text-3xl">{s.word}</dt>
                <dd>
                  <p lang="ko" className="text-lg [word-break:keep-all]">{s.ko}</p>
                  <p className="mt-1 text-muted-foreground">{s.en}</p>
                </dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-border pt-10">
            <p lang="ko" className="max-w-[28em] text-xl leading-relaxed [text-wrap:balance] [word-break:keep-all] md:text-2xl">
              발걸음이 아닌, 환경이 보내는 신호에서 사람을 지키는 과학으로의 방향
            </p>
            <p className="mt-3 max-w-[40em] text-muted-foreground">
              Not just a step forward: a direction toward science that protects people from the signals the environment sends.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
