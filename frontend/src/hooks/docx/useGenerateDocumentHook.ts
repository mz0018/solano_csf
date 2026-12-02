import { Packer } from 'docx';
import { buildDocument } from '../../utils/docx/buildDocument';
import { lockAllTables } from '../../utils/docx/lockAllTables';
import { saveDocument } from '../../utils/docx/downloadDocument';

import type { DocxInputRequest } from '../../types/DocxTypes';

export const useGenerateDocumentHook = () => {

    const downloadDocument = async (request: DocxInputRequest, filename = "report.docx") => {

        {/** Build the document */}
        const document = await buildDocument(request);

        {/** Convert document to Blob */}
        const blob = await Packer.toBlob(document);

        {/** Lock tables in document */}
        const lockedBlob = await lockAllTables(blob);

        {/** Save the document */}
        saveDocument(lockedBlob, filename);
    };

    return { downloadDocument };
}