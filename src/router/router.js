import { createRouter, createWebHistory } from "vue-router";
import RecipeList from "../components/RecipeList.vue";
import AboutPage from "../components/AboutPage.vue";
import CurrentDish from "../components/CurrentDish.vue";
import ContactPage from "../components/ContactPage.vue";

const routes = [
  { path: "/", name: "recipeList", component: RecipeList },
  { path: "/about", name: "about", component: AboutPage },
  { path: "/dish/:id", name: "dish", component: CurrentDish, props: true },
  { path: "/contact", name: "contact", component: ContactPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
