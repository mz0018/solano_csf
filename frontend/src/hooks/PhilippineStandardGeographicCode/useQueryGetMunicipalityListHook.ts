import { useQuery } from '@tanstack/react-query';
import { getListOfMunicipalitiesService } from '../../services/PhilippineStandardGeographicCodeService';

import type { PSGCodeRequest } from '../../types/PhilippineStandardGeographicCodeTypes';

export const useQueryGetMunicipalityListHook = ({ provinceCode }: Pick<PSGCodeRequest, 'provinceCode'>) => {

    return useQuery({
        queryKey:['municipalities', provinceCode],
        queryFn: () => getListOfMunicipalitiesService({ provinceCode }),
        enabled: Boolean(provinceCode),
    });
}