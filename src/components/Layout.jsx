import Sidebar from "./Sidebar";
import "../styles/layout.css";

export default function Layout({ children }) {
  return (
    <div className="layout-container">
      <Sidebar />
      <main className="main-content">
        <div className="content-wrapper">{children}</div>
      </main>
    </div>
  );
}
