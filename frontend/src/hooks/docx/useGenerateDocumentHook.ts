import { Packer } from 'docx';
import { handleBuildDocumentUtils } from '../../utils/docx/handleBuildDocumentUtils';
import { handleLockAllTablesUtils } from '../../utils/docx/handleLockAllTablesUtils';
import { handleDownloadDocumentUtils } from '../../utils/docx/handleDownloadDocumentUtils';

import type { DocxInputRequest } from '../../types/DocxTypes';

export const useGenerateDocumentHook = () => {

    const downloadDocument = async (request: DocxInputRequest, filename = "report.docx") => {

        {/** Build the document */}
        const document = await handleBuildDocumentUtils(request);

        {/** Convert document to Blob */}
        const blob = await Packer.toBlob(document);

        {/** Lock tables in document */}
        const lockedBlob = await handleLockAllTablesUtils(blob);

        {/** Save the document */}
        handleDownloadDocumentUtils(lockedBlob, filename);
    };

    return { downloadDocument };
}