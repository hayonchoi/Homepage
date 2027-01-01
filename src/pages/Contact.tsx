import type { ReactNode } from "react";
import { ButtonLink, PageHeader } from "@/components/site";

const BASE = import.meta.env.BASE_URL;
const EMAIL = "hayon.michelle@kaist.ac.kr";

const lookingFor = [
  "Background in public health, epidemiology, environmental science, or related fields",
  "Interest in climate change and its impacts on human health",
  "Experience or interest in spatiotemporal data analysis, GIS, or machine learning",
  "Self-motivated and passionate about health equity",
];

// 기업·기관이 문의할 수 있는 주제 (Research 페이지의 기술 분야와 같은 내용)
const partnerTopics = [
  "Healthy buildings and multimodal indoor sensing",
  "Early warning systems and heat action plans",
  "Smartphone applications for personalized risk",
  "Green Finance and TNFD",
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-border py-8 first:border-t-0 first:pt-0">
      <h3 className="text-2xl md:text-3xl">{title}</h3>
      <div className="mt-4 max-w-[40em] space-y-4 text-[17px] leading-relaxed">{children}</div>
    </div>
  );
}

export default function Contact() {
  return (
    <div>
      <PageHeader title="Join or partner">
        We are looking for motivated students and researchers who are passionate about climate change, environmental health, and public health equity at KAIST.
      </PageHeader>

      <section id="students" className="scroll-mt-20 bg-white py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-24">
          <div>
            <h2 className="text-4xl md:text-[52px]">For students</h2>
            {/* 학생 모집 릴스 (public/films/join-step-lab.mp4) */}
            <figure className="mt-8 max-w-[320px]">
              <video
                className="aspect-[9/16] w-full rounded bg-[#050b10]"
                src={`${BASE}films/join-step-lab.mp4?v=2`}
                poster={`${BASE}films/join-step-lab.jpg?v=2`}
                aria-label="Join STEP Lab, a short film in Korean with English subtitles"
                controls
                playsInline
                preload="none"
              />
              <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Will you join our lab? 28 seconds, in Korean with English subtitles. The scenes are AI-generated.
              </figcaption>
            </figure>
          </div>
          <div>
            <Block title="Graduate students (Ph.D. / M.S.)">
              <p>
                If you are interested in pursuing graduate studies with the STEP Lab, please apply through the KAIST admissions process. We encourage you to reach out to Prof. Choi in advance to discuss your research interests.
              </p>
              <p>
                Please email your CV, transcripts, and a brief description of your research interests with the subject line{" "}
                <strong className="font-semibold">[Prospective Student] Your Name</strong>.
              </p>
            </Block>
            <Block title="Undergraduate research">
              <p>
                Undergraduate students interested in gaining hands-on research experience in environmental health and climate science are welcome to apply. Please send your CV and a brief statement of interest to Prof. Choi.
              </p>
            </Block>
            <Block title="What we look for">
              <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                {lookingFor.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Block>
            <ButtonLink href={`mailto:${EMAIL}?subject=${encodeURIComponent("[Prospective Student] Your Name")}`}>Email Prof. Choi</ButtonLink>
          </div>
        </div>
      </section>

      <section id="partners" className="scroll-mt-20 bg-[#0b3b3a] py-16 text-[#eef5f3] md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-24">
          <h2 className="text-4xl md:text-[52px]">For companies and institutions</h2>
          <div>
            <p className="max-w-[36em] text-lg leading-relaxed">
              If your work touches environment and health, tell us what you are trying to find out. These are the applied topics we work on:
            </p>
            <ul className="mt-7">
              {partnerTopics.map((t) => <li key={t} className="border-t border-white/25 py-3.5 text-lg">{t}</li>)}
            </ul>
            <div className="mt-7">
              <ButtonLink look="bright" href={`mailto:${EMAIL}?subject=${encodeURIComponent("[Partnership] Your organization")}`}>Email Prof. Choi</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-5 py-16 md:py-24 lg:grid-cols-[5fr_6fr] lg:gap-24">
        <h2 className="text-4xl md:text-[52px]">Find us</h2>
        <address className="text-lg not-italic leading-relaxed">
          Korea Advanced Institute of Science and Technology (KAIST)
          <br />
          N26-326, 291 Daehak-ro, Yuseong, Daejeon, South Korea
          <br />
          <a href={`mailto:${EMAIL}`} className="mt-2 inline-block font-semibold text-accent underline underline-offset-4">{EMAIL}</a>
        </address>
      </section>
    </div>
  );
}
