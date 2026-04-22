import RegisterForm from "./components/RegisterForm";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  return (
    <div className="app">
      <RegisterForm />
      <ToastContainer position="top-right" />
    </div>
  );
}

export default App;