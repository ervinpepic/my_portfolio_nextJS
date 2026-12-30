"use client";

import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { cvData } from "../../cv/data/cvData";
import { coverLetterData } from "../data/coverLetterData";

const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 42,
    fontFamily: "Helvetica",
    fontSize: 10.5,
    color: "#0f172a",
    backgroundColor: "#ffffff",
    lineHeight: 1.55,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingBottom: 14,
    marginBottom: 22,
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
  salutation: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
    marginBottom: 14,
  },
  paragraph: {
    fontSize: 10.2,
    color: "#334155",
    marginBottom: 13,
    textAlign: "left",
  },
  signOffBlock: {
    marginTop: 18,
  },
  signOff: {
    fontSize: 10.2,
    color: "#334155",
  },
  signature: {
    fontSize: 11.5,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
    marginTop: 4,
  },
});

export default function CoverLetterPdfDocument() {
  return (
    <Document
      title="Ervin Pepic - Cover Letter"
      author="Ervin Pepic"
    >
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

        {/* Body */}
        <Text style={styles.salutation}>{coverLetterData.salutation}</Text>

        {coverLetterData.paragraphs.map((text, idx) => (
          <Text key={idx} style={styles.paragraph}>
            {text}
          </Text>
        ))}

        {/* Sign-off */}
        <View style={styles.signOffBlock}>
          <Text style={styles.signOff}>{coverLetterData.signOff}</Text>
          <Text style={styles.signature}>{coverLetterData.signature}</Text>
        </View>
      </Page>
    </Document>
  );
}
