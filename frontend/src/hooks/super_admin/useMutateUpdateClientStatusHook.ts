import { useMutation } from '@tanstack/react-query';
import { CSFCustomToaster } from '../../components/CSFCustomToaster';
import { updateSuperAdminClientStatusService } from '../../services/SuperAdminService';

export const useMutateUpdateClientStatusHook = () => {

    return useMutation({
        mutationFn: async (clientId: string) => updateSuperAdminClientStatusService(clientId),

        onSuccess: (data) => {
            CSFCustomToaster.success(data.message);
        },

        onError: (error: Error) => {
            CSFCustomToaster.error(error.message);
        }
    });
}