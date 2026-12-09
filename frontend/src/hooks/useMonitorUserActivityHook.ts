
import { useEffect } from 'react';
import { useMutateMonitorUserActivityHook } from './office_admin/useMutateMonitorUserActivityHook';

export const useMonitorUserActivityHook = () => {

    const { mutate: monitorUserActivity } = useMutateMonitorUserActivityHook();

    const DURATION = Number(import.meta.env.VITE_TIMER_MONITOR_ACTIVITY);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;

        const events = [
            'click',
            'mousemove',
            'mousedown',
            'keydown',
            'scroll',
            'touchstart'
        ];

        const handleMonitorActivity = () => {
            clearTimeout(timer);

            timer = setTimeout(() => {
                // console.log('User inactive. Sending signout request.');

                monitorUserActivity('inactive');
            }, DURATION);
        };

        // Start initial inactivity timer
        handleMonitorActivity();

        events.forEach(event =>
            window.addEventListener(event, handleMonitorActivity)
        );

        return () => {
            events.forEach(event =>
                window.removeEventListener(event, handleMonitorActivity)
            );

            clearTimeout(timer);
        };

    }, [monitorUserActivity]);

};
