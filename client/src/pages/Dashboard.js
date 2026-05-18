
import Login from "../components/Login";
import Signup from "../components/Signup";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import Analytics from "../components/Analytics";

function Dashboard(){
  return(
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">
        AI Employee Analytics Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-6">
        <Login />
        <Signup />
      </div>

      <EmployeeForm />
      <EmployeeList />
      <Analytics />
    </div>
  )
}

export default Dashboard;
