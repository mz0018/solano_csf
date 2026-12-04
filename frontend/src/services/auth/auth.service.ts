import type { 
    SignInRequest, 
    SignInResponse,
    SignUpRequest,
    VerifyAuthSessionResponse,
} from '../../types/AuthorizeTypes';

export const signInService = async (request: SignInRequest): Promise<SignInResponse> => {
    try {
        // const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/signin`, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     credentials: 'include',
        //     body: JSON.stringify(request)
        // })

        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/refactor/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(request)
        })

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to sign-in on service')
        }
        
        return res.json();
    } catch (err) {
        console.error('Sign-in service error:', err);
        throw err;
    }
}

export const signUpService = async (request: SignUpRequest) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(request),
        })

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to sign-up on service')
        }

        return res.json();
    } catch (err) {
        console.error('Sign-up service error:', err);
        throw err;
    }
}

export const signOutService = async () => {
    try {
        // const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/signout`, { 
        //     method: 'POST', 
        //     credentials: 'include' 
        // })

        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/refactor/signout`, { 
            method: 'POST', 
            credentials: 'include' 
        })

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to sign-out on service')
        }

        return res.json();
    } catch (err) {
        console.error('Sign-out service error:', err)
        throw err;
    }
}

export const verifyAuthSessionService = async (): Promise<VerifyAuthSessionResponse | null> => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/verify`, {
            credentials: 'include'
        })

        if (res.status === 401) {
            return null;
        }

        if (!res.ok) {
            throw new Error((await res.json()).message || 'Failed to verify session on service')
        }

        return res.json();
    } catch (err) {
        console.error('Verify authorized session service error:', err);
        throw err;
    }
}

