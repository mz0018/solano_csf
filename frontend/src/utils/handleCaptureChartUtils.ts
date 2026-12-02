import { toPng } from 'html-to-image';

export const handleCaptureChartUtils = async (refs: (HTMLDivElement | null)[]): Promise<string[]> => {

    const images: string[] = [];

    for (const ref of refs) {
        if (!ref) {
            continue;
        }

        const dataUrl = await toPng(ref, {
            quality: 1,
            backgroundColor: "white",
            pixelRatio: 2
        });
        images.push(dataUrl);
    }

    return images;
};