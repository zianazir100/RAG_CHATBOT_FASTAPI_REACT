import ChatPanel from "./Components/ChatPanel";
import Sidebar from "./Components/Sidebar";

function App() {
  return (
   <div className="h-screen bg-violet-50 p-4 grid grid-cols-[280px_1fr] gap-4">
      <Sidebar />
      <ChatPanel />
    </div>
  );
}

export default App;
