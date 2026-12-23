import type { FAQItem } from './FAQSection';
import { localize } from "../i18n";

// ─── Environmental Consultancy FAQs ──────────────────────────────────────────

export const environmentFAQs: FAQItem[] = localize([
  {
    question: 'What is an Environmental Impact Assessment (EIA)?',
    answer:
      'An Environmental Impact Assessment (EIA) is a systematic process to evaluate the potential environmental effects of a proposed project or development. In Nigeria, EIA is a legal requirement under the EIA Act (Cap E12, LFN 2004) and is regulated by the Federal Ministry of Environment. TPI has over 30 years of experience conducting EIAs for oil & gas, infrastructure, power, and mining projects.',
  },
  {
    question: 'Why do I need environmental compliance monitoring?',
    answer:
      'Environmental Compliance Monitoring (ECM) is required by Nigerian regulations and international standards to ensure that your operations do not exceed permissible environmental limits for air, water, and soil quality. Regular monitoring helps avoid regulatory sanctions, protects communities, and demonstrates your commitment to environmental stewardship. TPI provides routine and project-specific ECM services.',
  },
  {
    question: 'What environmental services does TPI offer in Nigeria?',
    answer:
      'TPI offers comprehensive environmental services including Environmental Impact Assessments (EIA), Environmental Evaluation Studies (EES), Compliance Monitoring, Site Assessments, Air Quality Monitoring, Clean-Up & Remediation, Hydrological Services, Geophysical & Geotechnical Services, GIS Mapping, and Climate Change & Sustainability advisory.',
  },
  {
    question: 'Is TPI ISO certified for environmental management?',
    answer:
      'Yes. TPI holds ISO 14001:2015 certification for Environmental Management Systems, ISO 9001:2015 for Quality Management, ISO 45001:2018 for Occupational Health & Safety, and ISO/IEC 17025:2017 accreditation for laboratory testing and calibration.',
  },
  {
    question: 'How long does an EIA take to complete in Nigeria?',
    answer:
      'The timeline for an EIA in Nigeria typically ranges from 3 to 12 months, depending on the complexity of the project, the sector involved, and the regulatory agency review process. TPI leverages its extensive regulatory relationships and technical expertise to accelerate permit turnaround times, achieving a 98% permit approval success rate.',
  },
]);

// ─── Waste Management FAQs ───────────────────────────────────────────────────

export const wasteManagementFAQs: FAQItem[] = localize([
  {
    question: 'What types of waste does TPI manage?',
    answer:
      'TPI manages both hazardous and non-hazardous waste streams including industrial process waste, medical waste, chemical waste, oily sludge, construction and demolition waste, electronic waste, and municipal solid waste. We provide end-to-end solutions from waste audit and characterisation to treatment, recovery, and final disposal.',
  },
  {
    question: 'What is Thermal Desorption and when is it used?',
    answer:
      'Thermal Desorption is an advanced waste treatment technology that uses heat to separate contaminants from waste materials such as contaminated soil and oily sludge. It is commonly used for treating PCB-contaminated materials, oil-based drill cuttings, and hydrocarbon-contaminated soils. TPI operates thermal desorption units across Nigeria for the oil & gas sector.',
  },
  {
    question: 'Does TPI provide incineration services?',
    answer:
      'Yes. TPI designs, operates, and manages incineration systems for the safe thermal destruction of medical waste, chemical waste, organic waste, and other hazardous materials. All our incineration systems operate with strict emission controls in compliance with Nigerian and international environmental standards.',
  },
  {
    question: 'Can TPI help with waste management policy development?',
    answer:
      'Absolutely. TPI\'s waste management team helps organisations develop compliant waste management plans, regulatory permits, and environmental policies aligned with NESREA guidelines, DPR regulations, and international best practices. We also conduct waste audits and compliance reviews.',
  },
  {
    question: 'What industries does TPI serve for waste management?',
    answer:
      'TPI provides waste management services to the oil & gas sector, manufacturing, mining, power generation, healthcare, government agencies, and maritime industries across Nigeria and West Africa.',
  },
]);

// ─── Environmental Monitoring FAQs ───────────────────────────────────────────

