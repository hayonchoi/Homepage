import { ButtonLink, PageHeader, textLink } from "@/components/site";

const BASE = import.meta.env.BASE_URL;
const collaborators = [
  {
    id: "yale-bell",
    institution: "Yale University",
    lab: "Bell Lab",
    department: "School of Public Health",
    pi: "Prof. Michelle L. Bell",
    description:
      "The Bell Lab at Yale School of Public Health studies how environmental exposures — including air pollution, heat, and climate change — affect human health. The lab uses large epidemiological datasets and advanced statistical methods to understand population-level health risks and inform public health policy. Prof. Choi completed her Ph.D. under the mentorship of Prof. Bell, and continues to collaborate on projects examining climate-health disparities and the role of green space in modifying heat and pollution-related outcomes.",
    url: "https://bell-lab.yale.edu/",
    logo: `${BASE}yale-logo.png`,
    topics: ["Air Pollution", "Climate & Health", "Epidemiology", "Environmental Exposure", "Green Space"],
    location: "New Haven, CT, USA"
  },
  {
    id: "harvard-weisskopf",
    institution: "Harvard University",
    lab: "Weisskopf Lab",
    department: "Harvard T.H. Chan School of Public Health",
    pi: "Prof. Marc G. Weisskopf",
    description:
      "The Weisskopf Lab at Harvard T.H. Chan School of Public Health focuses on the epidemiology of neurological and developmental outcomes in relation to environmental exposures. Research in the lab investigates how factors such as air pollution, metals, and other environmental agents affect the nervous system across the lifespan. Prof. Choi worked as a Postdoctoral Fellow in the Weisskopf Lab, where she studied the associations between perinatal environmental exposures and neurodevelopmental outcomes including autism spectrum disorder.",
    url: "https://hsph.harvard.edu/research/weisskopf-lab/",
    logo: `${BASE}harvard-logo.svg`,
    topics: ["Neurodevelopment", "Environmental Neurotoxicology", "Air Pollution", "Epidemiology", "Autism"],
    location: "Boston, MA, USA"
  }
];

export default function Collaborations() {
  return (
    <div>
      <PageHeader title="Collaborations">
        STEP Lab collaborates with leading research groups around the world to advance our understanding of environmental exposures and their impacts on public health.
      </PageHeader>

      <div className="bg-white">
        {collaborators.map((c) => (
          <section key={c.id} className="wrap">
            <div className="grid gap-8 border-t border-border py-16 md:py-20 lg:grid-cols-[4fr_7fr] lg:gap-20">
              <div>
                <img src={c.logo} alt={c.institution} loading="lazy" className="h-20 w-auto max-w-[220px] object-contain object-left" />
                <p className="mt-6 text-muted-foreground">{c.department}<br />{c.location}</p>
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl">{c.lab}</h2>
                <p className="mt-3 text-lg text-muted-foreground">{c.pi}</p>
                <p className="mt-6 max-w-[42em] text-[17px] leading-relaxed">{c.description}</p>
                <p className="mt-5 max-w-[42em]"><strong className="font-semibold">Topics:</strong> {c.topics.join(", ")}</p>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className={`mt-5 inline-block ${textLink}`}>Visit the {c.lab} website</a>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="wrap grid gap-7 py-20 md:py-28 lg:grid-cols-[5fr_6fr] lg:items-end lg:gap-24">
        <h2 className="text-4xl md:text-[52px]">Have a question we could study together?</h2>
        <div><ButtonLink href="/contact#partners">Work with us</ButtonLink></div>
      </section>
    </div>
  );
}
