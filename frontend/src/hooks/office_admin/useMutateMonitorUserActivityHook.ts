import { useMutation } from '@tanstack/react-query';
import { CSFCustomToaster } from '../../components/CSFCustomToaster';
import { monitorUserActivityStatusService } from '../../services/OfficeAdminService';

import type { UserActivityStatusRequest } from '../../types/OfficeAdminType';

export const useMutateMonitorUserActivityHook = () => {
    return useMutation({
        mutationFn: (status: UserActivityStatusRequest) => monitorUserActivityStatusService(status),

        // onSuccess: () => {
        //     CSFCustomToaster.success('Status sent on backend 201!');
        // },

        onError: (error: Error) => {
            CSFCustomToaster.error(error.message);
        }
    });
}