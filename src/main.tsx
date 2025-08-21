import App from "./App.tsx";
import ReactDOM from "react-dom/client"
import {ThemeProvider} from "@mui/material";
import theme from "./layouts/Theme.ts";


ReactDOM.createRoot(document.getElementById('root')!).render(
    <ThemeProvider theme={theme}>
        <App />
    </ThemeProvider>
)
