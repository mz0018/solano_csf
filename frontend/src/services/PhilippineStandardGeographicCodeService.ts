import type { 
    PSGCodeRequest
} from '../types/PhilippineStandardGeographicCodeTypes';

export const getListOfRegionsService = async () => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/psgc/regions`);

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to fetch list of regions on service.')
        }

        const result = await res.json();
        
        return result.data ?? [];
    } catch (err) {
        console.error('Failed to fetch list of regions. ', err);
        throw err;
    }
};

export const getListOfProvincesService = async ({ regionCode }: Pick<PSGCodeRequest, 'regionCode'>) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/psgc/regions/${regionCode}/provinces`);

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to fetch list of provinces on service.')
        }
        
        const result = await res.json();
        return result.data ?? [];
    } catch (err) {
        console.error('Failed to fetch list of provinces. ', err);
        throw err;
    }
};

export const getListOfMunicipalitiesService = async ({ provinceCode }: Pick<PSGCodeRequest, 'provinceCode'>) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/psgc/provinces/${provinceCode}/municipalities`);

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to fetch list of municipalities on service.')
        }

        const result = await res.json();
        
        return result.data ?? [];
    } catch (err) {
        console.error('Failed to fetch list of municipalities. ', err);
        throw err;
    }
};

export const getListOfBarangaysService = async ({ provinceCode, municipalityCode }: Pick<PSGCodeRequest, 'provinceCode' | 'municipalityCode'>) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/psgc/provinces/${provinceCode}/municipalities/${municipalityCode}/barangays`);

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to fetch list of barangays on service.')
        }

        const result = await res.json();
        
        return result.data ?? [];
    } catch (err) {
        console.error('Failed to fetch list of barangays. ', err);
        throw err;
    }
};