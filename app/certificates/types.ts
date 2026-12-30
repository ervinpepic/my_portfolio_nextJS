/**
 * Represents a certificate with relevant details.
 * @param {string} schoolName - The name of the school or institution that issued the certificate.
 * @param {string} title - The title of the certificate.
 * @param {string} subtitle - A subtitle providing additional context about the certificate.
 * @param {string} description - A brief description of the certificate and its significance.
 * @param {string} url - A URL linking to the certificate or related information.
 */
export interface Certificate {
  schoolName: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
}
