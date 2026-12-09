
import { useEffect, useRef } from 'react';
import { useMutateMonitorUserActivityHook } from './office_admin/useMutateMonitorUserActivityHook';

import type { UserActivityStatusRequest } from '../types/OfficeAdminType';

export const useMonitorUserActivityHook = () => {

    const { mutate: monitorUserActivity } = useMutateMonitorUserActivityHook();

    const currentStatus = useRef<UserActivityStatusRequest>('active');
    const DURATION = Number(import.meta.env.VITE_TIMER_MONITOR_ACTIVITY)

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;

        const events = ['click', 'mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];

        const handleCallVerifyUser = (status: UserActivityStatusRequest) => {
            if (currentStatus.current === status) return;

            console.log('Sending status:', status);

            currentStatus.current = status;
            monitorUserActivity(status);
        };

        const handleMonitorActivity = () => {
            clearTimeout(timer);

            handleCallVerifyUser('active');

            // Restarts monitoring whenever the user interacts
            timer = setTimeout(() => {
                handleCallVerifyUser('inactive');
            }, DURATION);
        };

        // Start initial inactivity timer
        timer = setTimeout(() => {
            handleCallVerifyUser('inactive');
        }, DURATION);

        // Start listening for user activities
        events.forEach(event => window.addEventListener(event, handleMonitorActivity));

        // Stop listening when the component is removed
        return () => {
            events.forEach(event => window.removeEventListener(event, handleMonitorActivity));
            clearTimeout(timer);
        };

    }, [monitorUserActivity]);

};
