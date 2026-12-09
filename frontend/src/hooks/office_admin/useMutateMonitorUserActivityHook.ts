import { useMutation } from '@tanstack/react-query';
import { CSFCustomToaster } from '../../components/CSFCustomToaster';
import { CustomSignOutToaster } from '../../components/CustomSignOutToaster';
import { monitorUserActivityStatusService } from '../../services/OfficeAdminService';

import type { UserActivityStatusRequest } from '../../types/OfficeAdminType';

export const useMutateMonitorUserActivityHook = () => {

    return useMutation({
        mutationFn: (status: UserActivityStatusRequest) => monitorUserActivityStatusService(status),

        onSuccess: (data) => {
            CustomSignOutToaster.message(data.message);

            setTimeout(() => {
                window.location.replace('/signin');
            }, 5000)

        },

        onError: (error: Error) => {
            CSFCustomToaster.error(error.message);
        }
    });
}