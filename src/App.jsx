import React, { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

function App() {
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500">
      <div className="flex h-screen overflow-hidden ">
        <Sidebar
          collapsed={sideBarCollapsed}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
        <div className="overflow-hidden flex-1 flex flex-col">
          <Header onToggle={() => setSideBarCollapsed(!sideBarCollapsed)} />
          <main className="flex-1 p-6 overflow-auto">
            {/* Dashboard content removed as requested */}
            {/* Add more pages here */}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
