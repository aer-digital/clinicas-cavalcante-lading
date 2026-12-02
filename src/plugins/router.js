import { createRouter, createWebHistory } from "vue-router";

const routes = [
    { path: "/", name: 'Home', component: () => import("../views/index/Home.vue") },
    { path: "/via-clinica-saude", name: 'Via Clínica Saúde', component: () => import("../views/via-saude/ViaSaude.vue") },
    { path: "/via-saude", redirect: "/via-clinica-saude" },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
