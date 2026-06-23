import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../Layout/RootLayout";
import Home from "../pages/Home/Home";
import Login from "../pages/Auth/Login";
import Registration from "../pages/Auth/Register";
import Errorpage from "../Components/Errorpage";
import PrivateRoute from "./PrivateRoute";
import AddJob from './../pages/AddJob';
import BidRequest from './../pages/BidRequest';
import JobDetails from './../pages/JobDetails';
import MyBids from './../pages/MyBids';
import MyPostedJobs from "../pages/MyPostedJobs";
import AllJobs from "../pages/AllJobs";
import UpdateJob from "../pages/UpdateJob";


export const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayout,
        errorElement: <Errorpage></Errorpage>,
        children: [
            {
                index: true, 
                Component: Home
            },
            {
                path:'/login',
                Component: Login
            },
            {
                path:'/registration',
                Component: Registration
            },
            {
                path:'/all-jobs',
                element: <AllJobs></AllJobs>
            },
            {
                path:'/my-posted-jobs',
                element: <PrivateRoute><MyPostedJobs></MyPostedJobs></PrivateRoute>
            },
            {
                path:'/add-job',
                element: <PrivateRoute><AddJob></AddJob></PrivateRoute>
            },
            {
                path:'/bid-request',
                element: <PrivateRoute><BidRequest></BidRequest></PrivateRoute>
            },
            {
                path:'/job-details/:id',
                element: <PrivateRoute><JobDetails></JobDetails></PrivateRoute>,
                loader: ({params})=> fetch(`http://localhost:3000/jobs/${params.id}`)
                
            },
            {
                path:'/update-job/:id',
                element: <PrivateRoute><UpdateJob></UpdateJob></PrivateRoute>,
                loader: ({params})=> fetch(`http://localhost:3000/jobs/${params.id}`)
                
            },
            {
                path:'/my-bids',
                element: <PrivateRoute><MyBids></MyBids></PrivateRoute>
            }
        ]
    }
])