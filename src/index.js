import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";

// antd

import App from "./App";
import reportWebVitals from "./reportWebVitals";
import AppThemeProvider from "./components/AppThemeProvider";
import { initThemeMode } from "./utils/themeMode";

// css 重置
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";

import GlobalStyle from "./styles/GlobalStyle";
import "./styles/tokens.css";

initThemeMode();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <GlobalStyle />
        <ScopedCssBaseline>
          <AppThemeProvider>
            <App />
          </AppThemeProvider>
        </ScopedCssBaseline>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
