import { useMutation } from '@tanstack/react-query';
import { CSFCustomToaster } from '../../components/CSFCustomToaster';
import { registerNewOfficeServiceService } from '../../services/HeadOfficeAdminService';

import type { NewServiceRequest } from '../../types/HeadOfficeAdminType';

export const useMutateSaveNewServiceHook = () => {

    return useMutation({
        mutationFn: (request: NewServiceRequest) => registerNewOfficeServiceService(request),

        onSuccess: (data) => {

            if (!data) {
                return;
            }

            CSFCustomToaster.success(data.message)
        },

        onError: (error: Error) => {
            CSFCustomToaster.error(error.message)
        }
    });
}