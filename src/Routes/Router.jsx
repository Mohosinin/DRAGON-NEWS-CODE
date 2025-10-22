import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Page/Home";
import CategoryNews from "../Page/CategoryNews";
import Login from "../Page/Login";
import Regester from "../Page/Regester";
import AuthLayout from "../Layouts/AuthLayout";
import NewsDetails from "../Page/NewsDetails";
import PrivetRoute from "../Provider/PrivetRoute";
import Loading from "../Page/Loading";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        children:[
            {
                path:"",
                element:<Home></Home>
            },
            {
                path:"/category/:id",
                element:<CategoryNews></CategoryNews>,
                loader: () => fetch("/news.json"),
                hydrateFallbackElement : <Loading></Loading>
            },
        ]
    },
    {
        path: "/auth",
        element: <AuthLayout></AuthLayout>,
        children:[
            {
                path:"/auth/login",
                element:<Login></Login>
            },
            {
                path:"/auth/register",
                element:<Regester></Regester>
            },
        ]
    },
    {
        path: "/news-details/:id",
        element: <PrivetRoute>
            <NewsDetails></NewsDetails>
        </PrivetRoute> ,
        loader:()=> fetch("/news.json"),
        hydrateFallbackElement:<Loading></Loading>
    },
    {
        path: "*",
        element: <h1>Error404</h1>
    }
])

export default router;