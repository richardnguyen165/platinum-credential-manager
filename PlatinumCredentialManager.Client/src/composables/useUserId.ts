import { computed } from "vue";
import useAuth from "./useAuth.js";

export function useUserId() {
    let authStateLoggedIn = useAuth().authState;
    return computed(() => authStateLoggedIn.userId)
}