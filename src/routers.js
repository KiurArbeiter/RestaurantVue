import Home from './components/home.vue';
import LogIn from './components/LogIn.vue';
import SignUp from './components/SignUp.vue';
import {createRouter,createWebHistory} from 'vue-router';

const routes=[
{
    name:'home',
    component:Home,
    path:'/'
},
{
    name:'SignUp',
    component:SignUp,
    path:'/signup'
},
{
    name:'LogIn',
    component:LogIn,
    path:'/login'
}
];

const router=createRouter({
    history:createWebHistory(),
    routes
});

export default router;