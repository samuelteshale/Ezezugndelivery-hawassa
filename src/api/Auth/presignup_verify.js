import { AUTH_URI } from "../constants";

export const preSignUpVerify$ = (data) => {
    console.log('Pre Signup verify', data);
    return AUTH_URI.post('/customer/selfsignup/verifyotp', data, {
        headers: {
            'Content-Type': 'application/json',
            'verificationtoken': data.verificationToken
        }
    })
}