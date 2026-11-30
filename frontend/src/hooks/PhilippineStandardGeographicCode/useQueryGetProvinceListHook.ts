import { useQuery } from '@tanstack/react-query';
import { getListOfProvincesService } from '../../services/PhilippineStandardGeographicCodeService';

import type { PSGCodeRequest } from '../../types/PhilippineStandardGeographicCodeTypes';

export const useQueryGetProvinceListHook = ({ regionCode }: Pick<PSGCodeRequest, 'regionCode'>) => {

    return useQuery({
        queryKey:['provinces', regionCode],
        queryFn: () => getListOfProvincesService({ regionCode }),
        enabled: Boolean(regionCode),
    });
}