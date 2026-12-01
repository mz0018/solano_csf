import { useMutation } from '@tanstack/react-query';
import { CSFCustomToaster } from '../../utils/Toaster';
import { submitClientFeedbackService } from '../../services/ClientService';

import type { FeedbackFormRequest } from '../../types/ClientFeedbackTypes';

export const useMutateSubmitClientFeedbackHook = () => {

    return useMutation({
        mutationFn: (feedbackFormRequest: FeedbackFormRequest) => submitClientFeedbackService(feedbackFormRequest),

        onSuccess: (data) => {
            CSFCustomToaster.success(data.message);
        },

        onError: (error: Error) => {
            CSFCustomToaster.error(error.message);
        }
    });
}