import { useNavigate } from 'react-router-dom';
import { useAuthorize } from '../useAuthorize';
import { useMutation } from '@tanstack/react-query';
import { signInService } from '../../services/auth/auth.service';
import { CSFCustomToaster } from '../../components/CSFCustomToaster';
import { handleGetRoleBasedNavigationPathUtils } from '../../utils/handleGetRoleBasedNavigationPathUtils';

import type { SignInRequest } from '../../types/AuthorizeTypes';

export const useMutateSignInHook = () => {

    const { verifyAuth } = useAuthorize();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (request: SignInRequest) => signInService(request),

        onSuccess: async (data) => {
            await verifyAuth();

            console.log(data);

            const path = handleGetRoleBasedNavigationPathUtils(data.role);
            navigate(path);

            CSFCustomToaster.success(data.message);
        },

        onError: (error: Error) => {
            CSFCustomToaster.error(error.message);
        }
    });
}