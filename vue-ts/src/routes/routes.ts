import { createRouter, createWebHistory } from "vue-router";

import RootLayout from "../layout/RootLayout.vue";
import Landing from "../modules/landing/Landing.vue";
import SignIn from "../modules/signin/SignIn.vue";
import SignUp from "../modules/signup/SignUp.vue";
import NotFound from "../layout/NotFound.vue";
import Home from "../modules/home/Home.vue";

const routes = [
  {
    path: "/",
    component: RootLayout,
    children: [
      {
        path: "",
        component: Landing,
      },
      {
        path: "signin",
        component: SignIn,
      },
      {
        path: "signup",
        component: SignUp,
      },
      {
        path: "home",
        component: Home,
      }
    ],
  },

  {
    path: "/:pathMatch(.*)*",
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;