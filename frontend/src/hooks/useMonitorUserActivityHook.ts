
import { useEffect } from 'react';
import { useAuthorize } from './useAuthorize';

export const useMonitorUserActivityHook = () => {

    const { verifyAuth } = useAuthorize()

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>

        const handleCallVerifyUser = () => {
            console.log('Running verify auth now...')
            verifyAuth()
        }

        // Detects and logs the user's activity
        const handleMonitorActivity = (e: Event) => {
            console.log('User Activity:', e.type);

            clearTimeout(timer)

            timer = setTimeout(() => {
                handleCallVerifyUser();
            }, 5000)
        };

        // List of activities to monitor
        const events = ['click', 'mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];

        // Start listening for user activities
        events.forEach((event) => {
            window.addEventListener(event, handleMonitorActivity);
        });

        // Start initial inactivity timer
        timer = setTimeout(handleCallVerifyUser, 5000)

        // Stop listening when the component is removed
        return () => {
            events.forEach((event) => {
                window.removeEventListener(event, handleMonitorActivity);
            });

            clearTimeout(timer)
        };

    }, []);

};
