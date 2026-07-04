import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import BuilderPage from "./pages/BuilderPage";
import PublicForm from "./pages/PublicForm";
import Responses from "./pages/Responses";

function App() {
  return (
    <Routes>

      {/* Dashboard */}
      <Route
        path="/"
        element={<Dashboard />}
      />

      {/* Create New Form */}
      <Route
        path="/create"
        element={<BuilderPage />}
      />

      <Route
        path="/edit/:id"
        element={<BuilderPage />}
      />

      <Route
        path="/form/:id"
        element={<PublicForm />}
      />
      <Route
  path="/responses/:id"
  element={<Responses />}
/>

    </Routes>

    
  );
}

export default App;