import { useQuery } from '@tanstack/react-query'
import { getListOfRegionsService } from '../../services/PhilippineStandardGeographicCodeService';

export const useQueryGetRegionListHook = () => {

    return useQuery({
        queryKey:['regions'],
        queryFn: getListOfRegionsService,
    });
}