import JSZip from "jszip";

export const handleLockAllTablesUtils = async (blob: Blob): Promise<Blob> => {
  const zip = await JSZip.loadAsync(blob);
  const file = zip.file("word/document.xml");

  if (!file) {
    throw new Error("word/document.xml not found");
  }

  let xml = await file.async("string");

  xml = xml.replace(/<w:tbl>[\s\S]*?<\/w:tbl>/g, (table) => {
    // Skip linksTable
    if (table.includes("Month/Year")) {
      return table;
    }

    if (table.includes("Clause")) {
      return table;
    }

    // Lock all other tables
    return table.replace(
      /<w:p(?=[ >])[\s\S]*?<\/w:p>/g,
      (paragraph) => `
        <w:sdt>
          <w:sdtPr>
            <w:lock w:val="sdtContentLocked"/>
          </w:sdtPr>
          <w:sdtContent>
            ${paragraph}
          </w:sdtContent>
        </w:sdt>
      `
    );
  });

  zip.file("word/document.xml", xml);

  return await zip.generateAsync({ type: "blob" });
};