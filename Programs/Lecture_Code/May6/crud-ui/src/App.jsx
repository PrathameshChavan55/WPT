
// import './App.css'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AppRouter from "./components/AppRouter";
// import NavigationBar from "./components/NavigationBar";
import Layout from "./components/Layout";

function App() {
  return (
    <>
      <Layout />
      <AppRouter />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;