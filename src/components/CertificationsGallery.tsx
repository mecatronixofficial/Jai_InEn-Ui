"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaArrowRight, FaCertificate, FaExpand, FaSyncAlt } from "react-icons/fa";

import { api, type CertificateApi } from "@/lib/api";
import styles from "./CertificationsGallery.module.css";

export default function CertificationsGallery() {
  const [certificates, setCertificates] = useState<CertificateApi[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    api
      .publicCertificates()
      .then((items) => {
        if (!cancelled) setCertificates(items);
      })
      .catch(() => {
        if (!cancelled) setCertificates([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="aspect-[3/4] rounded-[4px] shimmer" />
        ))}
      </div>
    );
  }

  if (certificates.length === 0) {
    return (
      <div className="lux-card lux-card--flat mx-auto max-w-xl text-center">
        <span className="lux-icon mx-auto"><FaCertificate /></span>
        <h3 className="mt-4 text-lg md:text-xl">Documents available on request</h3>
        <p className="mx-auto mt-2 max-w-lg text-[15px]">Contact our team for current registration and certification copies.</p>
        <Link href="/contact" className="lux-btn mt-4">Request documents <FaArrowRight aria-hidden /></Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {certificates.map((certificate) => (
        <CertificateFlipCard key={certificate.id} certificate={certificate} />
      ))}
    </div>
  );
}

function CertificateFlipCard({ certificate }: { certificate: CertificateApi }) {
  const [flipped, setFlipped] = useState(false);
  const year = certificate.issuedAt ? new Date(certificate.issuedAt).getFullYear() : null;

  // Touch screens have no hover, so a tap turns the card over instead.
  const toggleOnTouch = () => {
    if (window.matchMedia("(hover: none)").matches) setFlipped((value) => !value);
  };

  return (
    <div
      className={`${styles.card} ${flipped ? styles.flipped : ""}`}
      tabIndex={0}
      onClick={toggleOnTouch}
      aria-label={`${certificate.title} certificate`}
    >
      <div className={styles.inner}>
        <div className={`${styles.face} ${styles.front}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={certificate.image} alt={certificate.title} className={styles.frontImage} loading="lazy" />
          <div className={styles.frontLabel}>
            <h3 className="truncate !text-sm font-semibold md:!text-base">{certificate.title}</h3>
            <FaSyncAlt aria-hidden className="h-3.5 w-3.5 shrink-0 text-[#B57A00]" />
          </div>
        </div>

        <div className={`${styles.face} ${styles.back}`}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#FBAA00]/50 text-[#FBAA00]">
            <FaCertificate aria-hidden className="h-4 w-4" />
          </span>
          <div className={styles.backBody}>
            {(year || certificate.issuer) && (
              <p className="font-[family-name:var(--lux-heading)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFC533]">
                {[certificate.issuer, year && `Issued ${year}`].filter(Boolean).join(" · ")}
              </p>
            )}
            <h3 className="mt-2 !text-base font-semibold !text-white md:!text-lg">{certificate.title}</h3>
            <span className="mt-3 block h-px w-10 bg-[#FBAA00]" />
            {certificate.description && (
              <p className="mt-3 !text-sm !leading-relaxed !text-white/75">{certificate.description}</p>
            )}
          </div>
          <a
            href={certificate.image}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className={styles.backLink}
            aria-label={`View ${certificate.title} full size (opens in a new tab)`}
          >
            View full size <FaExpand aria-hidden className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
