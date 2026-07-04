const parent = 
React.createElement(
    "div", 
    {id : "parent"},[ //attributes
React.createElement(
    "div", 
    {id : "child1"},[
    React.createElement(
    "h1", 
    {},
    "Hello World, from h1!"),
React.createElement(
    "h2", 
    {},
    "Hello World, from h2!")
]),
React.createElement(
    "div", 
    {id : "child2"},[
    React.createElement(
    "h1", 
    {},
    "Hello World, from h1!"),
    React.createElement(
    "h2", 
    {},
    "Hello World, from h2!")
    ])
]);
console.log(parent); //object
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent); //render mtd is bascically responsible to take the object and convert it into HTML(browser understandable) and put it on DOM (display it on the screen)