import { useContext } from "react";
import SecurityContext from "../context/SecurityContext.ts";

export const useSecurityContext = () => useContext(SecurityContext);
