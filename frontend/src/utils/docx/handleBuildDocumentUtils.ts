import { createOverview } from "./sections/createOverview";
import { createCoverPage } from "./sections/createCoverPage";
import { createPieCharts } from "./sections/createPieCharts";
import { createAgencyPlan } from "./sections/createAgencyPlan";
import { createMethodology } from "./sections/createMethodology";
import { createGenderTable } from "./sections/createGenderTable";
import { createResponseRate } from "./sections/createResponseRate";
import { createAgencyProfile } from "./sections/createAgencyProfile";
import { createAgeGroupTable } from "./sections/createAgeGroupTable";
import { createFreeResponses } from "./sections/createFreeResponses";
import { createTableOfContents } from "./sections/createTableOfContents";
import { createAffiliationTable } from "./sections/createAffiliationTable";
import { createCountServiceQuality } from "./sections/createCountServiceQuality";
import { createListOfServiceSurveyed } from "./sections/createListOfServiceSurveyed";
import { createEmploymentStatusTable } from "./sections/createEmploymentStatusTable";
import { createAverageScorePerService } from "./sections/createAverageScorePerService";
import { Document, Header, Footer, Paragraph, ImageRun, AlignmentType, TextRun, PageNumber, TabStopType } from "docx";

import type { DocxInputRequest } from "../../types/DocxTypes";

export const handleBuildDocumentUtils = async (request: DocxInputRequest) => {

  const { chartImages, feedback, selectedOfficeName, selectedDateFrom, selectedDateTo, serviceTransactions, services } = request;
  const [addressChart, affiliationChart, ageGroupChart, employmentChart, genderChart] = chartImages;

  const chart = (dataUrl?: string) =>
  dataUrl ? [new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200 },
          children: [new ImageRun({
          data: dataUrl.split(",")[1],
          type: "png",
          transformation: { width: 300, height: 250 },
          })],
      })]
      : [];
  
  const logoResponse = await fetch("/img/logo.png");

  if (!logoResponse.ok) {
    throw new Error(`Failed to load logo: ${logoResponse.status}`);
  }

  const logoBuffer = await logoResponse.arrayBuffer();
  const convertedLogo = new Uint8Array(logoBuffer);

  const fontResponse = await fetch("/fonts/Aptos.ttf");

  if (!fontResponse.ok) {
    throw new Error(`Failed to load Aptos font: ${fontResponse.status}`);
  }

  const aptosFontArrayBuffer = await fontResponse.arrayBuffer();
  const aptosFontBuffer = new Uint8Array(aptosFontArrayBuffer) as unknown as Buffer;

  return new Document({

    //GLOBAL FONT SETTINGS
    fonts: [{ name: "Aptos", data: aptosFontBuffer }],
    styles: { default: { document: { run: { font: "Aptos", size: 24 }}}},

    numbering: {
        config: [
            {
                reference: "roman-list",
                levels: [
                    { level: 0, format: "lowerRoman", text: "%1.", alignment: AlignmentType.LEFT }]
            },

            {
                reference: "light-bullet",
                levels: [
                    { level: 0, format: "bullet", text: "·", alignment: AlignmentType.LEFT, style: { run: { size: 48 } }}],
            },
        ],
    },

    sections: [
      {
        //HEADER SETTINGS
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new ImageRun({
                    type: "png",
                    data: convertedLogo,
                    transformation: {
                      width: 100,
                      height: 100,
                    },
                  }),
                ],
              }),
            ],
          }),
        },

        //FOOTER SETTINGS
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                tabStops: [
                  {
                    type: TabStopType.CENTER,
                    position: 4680,
                  },
                  {
                    type: TabStopType.RIGHT,
                    position: 9360,
                  },
                ],
                spacing: {
                  before: 0,
                  after: 0,
                },
                children: [
                  new TextRun({
                    text: "\tPage ",
                    font: "Aptos",
                    size: 18,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: "Aptos",
                    size: 18,
                  }),
                  new TextRun({
                    text: " of ",
                    font: "Aptos",
                    size: 18,
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    font: "Aptos",
                    size: 18,
                  }),
                  new TextRun({
                    text: `\tGenerated: ${new Date().toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      }
                    )}`,
                    font: "Aptos",
                    size: 18,
                  }),
                ],
              }),
            ],
          }),
        },
        //------------------------------------------------

        children: [
          ...await createCoverPage({ selectedOfficeName, selectedDateFrom, selectedDateTo }),

          new Paragraph({ pageBreakBefore: true, children: [] }), //means start the next section on a new page
          ...createTableOfContents({ selectedDateFrom, selectedDateTo }),

          new Paragraph({ pageBreakBefore: true, children: [] }),
          ...createAgencyProfile(),

          new Paragraph({ pageBreakBefore: true, children: [] }),
          ...createOverview({ feedback, selectedOfficeName, selectedDateFrom, selectedDateTo }),

          new Paragraph({ pageBreakBefore: true, children: [] }),
          ...createListOfServiceSurveyed({ feedback, serviceTransactions, selectedOfficeName, selectedDateFrom, selectedDateTo, services }),

          new Paragraph({ pageBreakBefore: true, children: [] }),
          ...createMethodology(),

          new Paragraph({ pageBreakBefore: true, children: [] }),
          ...createAffiliationTable({ feedback }),
          ...chart(affiliationChart),

          ...createGenderTable({ feedback }),
          ...chart(genderChart),
          ...createAgeGroupTable({ feedback }),
          ...chart(ageGroupChart),
          ...createEmploymentStatusTable({ feedback }),
          ...chart(employmentChart),

          ...createCountServiceQuality({ feedback }),
          ...createAverageScorePerService({ feedback, selectedOfficeName, services }),
          ...createFreeResponses({ feedback, selectedDateFrom, selectedDateTo }),
          ...createResponseRate({ feedback, selectedOfficeName, serviceTransactions }),

          ...createAgencyPlan(),
          ...createPieCharts([addressChart]), 

        ],
      },
    ],
  });
};