import {BrowserRouter,Route,Routes} from "react-router-dom";
import Landing from "./assets/pages/Landing.jsx";
import Dashboard from "./assets/pages/Dashboard.jsx";
import MyFiles from "./assets/pages/MyFiles.jsx";
import PublicFilesView from "./assets/pages/PublicFilesView.jsx";
import Subscriber from "./assets/pages/Subscriber.jsx";
import Transaction from "./assets/pages/Transaction.jsx";
import Upload from "./assets/pages/Upload.jsx";

function App(){
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/Dashboard" element={<Dashboard />} />
      <Route path="/MyFiles" element={<MyFiles />} />
      <Route path="/PublicFilesView" element={<PublicFilesView />} />
      <Route path="/Subscriber" element={< Subscriber/>} />
      <Route path="/Transaction" element={< Transaction/>} />
      <Route path="/Upload" element={< Upload/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App;