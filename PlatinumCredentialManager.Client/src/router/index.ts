import { createRouter, createWebHistory, type RouteLocationNormalizedGeneric, type Router } from 'vue-router'
import { keycloak } from '@/config/keycloak.js'
import useAuth from '@/composables/useAuth.js';

import WelcomePage from '@/views/WelcomePage.vue';
import AppHomepage from '@/views/AppHomepage.vue';
import AppCategories from '@/views/AppCategories.vue';
import AppCategory from '@/components/category/AppCategory.vue';
import AppSearchup from '@/views/AppSearchup.vue';
import AppCredential from '@/components/credential/AppCredential.vue';
import NotFound from '@/views/NotFound.vue';
import { useToast } from 'vue-toastification';

const router: Router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: WelcomePage},
        { path: '/cred-homepage', component: AppHomepage, meta: { requiresAuth: true }},
        { path: '/cred-categories',  component: AppCategories, meta: { requiresAuth: true }},
        { path: '/cred-categories/:category_id',  component: AppCategory, meta: { requiresAuth: true }},
        { path: '/cred-categories/:cred_id/:category_id',  component: AppCredential, meta: { requiresAuth: true }, props: route => ({ query: route.query })},
        { path: '/cred-searchup', component: AppSearchup, meta: { requiresAuth: true }},
        { path: '/:pathMatch(.*)*', component: NotFound }
    ]
});

// router guard
router.beforeEach(async (to: RouteLocationNormalizedGeneric) => {
    const checkAuth = useAuth();

    if (!to.meta.requiresAuth) return true; // for pages that don't require authentication

    if (!keycloak.authenticated) {
        keycloak.login()
        return false;
    }

    try {
        // We are deferring to see if the user id is initialized
        await checkAuth.authState.ready.promise;
        if (keycloak.authenticated && checkAuth.authState.userId != null){
            return true;
        }
        return '/';
    } catch (error) {
        useToast().error('Couldn\'t load your account. Please try again in a moment');
        return '/'; // return to home, login server down
    }
});

export default router;