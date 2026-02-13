import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("login");

  if (!loggedIn) {
    return page === "login" ? (
      <Login setLoggedIn={setLoggedIn} setPage={setPage} />
    ) : (
      <Register setPage={setPage} />
    );
  }

  return <Dashboard />;
}

export default App;
