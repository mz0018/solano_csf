export const verifyReturnDataFromITRS = async () => {

    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/itrs`,
            { credentials: "include" }
        )

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to retrieve ITRS feedback response on service.')
        }
        
        return res.json();
    } catch (err) {
        console.error('Failed to retrieve office feedback on service. ', err);
        throw err;
    }

}