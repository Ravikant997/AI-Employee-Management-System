
function EmployeeList(){
  return(
    <div className="bg-white p-5 rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">Employee List</h2>
      <input className="border p-2 w-full mb-4" placeholder="Search Department"/>
      <table className="w-full border">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Score</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Aman</td>
            <td>Development</td>
            <td>90</td>
            <td>
              <button className="bg-blue-500 text-white px-2 py-1 mr-2 rounded">Update</button>
              <button className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
export default EmployeeList;
