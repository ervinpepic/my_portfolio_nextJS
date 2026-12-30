"use client";

import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { systemDevCardData } from "../../home/data/SysDevData";
import { webDevCardData } from "../../home/data/WebDevData";
import { cvData } from "../data/cvData";

/** Styles for the PDF document */
const styles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 38,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#0f172a",
    backgroundColor: "#ffffff",
    lineHeight: 1.45,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingBottom: 14,
    marginBottom: 14,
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
  section: {
    marginBottom: 14,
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
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 9.5,
    color: "#334155",
    lineHeight: 1.5,
  },
  jobBlock: {
    marginBottom: 11,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  jobRole: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
  },
  jobPeriod: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#475569",
  },
  jobMeta: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    fontSize: 9,
    color: "#475569",
    marginTop: 1.5,
    marginBottom: 4,
  },
  bulletRow: {
    flexDirection: "row",
    paddingLeft: 6,
    marginBottom: 2.5,
  },
  bulletDot: {
    width: 10,
    fontSize: 9.5,
    color: "#059669",
  },
  bulletText: {
    flex: 1,
    fontSize: 9.3,
    color: "#334155",
  },
  stackLine: {
    fontSize: 8.5,
    color: "#64748b",
    paddingLeft: 16,
    marginTop: 1.5,
  },
  twoCol: {
    flexDirection: "row",
    gap: 22,
    marginTop: 4,
  },
  colLeft: {
    flex: 1.25,
  },
  colRight: {
    flex: 1,
  },
  skillRow: {
    marginBottom: 4.5,
    fontSize: 9.2,
    color: "#334155",
  },
  skillLabel: {
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
  },
  eduBlock: {
    marginBottom: 7,
  },
  eduDegree: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
  },
  eduInst: {
    fontSize: 9,
    color: "#475569",
  },
});

/** Component for rendering the CV as a PDF document */
export default function CVPdfDocument() {
  const allSkillGroups = [
    ...webDevCardData.programmingLang,
    ...webDevCardData.otherSkills,
    ...systemDevCardData.programmingLang,
    ...systemDevCardData.otherSkills,
  ];

  return (
    <Document title="Ervin Pepic - Software Engineer CV" author="Ervin Pepic">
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

        {/* Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <Text style={styles.aboutText}>{cvData.about}</Text>
        </View>

        {/* Work Experience */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Work Experience</Text>
          {cvData.experience.map((job, index) => (
            <View key={index} style={styles.jobBlock} wrap={false}>
              <View style={styles.jobHeader}>
                <Text style={styles.jobRole}>{job.role}</Text>
                <Text style={styles.jobPeriod}>{job.period}</Text>
              </View>

              <View style={styles.jobMeta}>
                {job.projectUrl ? (
                  <Link
                    src={job.projectUrl}
                    style={[
                      styles.link,
                      { fontFamily: "Helvetica-Bold", color: "#0f172a" },
                    ]}
                  >
                    {job.company}
                  </Link>
                ) : (
                  <Text
                    style={{ fontFamily: "Helvetica-Bold", color: "#0f172a" }}
                  >
                    {job.company}
                  </Text>
                )}

                {job.projectLabel && job.projectUrl && (
                  <>
                    <Text style={{ marginLeft: 3 }}>(</Text>
                    <Link
                      src={job.projectUrl}
                      style={[styles.link, { color: "#059669" }]}
                    >
                      {job.projectLabel}
                    </Link>
                    <Text>)</Text>
                  </>
                )}

               <Text style={{ marginLeft: 3 }}>· {job.location}</Text>
              </View>

              {job.highlights.map((bullet, i) => (
                <View key={i} style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>{bullet}</Text>
                </View>
              ))}

              <Text style={styles.stackLine}>
                Tech: {job.stack.join(" · ")}
              </Text>
            </View>
          ))}
        </View>

        {/* Bottom Two-Column Grid: Technical Skills | Education, Core Strengths & Languages */}
        <View style={styles.twoCol} wrap={false}>
          <View style={styles.colLeft}>
            <Text style={styles.sectionTitle}>Technical Skills</Text>
            {allSkillGroups.map((group) => (
              <Text key={group.name} style={styles.skillRow}>
                <Text style={styles.skillLabel}>{group.name}: </Text>
                {group.items.join(", ")}
              </Text>
            ))}
          </View>

          <View style={styles.colRight}>
            <Text style={styles.sectionTitle}>Education</Text>
            {cvData.education.map((edu, idx) => (
              <View key={idx} style={styles.eduBlock}>
                <Text style={styles.eduDegree}>{edu.degree}</Text>
                <Text style={styles.eduInst}>
                  {edu.institution} ({edu.period})
                </Text>
              </View>
            ))}

            <Text style={[styles.sectionTitle, { marginTop: 10 }]}>
              Core Strengths
            </Text>
            {cvData.coreCompetencies.map((skill) => (
              <Text key={skill} style={styles.skillRow}>
                <Text
                  style={{ color: "#059669", fontFamily: "Helvetica-Bold" }}
                >
                  •{" "}
                </Text>
                {skill}
              </Text>
            ))}

            <Text style={[styles.sectionTitle, { marginTop: 10 }]}>
              Languages
            </Text>
            {cvData.languages.map((lang) => (
              <Text key={lang.name} style={styles.skillRow}>
                <Text style={styles.skillLabel}>{lang.name}: </Text>
                {lang.level}
              </Text>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
}
