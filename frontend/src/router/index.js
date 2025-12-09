import { createRouter, createWebHistory } from 'vue-router';
import MainLayout from '../layouts/MainLayout.vue';
import DashboardView from '../views/DashboardView.vue';
import MonitorView from '../views/MonitorView.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            component: MainLayout,
            children: [
                {
                    path: '',
                    name: 'dashboard',
                    component: DashboardView,
                },
                {
                    path: 'monitor/:id',
                    name: 'monitor',
                    component: MonitorView,
                    props: true,
                },
                // Future routes will go here
            ],
        },
    ],
});

export default router;
