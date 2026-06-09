import Sidebar from "./components/Sidebar";
import Main from "./components/Main";
import ScrollProgress from "./components/ScrollProgress";
import EmailSidebar from "./components/EmailSidebar";
import Cursor from "./components/Cursor";


export default function App() {
  return (
    <div className="flex bg-[#0a192f] text-[#ccd6f6]">
      <ScrollProgress />
      <EmailSidebar />
      <Cursor />
      <Sidebar />
      <Main />
    </div>
  );
}
