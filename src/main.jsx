//!React vs ReactDOM
// both are different packages which work together to build react application.
// React - used to create and manage UI Elements.
// ReactDOM - used to connect react with Browser DOM, in simple words it is used to display the elements on the webpage.
//*NOTE:
// After react 17v there is no need to import react package.

// import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

ReactDOM.createRoot(document.getElementById("root")).render(<App/>)