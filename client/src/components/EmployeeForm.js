
function EmployeeForm(){
  return(
    <div className="bg-white p-5 rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">Add Employee</h2>
      <div className="grid grid-cols-2 gap-4">
        <input className="border p-2" placeholder="Name"/>
        <input className="border p-2" placeholder="Email"/>
        <input className="border p-2" placeholder="Department"/>
        <input className="border p-2" placeholder="Skills"/>
        <input className="border p-2" placeholder="Performance Score"/>
        <input className="border p-2" placeholder="Experience"/>
      </div>
      <button className="bg-black text-white px-4 py-2 rounded mt-5">
        Add Employee
      </button>
    </div>
  )
}
export default EmployeeForm;
