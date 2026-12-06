import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";

const publicationsData = [
  {
    id: "pub2026c",
    year: 2026,
    title: "Association between perinatal fine particulate matter and social responsiveness in children",
    authors: "HM Choi, B Cardona, K Lyall, JE Hart, MG Weisskopf",
    venue: "Environmental Advances, 100775",
    type: "journal",
    tags: ["Air Pollution", "Neurodevelopment"],
    link: "https://www.sciencedirect.com/science/article/pii/S2666765726000931"
  },
  {
    id: "pub2026d",
    year: 2026,
    title: "Prenatal Exposure to Wildfire PM2.5 and Risk of ASD and ADHD in Children Enrolled in Medicaid",
    authors: "S Papatheodorou, HM Choi, KF Huybrechts, S Hernandez-Diaz, Y Liu, et al.",
    venue: "JAMA Pediatrics",
    type: "journal",
    tags: ["Wildfire", "Air Pollution", "Neurodevelopment"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:vV6vV6tmYwMC"
  },
  {
    id: "pub2026e",
    year: 2026,
    title: "Preconception, Prenatal and Postnatal PM2.5 Exposure and Neurodevelopmental Disorder Risk among Medicaid Recipients",
    authors: "M Shupler, X Qiu, KF Huybrechts, S Hernandez-Diaz, W Huang, HM Choi, et al.",
    venue: "Environmental Science & Technology 60 (40), 28312–28324",
    type: "journal",
    tags: ["Air Pollution", "Neurodevelopment"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:lSLTfruPkqcC"
  },
  {
    id: "pub2026f",
    year: 2026,
    title: "Maternal Cesarean Section and Offspring ASD or ADHD Risk: A Nurses’ Health Study II Analysis",
    authors: "J Xiao, HM Choi, G Yim, T Rogne, AT DeWan, JE Chavarro, et al.",
    venue: "American Journal of Epidemiology, kwag150",
    type: "journal",
    tags: ["Neurodevelopment", "Epidemiology"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:RYcK_YlVTxYC"
  },
  {
    id: "pub2026g",
    year: 2026,
    title: "Association between greenspace exposure before, during, and after pregnancy and autism spectrum disorder in offspring",
    authors: "B Cardona, HM Choi, K Lyall, JE Hart, P James, MG Weisskopf",
    venue: "Journal of Exposure Science & Environmental Epidemiology 36 (3), 585–593",
    type: "journal",
    tags: ["Greenspace", "Neurodevelopment"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:O3NaXMp0MMsC"
  },
  {
    id: "pub2026b",
    year: 2026,
    title: "Temporal variation in the association between short-term exposure to fine particulate matter and mortality across subpopulations in North Carolina and Michigan, US",
    authors: "RK Stewart, H Kim, Y Song, HM Choi, C Chen, Y Choi, ML Bell",
    venue: "Epidemiology 37 (4), 456",
    type: "journal",
    tags: ["Air Pollution", "Mortality", "Health Disparities"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:RGFaLdJalmkC"
  },
  {
    id: "pub2026a",
    year: 2026,
    title: "Perinatal exposure to gaseous pollutants and autism spectrum disorder in children: A nested case-control study in the Nurses' Health Study II cohort",
    authors: "HM Choi, B Cardona, MA Kioumourtzoglou, F Laden, J Hart, et al.",
    venue: "Environmental Science and Pollution Research 33 (11), 4753–4763",
    type: "journal",
    tags: ["Air Pollution", "Neurodevelopment"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:ns9cj8rnVeAC"
  },
  {
    id: "pub2026h",
    year: 2026,
    title: "Australian Wildfires and Perinatal Health Risks",
    authors: "ML Bell, HM Choi, G Dhamrait, X Feng, JA Fisher, D Foo, Y Guo, S Heo, et al.",
    venue: "Health Effects Institute (Research Report)",
    type: "journal",
    tags: ["Wildfire", "Perinatal Health"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:2P1L_qKh6hAC"
  },
  {
    id: "pub2025f",
    year: 2025,
    title: "A scoping review on the impact of ambient temperature on human infertility",
    authors: "S Heo, G Byun, Y Choi, Y Song, M Bravo, T Ma, R Stewart, HM Choi, et al.",
    venue: "Environmental Research, 123641",
    type: "journal",
    tags: ["Temperature", "Reproductive Health", "Scoping Review"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:YFjsv_pBGBYC"
  },
  {
    id: "pub2025g",
    year: 2025,
    title: "Metrics of Urbanicity and Rurality in US-Based Epidemiologic Studies of Ambient Temperature and Health: A Scoping Review",
    authors: "NP Johnson, A Del Favero-Campbell, A Nori-Sarma, A Amezcua-Smith, HM Choi, et al.",
    venue: "Current Environmental Health Reports 12 (1), 30",
    type: "journal",
    tags: ["Urban-Rural", "Temperature", "Epidemiology"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:hMod-77fHWUC"
  },
  {
    id: "pub2025c",
    year: 2025,
    title: "Does greenspace influence the associations between ambient temperature and violent crime? An observational study",
    authors: "S Heo, HM Choi, SW Delaney, P James, ML Bell",
    venue: "Environmental Research Letters 20 (8), 084064",
    type: "journal",
    tags: ["Greenspace", "Temperature", "Crime & Violence"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:blknAaTinKkC"
  },
  {
    id: "pub2025a",
    year: 2025,
    title: "Preconception, prenatal and early childhood exposure to green space and risk of neurodevelopmental delays: a national cohort study among Medicaid enrollees",
    authors: "HM Choi, KF Huybrechts, S Hernandez-Diaz, X Qiu, M Leung, P James, et al.",
    venue: "Environment International 202, 109666",
    type: "journal",
    tags: ["Greenspace", "Neurodevelopment", "Environmental Exposure"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:JV2RwH3_ST0C"
  },
  {
    id: "pub2025e",
    year: 2025,
    title: "Human Health Impacts of Energy Transitions across the United States among Sociodemographic Subpopulations for the Year 2050",
    authors: "RK Stewart, H Kim, HM Choi, Y Song, Y Zhang, KT Gillingham, DC Esty, et al.",
    venue: "Environmental Science & Technology 59 (24), 11995–12007",
    type: "journal",
    tags: ["Energy Transition", "Health Disparities", "Climate"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:R3hNpaxXUhUC"
  },
  {
    id: "pub2025b",
    year: 2025,
    title: "Temporal trends in the association between temperature and firearm mortality",
    authors: "HM Choi, S Heo, ML Bell",
    venue: "Environmental Research 275, 121384",
    type: "journal",
    tags: ["Temperature", "Mortality", "Climate-Health"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:maZDTaKrznsC"
  },
  {
    id: "pub2025d",
    year: 2025,
    title: "Association between exposure to particulate matter and heart rate variability in vulnerable and susceptible individuals",
    authors: "YW Jeong, HM Choi, Y Park, Y Lee, JY Jung, DR Kang",
    venue: "NPJ Digital Medicine 8 (1), 52",
    type: "journal",
    tags: ["Air Pollution", "Cardiovascular", "Digital Health"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:bEWYMUwI8FkC"
  },
  {
    id: "pub2025h",
    year: 2025,
    title: "Temperature, violent crime, climate change, and vulnerability factors in 44 United States cities",
    authors: "S Heo, HM Choi, JD Berman, ML Bell",
    venue: "Environment International 195, 109246",
    type: "journal",
    tags: ["Temperature", "Crime & Violence", "Climate"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:iH-uZ7U-co4C"
  },
  {
    id: "pub2024b",
    year: 2024,
    title: "Effects of ambient temperature on mental and neurological conditions in older adults: A systematic review and meta-analysis",
    authors: "G Byun, Y Choi, D Foo, R Stewart, Y Song, JY Son, S Heo, X Ning, et al.",
    venue: "Environment International 194, 109166",
    type: "journal",
    tags: ["Temperature", "Mental Health", "Meta-analysis"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:r0BpntZqJG4C"
  },
  {
    id: "pub2024a",
    year: 2024,
    title: "Temperature, crime, and violence: A systematic review and meta-analysis",
    authors: "HM Choi, S Heo, D Foo, Y Song, R Stewart, J Son, ML Bell",
    venue: "Environmental Health Perspectives 132 (10)",
    type: "journal",
    tags: ["Temperature", "Crime & Violence", "Meta-analysis"],
    link: "https://ehp.niehs.nih.gov/doi/full/10.1289/EHP14300"
  },
  {
    id: "pub2024c",
    year: 2024,
    title: "A systematic review of animal feeding operations including concentrated animal feeding operations (CAFOs) for exposure, health outcomes, and environmental justice",
    authors: "JY Son, S Heo, G Byun, D Foo, Y Song, BM Lewis, R Stewart, HM Choi, et al.",
    venue: "Environmental Research 259, 119550",
    type: "journal",
    tags: ["Environmental Justice", "Systematic Review"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:mVmsd5A6BfQC"
  },
  {
    id: "pub2024d",
    year: 2024,
    title: "A nationwide time-series analysis for short-term effects of ambient temperature on violent crime in South Korea",
    authors: "S Heo, HM Choi, JT Lee, ML Bell",
    venue: "Scientific Reports 14 (1), 3210",
    type: "journal",
    tags: ["Temperature", "Crime & Violence"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:4DMP91E08xMC"
  },
  {
    id: "pub2024e",
    year: 2024,
    title: "Wildfire smoke exposure during pregnancy and perinatal, obstetric, and early childhood health outcomes: A systematic review and meta-analysis",
    authors: "D Foo, R Stewart, S Heo, G Dhamrait, HM Choi, Y Song, ML Bell",
    venue: "Environmental Research 241, 117527",
    type: "journal",
    tags: ["Wildfire", "Perinatal Health", "Meta-analysis"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:_kc_bZDykSQC"
  },
  {
    id: "pub2024f",
    year: 2024,
    title: "The effect modification of greenspace and impervious surface on the heat-mortality association: Differences by the dissimilarity index",
    authors: "HM Choi, S Heo, ML Bell",
    venue: "Science of the Total Environment 908, 168074",
    type: "journal",
    tags: ["Greenspace", "Heat", "Mortality"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:YOwf2qJgpHMC"
  },
  {
    id: "pub2023a",
    year: 2023,
    title: "Heat-mortality relationship in North Carolina: Comparison using different exposure methods",
    authors: "HM Choi, ML Bell",
    venue: "Journal of Exposure Science & Environmental Epidemiology 33 (4), 637–645",
    type: "journal",
    tags: ["Heat", "Mortality", "Exposure Assessment"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:KlAtU1dfN6UC"
  },
  {
    id: "pub2022b",
    year: 2022,
    title: "High temperature and its association with work-related injuries by employment status in South Korea, 2017–2018",
    authors: "B Choi, HM Choi, Y Choi, I Kim, S Hwang",
    venue: "Journal of Occupational and Environmental Medicine 64 (11), e690–e694",
    type: "journal",
    tags: ["Heat", "Occupational Health"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:ULOm3_A8WrAC"
  },
  {
    id: "pub2022a",
    year: 2022,
    title: "Effect modification of greenness on the association between heat and mortality: A multi-city multi-country study",
    authors: "HM Choi et al.",
    venue: "eBioMedicine 84, 104251",
    type: "journal",
    tags: ["Greenspace", "Heat", "Mortality"],
    link: "https://www.thelancet.com/journals/ebiom/article/PIIS2352-3964%2822%2900433-9/fulltext"
  },
  {
    id: "pub2022c",
    year: 2022,
    title: "The intersection of immigrant and environmental health: a scoping review of observational population exposure and epidemiologic studies",
    authors: "KC Fong, S Heo, CC Lim, H Kim, A Chan, W Lee, R Stewart, HM Choi, et al.",
    venue: "Environmental Health Perspectives 130 (9), 096001",
    type: "journal",
    tags: ["Health Disparities", "Scoping Review"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:MXK_kJrjxJIC"
  },
  {
    id: "pub2022d",
    year: 2022,
    title: "Effect modification by sex for associations of fine particulate matter (PM2.5) with cardiovascular mortality, hospitalization, and emergency room visits: systematic …",
    authors: "S Heo, JY Son, CC Lim, KC Fong, HM Choi, RU Hernandez-Ramirez, et al.",
    venue: "Environmental Research Letters 17 (5), 053006",
    type: "journal",
    tags: ["Air Pollution", "Cardiovascular", "Systematic Review"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:8k81kl-MbHgC"
  },
  {
    id: "pub2022e",
    year: 2022,
    title: "Exposure to heat during pregnancy and preterm birth in North Carolina: Main effect and disparities by residential greenness, urbanicity, and socioeconomic status",
    authors: "JY Son, HM Choi, ML Miranda, ML Bell",
    venue: "Environmental Research 204, 112315",
    type: "journal",
    tags: ["Heat", "Perinatal Health", "Greenspace"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:0EnyYjriUFMC"
  },
  {
    id: "pub2021a",
    year: 2021,
    title: "Temperature-mortality relationship in North Carolina, USA: Regional and urban-rural differences",
    authors: "HM Choi et al.",
    venue: "Science of The Total Environment 787, 147672",
    type: "journal",
    tags: ["Temperature", "Mortality", "Urban-Rural"],
    link: "https://www.sciencedirect.com/science/article/abs/pii/S0048969721027431"
  },
  {
    id: "pub2021b",
    year: 2021,
    title: "The roles of residential greenness in the association between air pollution and health: a systematic review",
    authors: "JY Son, HM Choi, KC Fong, S Heo, CC Lim, ML Bell",
    venue: "Environmental Research Letters 16 (9), 093001",
    type: "journal",
    tags: ["Greenspace", "Air Pollution", "Systematic Review"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:Se3iqnhoufwC"
  },
  {
    id: "pub2021c",
    year: 2021,
    title: "Urban environments and COVID-19 in three Eastern states of the United States",
    authors: "W Lee, H Kim, HM Choi, S Heo, KC Fong, J Yang, C Park, H Kim, ML Bell",
    venue: "Science of the Total Environment 779, 146334",
    type: "journal",
    tags: ["Urban Environment", "COVID-19"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:LkGwnXOMwfcC"
  },
  {
    id: "pub2021d",
    year: 2021,
    title: "Heat-mortality risk and the population concentration of metropolitan areas in Japan: a nationwide time-series study",
    authors: "W Lee, KL Ebi, Y Kim, M Hashizume, Y Honda, H Hideki, HM Choi, et al.",
    venue: "International Journal of Epidemiology 50 (2), 602–612",
    type: "journal",
    tags: ["Heat", "Mortality", "Urban-Rural"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:_FxGoFyzp5QC"
  },
  {
    id: "pub2020a",
    year: 2020,
    title: "Projections of excess mortality related to diurnal temperature range under climate change scenarios: a multi-country modelling study",
    authors: "W Lee, Y Kim, F Sera, A Gasparrini, R Park, HM Choi, K Prifti, ML Bell, et al.",
    venue: "The Lancet Planetary Health 4 (11), e512–e521",
    type: "journal",
    tags: ["Temperature", "Mortality", "Climate"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:ufrVoPGSRksC"
  },
  {
    id: "pub2020b",
    year: 2020,
    title: "COVID-19 in South Korea: epidemiological and spatiotemporal patterns of the spread and the role of aggressive diagnostic tests in the early phase",
    authors: "W Lee, SS Hwang, I Song, C Park, H Kim, IK Song, HM Choi, K Prifti, et al.",
    venue: "International Journal of Epidemiology 49 (4), 1106–1116",
    type: "journal",
    tags: ["COVID-19", "Epidemiology"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:YsMSGLbcyi4C"
  },
  {
    id: "pub2019a",
    year: 2019,
    title: "Synergic effect between high temperature and air pollution on mortality in Northeast Asia",
    authors: "W Lee, HM Choi, D Kim, Y Honda, YLL Guo, H Kim",
    venue: "Environmental Research 178, 108735",
    type: "journal",
    tags: ["Heat", "Air Pollution", "Mortality"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:W7OEmFMy1HYC"
  },
  {
    id: "pub2019b",
    year: 2019,
    title: "Interactive effect of diurnal temperature range and temperature on mortality, northeast Asia",
    authors: "W Lee, Y Chung, HM Choi, D Kim, Y Honda, YLL Guo, H Kim",
    venue: "Epidemiology 30, S99–S106",
    type: "journal",
    tags: ["Temperature", "Mortality"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:Y0pCki6q_DkC"
  },
  {
    id: "pub2018a",
    year: 2018,
    title: "Estimating causal associations of atopic dermatitis with depression using the propensity score method: an analysis of Korea Community Health Survey data, 2010-2013",
    authors: "HM Choi, D Kim, W Lee, H Kim",
    venue: "Epidemiology and Health 40, e2018059",
    type: "journal",
    tags: ["Mental Health", "Causal Inference"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:zYLM7Y9cAGgC"
  },
  {
    id: "pub2018b",
    year: 2018,
    title: "Temporal changes in mortality impacts of heat wave and cold spell in Korea and Japan",
    authors: "W Lee, HM Choi, JY Lee, DH Kim, Y Honda, H Kim",
    venue: "Environment International 116, 136–146",
    type: "journal",
    tags: ["Temperature", "Mortality"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:9yKSN-GCB0IC"
  },
  {
    id: "pub2018c",
    year: 2018,
    title: "Relations among obesity, family socioeconomic status, oral health behaviors, and dental caries in adolescents: the 2010–2012 Korea National Health and nutrition examination survey",
    authors: "JA Kim, HM Choi, Y Seo, DR Kang",
    venue: "BMC Oral Health 18 (1), 114",
    type: "journal",
    tags: ["Epidemiology"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:2osOgNQ5qMEC"
  },
  {
    id: "pub2018d",
    year: 2018,
    title: "Temporal changes in mortality attributed to heat extremes for 57 cities in Northeast Asia",
    authors: "W Lee, HM Choi, D Kim, Y Honda, YLL Guo, H Kim",
    venue: "Science of the Total Environment 616, 703–709",
    type: "journal",
    tags: ["Heat", "Mortality"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:u-x6o8ySG0sC"
  },
  {
    id: "pub2017a",
    year: 2017,
    title: "Sex differences in hypertension prevalence and control: analysis of the 2010-2014 Korea National Health and Nutrition Examination Survey",
    authors: "HM Choi, HC Kim, DR Kang",
    venue: "PLoS One 12 (5), e0178334",
    type: "journal",
    tags: ["Cardiovascular", "Epidemiology"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&pagesize=100&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:u5HHmVD_uO8C"
  }
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function Publications() {
  const [yearFilter, setYearFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");

  const years = [...new Set(publicationsData.map(pub => pub.year))].sort((a, b) => b - a);
  const allTags = [...new Set(publicationsData.flatMap(pub => pub.tags))].sort();

  const filteredPubs = publicationsData.filter(pub => {
    if (yearFilter !== "all" && pub.year.toString() !== yearFilter) return false;
    if (tagFilter !== "all" && !pub.tags.includes(tagFilter)) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-12"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">Publications</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Publications from the STEP Lab on climate change, environmental exposures, and human health.{" "}
            <a
              href="https://scholar.google.com/citations?user=xcD-PDIAAAAJ&hl=en&sortby=pubdate"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-medium"
            >
              View full list on Google Scholar
            </a>
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-4 mb-12 bg-gray-50 p-4 rounded-lg border border-gray-100"
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-500 mr-2 flex-shrink-0">Year:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setYearFilter("all")}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${yearFilter === "all" ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}
              >All</button>
              {years.map(year => (
                <button
                  key={year}
                  onClick={() => setYearFilter(year.toString())}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${yearFilter === year.toString() ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}
                  data-testid={`filter-type-${year}`}
                >{year}</button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-500 mr-2 flex-shrink-0">Topic:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setTagFilter("all")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${tagFilter === "all" ? "bg-accent text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}
              >All</button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setTagFilter(tag)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${tagFilter === tag ? "bg-accent text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}
                >{tag}</button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Publications List */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-5"
        >
          {filteredPubs.map((pub) => (
            <motion.div
              key={pub.id}
              variants={fadeInUp}
              className="group border border-gray-100 hover:border-accent/30 rounded-xl p-6 md:p-8 bg-white hover:shadow-lg transition-all relative overflow-hidden"
              data-testid={`publication-${pub.id}`}
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-accent transition-colors"></div>

              <div className="flex flex-col md:flex-row md:items-start gap-5">
                <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-full bg-gray-50 text-primary group-hover:bg-accent/10 group-hover:text-accent transition-colors border border-gray-100">
                  <FileText strokeWidth={1.5} size={24} />
                </div>

                <div className="flex-grow">
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-xs font-mono">
                    <span className="px-2 py-1 bg-primary text-white rounded">{pub.year}</span>
                    <span className="text-accent font-medium">{pub.venue}</span>
                  </div>

                  <h3 className="text-lg font-bold text-primary mb-1.5 leading-snug">
                    {pub.link ? (
                      <a href={pub.link} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                        {pub.title}
                      </a>
                    ) : pub.title}
                  </h3>

                  <p className="text-gray-500 text-sm mb-3">{pub.authors}</p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {pub.tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => setTagFilter(tag)}
                        className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-white transition-colors cursor-pointer font-medium"
                      >{tag}</button>
                    ))}
                  </div>

                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-gray-400 hover:text-accent transition-colors flex items-center mt-2"
                    >
                      <ExternalLink size={13} className="mr-1.5" /> View Paper
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {filteredPubs.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-gray-500">No publications found matching the selected filters.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
