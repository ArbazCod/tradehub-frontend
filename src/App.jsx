import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";

import AppRoutes from "./routes/AppRoutes";

import {
  connectSocket,
  disconnectSocket,
} from "./services/socket";

function App() {
  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (token) {
      connectSocket();
    }

    return () => {
      disconnectSocket();
    };
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;