import { reactive } from 'vue'
import { keycloak } from '@/config/keycloak.js'
import { serviceHandler } from '@/services/serviceHandler.js';
import type { HandlerResult } from '@/types/serviceType.js';
import type { ServiceCall } from  "@/types/requestType.js";
import type { UserProfile } from '@/types/responseType.js';

const authState = reactive({
  authenticated: keycloak.authenticated ?? false,
  username: keycloak.tokenParsed?.preferred_username ?? '',
  userId: null as number | null, // Can become number later on
  ready: Promise.withResolvers<number>() // for deferred
});

keycloak.onAuthSuccess = async () => {
    authState.authenticated = true
    authState.username = keycloak.tokenParsed?.preferred_username ?? ''

    try {
        const payload: ServiceCall = {
            action: 'post-new-user'
        }

        const response: HandlerResult<UserProfile> = await serviceHandler(payload) as HandlerResult<UserProfile>;
        if (response["valid"]){
            const { data } = response;
            authState.userId = data?.id;
            authState.ready.resolve(authState.userId);
        }
        else {
            console.log("Log in crash...")
            console.log(`Error Title: ${response?.data?.title ?? "Error"}`);
            console.log(`Error Code: ${response?.data?.status ?? "Status Unknown"}`);
            console.log(`Error Details: ${response?.data?.detail ?? "Details Unknown"}`)
            authState.ready.reject(new Error(`Provisioning failed - ${response?.data?.title ?? "Error"} (status ${response?.data?.status ?? "Status Unknown"}): ${response?.data?.detail ?? "Details Unknown"}`));
        }
    } catch (error) {
        console.error('Failed to provision user', error)
        authState.ready.reject(error);
    }
}

keycloak.onAuthLogout = () => {
    authState.authenticated = false
    authState.username = ''
    authState.userId = null
    authState.ready = Promise.withResolvers<number>()
}

keycloak.onTokenExpired = () => {
    keycloak.updateToken(30).catch(() => keycloak.login());
}

function signup() {
    // Goes to homepage
    keycloak.register({ redirectUri: window.location.origin + '/' })
}

function login() {
    keycloak.login()
}

function logout() {
    // Goes to homepage
    keycloak.logout({ redirectUri: window.location.origin + '/' })
}

export default function useAuth() {
  return { keycloak, authState, login, logout, signup }
}