export const monitoringFAQs: FAQItem[] = localize([
  {
    question: 'What parameters does TPI monitor in environmental compliance?',
    answer:
      'TPI monitors a comprehensive range of environmental parameters including ambient and indoor air quality (PM2.5, PM10, NOx, SOx, CO, O3, VOCs), surface water and groundwater quality, effluent discharge, soil and sediment quality, noise levels, stack emissions, and bioaccumulated contaminants in organisms.',
  },
  {
    question: 'How often should environmental monitoring be conducted?',
    answer:
      'Monitoring frequency depends on regulatory requirements, permit conditions, and the nature of your operations. Typically, baseline studies are conducted before project commencement, followed by quarterly or bi-annual compliance monitoring. High-risk operations may require continuous IoT-based monitoring. TPI designs customised monitoring schedules for each client.',
  },
  {
    question: 'Does TPI use real-time environmental monitoring systems?',
    answer:
      'Yes. TPI deploys IoT-based Air Quality Monitoring Systems (AQMS) and continuous emission monitoring systems (CEMS) that provide real-time data on environmental parameters. These systems enable proactive compliance management and early detection of environmental exceedances.',
  },
  {
    question: 'What is the difference between ambient and indoor air quality monitoring?',
    answer:
      'Ambient air quality monitoring measures outdoor atmospheric pollutant concentrations, while indoor air quality (IAQ) monitoring assesses air quality within enclosed spaces such as offices, factories, and residential buildings. TPI provides both services using calibrated hand-held meters and automated monitoring stations.',
  },
  {
    question: 'Can TPI conduct environmental monitoring in remote locations?',
    answer:
      'Yes. TPI has extensive experience conducting environmental monitoring in remote and challenging environments across Nigeria, including offshore platforms, deep-water operations, riverine areas, and remote mining sites. We deploy mobile laboratories and field teams equipped for extended field campaigns.',
  },
]);

// ─── Laboratory FAQs ─────────────────────────────────────────────────────────

export const laboratoryFAQs: FAQItem[] = localize([
  {
    question: 'Is TPI\'s laboratory ISO accredited?',
    answer:
      'Yes. TPI\'s laboratory is accredited to ISO/IEC 17025:2017, the international standard for testing and calibration laboratories. This accreditation ensures that our analytical results are accurate, reliable, and internationally recognised. We also comply with ASTM, APHA, and USEPA methodologies.',
  },
  {
    question: 'What types of samples can TPI analyse?',
    answer:
      'TPI analyses water (potable and non-potable), soil, sediment, air, crude oil, refined petroleum products, effluent, sludge, plankton, benthic fauna, and other environmental matrices. We offer microbiological, physicochemical, nutrient, metal, organic compound, and eco-toxicity analyses.',
  },
  {
    question: 'Does TPI offer mobile laboratory services?',
    answer:
      'Yes. TPI deploys fully equipped mobile laboratory units to remote project sites, providing on-site analytical support for operations in challenging environments. Our mobile labs are equipped with AAS, GC, and other testing equipment, following approved national and international methodologies.',
  },
  {
    question: 'What is the turnaround time for laboratory results?',
    answer:
      'Standard turnaround time varies by test type, typically 5–10 working days. Fast-track processing is available for selected analyses. Our mobile laboratories can provide preliminary field results within hours for critical decision-making.',
  },
  {
    question: 'Does TPI perform crude oil fingerprinting?',
    answer:
      'Yes. TPI provides advanced geochemical fingerprinting services for crude oil, including biomarker analysis (hopanes, steranes), isotope ratio determination, saturated hydrocarbon distribution studies, and asphaltene assessment. This is essential for spill source identification and attribution in the oil & gas sector.',
  },
]);

// ─── Training FAQs ───────────────────────────────────────────────────────────

