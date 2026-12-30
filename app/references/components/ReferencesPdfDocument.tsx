"use client";

import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { referencesData } from "../../cover-letter/data/coverLetterData";
import { cvData } from "../../cv/data/cvData";

/** ReferencesPdfDocument component representing a PDF document containing professional references.
 *
 * @returns {JSX.Element} The rendered ReferencesPdfDocument component.
 */
const styles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 38,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#0f172a",
    backgroundColor: "#ffffff",
    lineHeight: 1.4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingBottom: 14,
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
    letterSpacing: -0.3,
    lineHeight: 1.25,
  },
  roleTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#059669",
    marginTop: 6,
  },
  contactCol: {
    alignItems: "flex-end",
    fontSize: 9,
    color: "#475569",
    gap: 2.5,
  },
  link: {
    color: "#0f172a",
    textDecoration: "none",
  },
  sectionTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    color: "#0f172a",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingBottom: 3,
    marginBottom: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  card: {
    width: "48.2%",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 6,
    padding: 11,
    backgroundColor: "#f8fafc",
  },
  refName: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
  },
  refRole: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#059669",
    marginTop: 2,
    marginBottom: 6,
  },
  refDetail: {
    fontSize: 8.8,
    color: "#334155",
    marginBottom: 2,
  },
});

/** ReferencesPdfDocument component representing a PDF document containing professional references.
 *
 * @returns {JSX.Element} The rendered ReferencesPdfDocument component.
 */
export default function ReferencesPdfDocument() {
  return (
    <Document title="Ervin Pepic - Professional References" author="Ervin Pepic">
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.name}>Ervin Pepic</Text>
            <Text style={styles.roleTitle}>
              Software Engineer — Web, Mobile & Systems
            </Text>
          </View>
          <View style={styles.contactCol}>
            <Text>{cvData.location}</Text>
            <Link src={`mailto:${cvData.email}`} style={styles.link}>
              {cvData.email}
            </Link>
            <Link
              src={`tel:${cvData.phone.replace(/\s+/g, "")}`}
              style={styles.link}
            >
              {cvData.phone}
            </Link>
            <View style={{ flexDirection: "row", gap: 4 }}>
              <Link src={`https://${cvData.website}`} style={styles.link}>
                {cvData.website}
              </Link>
              <Text>|</Text>
              <Link src={`https://${cvData.github}`} style={styles.link}>
                {cvData.github}
              </Link>
              <Text>|</Text>
              <Link src={`https://${cvData.linkedin}`} style={styles.link}>
                LinkedIn
              </Link>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Professional References</Text>

        {/* 2-Column Reference Cards */}
        <View style={styles.grid}>
          {referencesData.map((ref, idx) => (
            <View key={idx} style={styles.card} wrap={false}>
              <Text style={styles.refName}>{ref.name}</Text>
              <Text style={styles.refRole}>
                {ref.title} · {ref.organization}
              </Text>
              {ref.phone && (
                <Link
                  src={`tel:${ref.phone.replace(/\s+/g, "")}`}
                  style={[styles.link, styles.refDetail]}
                >
                  Phone: {ref.phone}
                </Link>
              )}
              <Link
                src={`mailto:${ref.email}`}
                style={[styles.link, styles.refDetail]}
              >
                Email: {ref.email}
              </Link>
              <Text style={[styles.refDetail, { color: "#64748b", marginBottom: 0 }]}>
                {ref.location}
              </Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
