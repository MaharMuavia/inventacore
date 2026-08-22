import certificatesData from '@/content/certificates.json';

/**
 * A single project an intern built during the program.
 */
export type CertificateProject = {
  title: string;
  /** Project category / track ("Education", "Customer Operations", ...). */
  category: string;
  /** Plain-English description of what the project does. */
  summary: string;
  /** Key features in simple words. */
  features: string[];
  /** Main technologies / tools used. */
  tech: string[];
  /** Short honest status label ("Fully functional", "Prototype", ...). */
  status: string;
  /** Live project link, or "" when there is none. */
  liveUrl: string;
};

/**
 * A single issued internship certificate.
 *
 * The canonical data lives in `src/content/certificates.json` so that the
 * Next.js app and the static-certificate generator
 * (`scripts/build_certificates.py`) share one source of truth.
 */
export type Certificate = {
  /** Unique, unguessable secret serial; also the verification URL segment. */
  serial: string;
  /** Recipient full name. */
  name: string;
  university: string;
  /** Skill/domain track shown on the certificate. */
  certTrack: string;
  /** Internship duration, e.g. "11 Jul – 10 Aug 2026". */
  duration: string;
  /** Issue date, e.g. "10 Aug 2026". */
  issued: string;
  /** The project(s) the intern built (one or more). */
  projects: CertificateProject[];
};

export const allCertificates: Certificate[] = certificatesData as Certificate[];

/** Normalise a serial for tolerant matching (case / spacing). */
function normalizeSerial(serial: string): string {
  return serial.trim().toUpperCase().replace(/\s+/g, '');
}

/** Look up a certificate by its serial. Matching is case-insensitive. */
export function getCertificate(serial: string): Certificate | undefined {
  const target = normalizeSerial(serial);
  return allCertificates.find(c => normalizeSerial(c.serial) === target);
}

/** All serials, for `generateStaticParams`. */
export function allSerials(): string[] {
  return allCertificates.map(c => c.serial);
}
