import React, { Children, Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Header from "./components/Header";
import Body from "./components/Body";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import RestaurantMenu from "./components/RestaurantMenu";
import Shimmer from "./components/Shimmer";
// import Grocery from "./components/Grocery";

                                //1.Using Pure React Code

// const parent = 
// React.createElement(
//     "div", 
//     {id : "parent"},[ //attributes
// React.createElement(
//     "div", 
//     {id : "child1"},[
//     React.createElement(
//     "h1", 
//     {},
//     "Hello World, from h1!"),
// React.createElement(
//     "h2", 
//     {},
//     "Hello World, from h2!")
// ]),
// React.createElement(
//     "div", 
//     {id : "child2"},[
//     React.createElement(
//     "h1", 
//     {},
//     "Hello World, from h1!"),
//     React.createElement(
//     "h2", 
//     {},
//     "Hello World, from h2!")
//     ])
// ]);
// console.log(parent); //object
// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(parent); //render mtd is bascically responsible to take the object and convert it into HTML(browser understandable) and put it on DOM (display it on the screen)


                                //2.React with JSX(HTML like syntax)


// const jsxHeading = (
//     <div>
//     <h1 id = "heading">Namaste React using JSX</h1>
//     </div>
// );
// const data = "This is some sample data";
// const Title = "Intro to React using JSX";


//                         //React Component - Types => 1. Functional Component 2. Class Component


// const SampleFunction = () => 
// (<div>
//         <h1>This is sample function</h1>
//         <div>
//         {Title}</div>
//     </div>
// );

// const HeadingComponent = () => 
// (<div>
//         <h1 id = "component" className="root">Namaste React component using JSX</h1>
//         {data}
//         {SampleFunction()}
//     </div>
// );
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(<HeadingComponent/>);






const Applayout = ()=>{
    return (
        <div className="app">
            <Header />
            <Outlet />
        </div>
    );
};

const Grocery = lazy(()=>import("./components/Grocery"))

const appRouter = createBrowserRouter([
    {
    path:"/",
    element:<Applayout />,
    children:[
    {
        path:"/",
        element:<Body />,
    },
    {
        path:"/about",
        element:<About />,
    },
    {
        path:"/contact",
        element:<Contact />,
    },
    {
        path:"/grocery",
        element:<Suspense fallback= {<Shimmer />}><Grocery /></Suspense>,
    },
    {
        path:"/restaurants/:resId",
        element:<RestaurantMenu />,
    },
       
    ],
    errorElement: <Error />,
}])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);