// const heading = document.createElement("h1");
// heading.innerHTML = "Hello!! Namaste React form Javascript.";

// const root = document.querySelector("#root");
// root.appendChild(heading);

// USING REACT:->

// const heading = React.createElement(
//   "h1",
//   { className: "heading" },
//   "Hello!! React from React",
// );
// {} here in the object we can give this attribute to the tag.
// const root = ReactDOM.createRoot(document.querySelector("#root"));
// root.render(heading);

// working of the above ; hrere by using react.createElement we create a react element and at the end of the day it's an object.
// by using reander => what it does is that it take the react element(object) put the tags that browser understand and put it in the root element we selected (react element(object) -> convert it to tags  -> put it to root elements.)

// CREATING NESTED DIVS STRUCTURE:->

// {/* <div class="parent">
//   <div class="child">
//     <h1></h1>
//   </div>
// </div>; */}
// we need to make a strucure like this:

import React from "react";
import ReactDOM from "react-dom/client";

let element = React.createElement("div", { className: "parent" }, [
  React.createElement("div", { className: "child" }, [
    React.createElement("h1", { className: "heading" }, "Hello!! World"),
    React.createElement("h1", { id: "idname" }, "hey"),
  ]),
  React.createElement("div", { className: "child" }, [
    React.createElement("h1", { className: "heading" }, "Hello!! World"),
    React.createElement("h1", { id: "idname" }, "hey"),
  ]),
]);

let root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(element);
