import { useQuery } from '@tanstack/react-query';
import { getListOfBarangaysService } from '../../services/PhilippineStandardGeographicCodeService';

import type { PSGCodeRequest } from '../../types/PhilippineStandardGeographicCodeTypes';

export const useQueryGetBarangayListHook = ({ provinceCode, municipalityCode }: Pick<PSGCodeRequest, 'provinceCode' | 'municipalityCode'>) => {

    return useQuery({
        queryKey:['barangays', provinceCode, municipalityCode],
        queryFn: () => getListOfBarangaysService({ provinceCode, municipalityCode }),
        enabled: Boolean(provinceCode) && Boolean(municipalityCode),
    });
}