export const trainingFAQs: FAQItem[] = localize([
  {
    question: 'What training programs does TPI offer?',
    answer:
      'TPI offers ESG Training, HSE Training, Environmental Laboratory Training, and Customised Training programs. Our courses cover sustainability reporting (GRI), ESG risk management, ISO 26000, laboratory instrumentation, quality control protocols, and industry-specific technical compliance.',
  },
  {
    question: 'Are TPI\'s training programs accredited?',
    answer:
      'TPI\'s training programs are developed in alignment with international standards including GRI guidelines, ISO 26000, and industry best practices. Our trainers are experienced professionals with deep expertise across environmental, laboratory, and HSE disciplines.',
  },
  {
    question: 'Can TPI design custom training for my organisation?',
    answer:
      'Yes. TPI offers fully customised training solutions tailored to your organisation\'s specific needs. This includes gap analysis, needs assessment, bespoke curriculum design, hands-on field workshops, and competency certification. Contact us to discuss your requirements.',
  },
  {
    question: 'Where are TPI training programs conducted?',
    answer:
      'TPI conducts training at our facilities in Lagos and Port Harcourt, as well as on-site at client locations across Nigeria and West Africa. We also offer virtual training options for theoretical modules.',
  },
  {
    question: 'Who should attend TPI\'s ESG training?',
    answer:
      'Our ESG training is designed for sustainability officers, environmental managers, HSE professionals, compliance teams, executives, and technical staff who need to understand and implement Environmental, Social, and Governance frameworks within their organisations.',
  },
]);

// ─── Environmental Compliance FAQs ───────────────────────────────────────────

export const complianceFAQs: FAQItem[] = localize([
  {
    question: 'What environmental regulations apply to businesses in Nigeria?',
    answer:
      'Key environmental regulations in Nigeria include the EIA Act (Cap E12, LFN 2004), the National Environmental Standards and Regulations Enforcement Agency (NESREA) Act, sector-specific guidelines from the Nigerian Upstream Petroleum Regulatory Commission (NUPRC), and various state environmental protection laws. International standards such as IFC Performance Standards and Equator Principles may also apply to funded projects.',
  },
  {
    question: 'How can TPI help with environmental compliance?',
    answer:
      'TPI provides end-to-end environmental compliance support including regulatory permitting and approvals, compliance monitoring programs, environmental audits, management plans, stakeholder engagement, and regulatory liaison. Our 98% permit approval success rate and 100% compliance rate demonstrate our expertise.',
  },
  {
    question: 'What happens if my company is non-compliant with environmental regulations?',
    answer:
      'Non-compliance can result in significant penalties including fines, facility shutdown orders, licence revocation, legal action, and reputational damage. TPI helps companies proactively identify and address compliance gaps before they become issues, protecting your operations and social licence to operate.',
  },
  {
    question: 'Does TPI conduct environmental audits?',
    answer:
      'Yes. TPI conducts comprehensive environmental audits including compliance audits, management system audits, due diligence audits for M&A transactions, and third-party verification audits. Our audits identify gaps, quantify risks, and provide actionable recommendations for improvement.',
  },
  {
    question: 'Can TPI help with IFC and World Bank environmental standards?',
    answer:
      'Yes. TPI has extensive experience aligning projects with IFC Performance Standards, World Bank Environmental and Social Framework (ESF), and Equator Principles. We help clients prepare Environmental and Social Impact Assessments (ESIA), Environmental and Social Management Plans (ESMP), and Resettlement Action Plans (RAP) that meet international financing requirements.',
  },
]);

// ─── Underwater Inspection & Survey FAQs ─────────────────────────────────────

export const marineFAQs: FAQItem[] = localize([
  {
    question: 'What underwater inspection and survey services does TPI offer?',
    answer:
      'TPI carries out ROV-based offshore and subsea asset inspection, underwater NDT and corrosion assessment, pipeline and subsea cable inspection, vessel hull and marine structure inspection, bathymetric and seabed surveys, and underwater environmental and ecological surveys for EIA, EES and monitoring programmes.',
  },
  {
    question: 'Can marine growth be removed before an inspection or thickness reading?',
    answer:
      'Yes. We clear selected test points and connections with a cavitation water jet rated up to 500 bar, using a working pressure suited to the coating and test surface.',
  },
  {
    question: 'Does a visual ROV inspection confirm the integrity of a pipeline or structure?',
    answer:
      'No. Visual observation documents the external condition of the sections inspected. Ultrasonic thickness readings describe the tested points only. Buried-asset location, depth of cover, internal inspection and fitness-for-service assessment each need a separately specified method or engineering scope, which we can define with you.',
  },
  {
    question: 'What should we send TPI to scope an underwater survey?',
    answer:
      'The asset or survey area, its location and water depth, and what you need to find out. Drawings, nominal thicknesses or survey datum, earlier findings and your mobilisation window help us propose the right method and deliverables.',
  },
]);
