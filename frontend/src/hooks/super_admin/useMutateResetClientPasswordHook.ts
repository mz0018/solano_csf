import { useMutation } from '@tanstack/react-query';
import { CSFCustomToaster } from '../../components/CSFCustomToaster';
import { resetSuperAdminClientPasswordService } from '../../services/SuperAdminService';

export const useMutateResetClientPasswordHook = () => {

    return useMutation({
        mutationFn: async (clientId: string) => resetSuperAdminClientPasswordService(clientId),

        onSuccess: (data) => {
            CSFCustomToaster.success(data.message);
        },

        onError: (error: Error) => {
            CSFCustomToaster.error(error.message);
        }
    });
}