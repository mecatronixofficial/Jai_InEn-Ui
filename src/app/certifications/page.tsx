import type { Metadata } from "next";
import { FaCertificate } from "react-icons/fa";

import PremiumPageBanner from "@/components/PremiumPageBanner";
import SectionTitle from "@/components/SectionTitle";
import CertificationsGallery from "@/components/CertificationsGallery";
import { siteConfig } from "@/data/site";
import styles from "./certifications.module.css";

export const metadata: Metadata = {
  title: "Certifications & Quality Standards",
  description: `Explore the registrations, quality controls and buyer documentation behind ${siteConfig.name}. Current documents are available for verification on request.`,
};

const qualityChecks = [
  {
    step: "01",
    title: "Yarn & material",
    copy: "Fibre composition, yarn count, strength and shade are reviewed before production begins.",
  },
  {
    step: "02",
    title: "Weave & construction",
    copy: "Fabric is inspected for weave consistency, measurements, GSM and avoidable surface defects.",
  },
  {
    step: "03",
    title: "Colour & finish",
    copy: "Shade, hand-feel, finishing and colour performance are checked against the agreed specification.",
  },
  {
    step: "04",
    title: "Packing & dispatch",
    copy: "Quantity, labelling and packing are verified before the order leaves our Karur facility.",
  },
];

const trustStats = [
  [siteConfig.established, "Established since"],
  ["Multi-stage", "Quality checkpoints"],
  ["100%", "Batches inspected"],
];

export default function CertificationsPage() {
  return (
    <div className={`lux-page ${styles.certifications}`}>
      <PremiumPageBanner eyebrow="Proof behind the product" title={<>Standards you can verify. <span>Quality you can feel.</span></>} description="Clear registrations, documented checks and transparent buyer support—because trust should come with evidence." current="Certifications" bgImage="/images/banners/certifications.jpg" />

      <section id="page-content" className="lux-section">
        <div className="lux-container grid items-center gap-4 md:gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SectionTitle
              eyebrow="Trust, documented"
              title={<>Confidence for <span>every buyer</span></>}
              description={`${siteConfig.name} is a registered textile manufacturer based in ${siteConfig.address.city}. We pair statutory documentation with practical controls at each stage of production.`}
              className="!mb-4"
            />
            <div className="grid gap-4 md:gap-6 sm:grid-cols-3">
              {trustStats.map(([value, label]) => (
                <div key={label} className="lux-card !p-4 md:!p-5">
                  <div className="lux-stat text-3xl">{value}</div>
                  <div className="lux-kicker mt-2 !text-[10px]">{label}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 max-w-2xl border-l-2 border-[#FBAA00] pl-4 text-sm md:text-base">
              We only publish credentials we can substantiate. Current copies and supporting records are shared directly with buyers during enquiry or commercial onboarding.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="lux-panel text-center">
              <div className="relative mx-auto grid h-36 w-36 place-items-center rounded-full border border-[#FBAA00]/45 p-2.5 md:h-40 md:w-40">
                <div className="grid h-full w-full place-items-center rounded-full border-2 border-dashed border-[#FBAA00] bg-white transition duration-700 [.lux-panel:hover_&]:rotate-[30deg]">
                  <div className="transition duration-700 [.lux-panel:hover_&]:-rotate-[30deg]">
                    <FaCertificate aria-hidden className="mx-auto h-8 w-8 text-[#FBAA00]" />
                    <div className="mt-2 font-[family-name:var(--lux-heading)] text-xl font-semibold text-[#374151]">Verified</div>
                    <div className="lux-kicker mt-1 !text-[9px]">Documentation</div>
                  </div>
                </div>
              </div>
              <p className="lux-kicker mt-4">{siteConfig.name}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm md:text-base">Official registration and order-specific documents are available through our team.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lux-section">
        <div className="lux-container">
          <SectionTitle
            eyebrow="Certificates"
            title={<>Our certifications &amp; <span>registrations</span></>}
            description="View the current documents published by our team."
            align="center"
            ornament
          />
          <CertificationsGallery />
        </div>
      </section>

      <section className="lux-section">
        <div className="lux-container">
          <div className="flex flex-col gap-4 md:gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Quality assurance"
              title={<>Checked from yarn <span>to dispatch</span></>}
              description="Our control process follows the product through production, finishing and packing—not just at the final table."
              className="!mb-0"
            />
            <p className="max-w-md border-l-2 border-[#FBAA00] pl-5 text-[15px]">
              Custom specifications can be agreed before bulk production, including dimensions, weight, composition, colour and packing.
            </p>
          </div>

          <ol className="relative mt-6 grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[62px] hidden border-t border-dashed border-[#FBAA00]/70 lg:block" />
            {qualityChecks.map(({ step, title, copy }) => (
              <li key={step} className="lux-card text-center">
                <span className="lux-icon relative z-10 mx-auto font-[family-name:var(--lux-heading)] text-[15px] font-bold">{step}</span>
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm !leading-relaxed">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
