import React, { usercontext } from "react";
import { UserContext } from "./usecontext"; 

function Child() {
  const {Name}  = usercontext (usercontext);
  return <h1> Hello (name)</h1>
}

export default Child;

