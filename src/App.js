import { Routes, Route } from "react-router-dom";
import "./styles/app.sass";
import Page from "./components/Page";
import Home from "./screens/Home";
import Notification from "./screens/Notification";
import Settings from "./screens/Settings";
import SignUp from "./screens/SignUp";
import SignIn from "./screens/SignIn";


function App() {
  return (
    <Routes>
      <Route path="/">
        <Route
          index
          element={
            <Page title="Dashboard">
              <Home />
            </Page>
          }
        />

        <Route
          path="notification"
          element={
            <Page title="Notification">
              <Notification />
            </Page>
          }
        />
        <Route
          path="settings"
          element={
            <Page title="Settings">
              <Settings />
            </Page>
          }
        />
     
  
 

        <Route path="sign-up" element={<SignUp />} />
        <Route path="sign-in" element={<SignIn />} />
      
      </Route>
    </Routes>
  );
}

export default App;
