
function Analytics(){
  return(
    <div className="bg-white p-5 rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-5">Analytics Dashboard</h2>
      <div className="grid grid-cols-3 gap-5">
        <div className="bg-blue-100 p-5 rounded">
          <h3 className="font-bold">Top Employees</h3>
          <p>Aman, Ravi</p>
        </div>
        <div className="bg-green-100 p-5 rounded">
          <h3 className="font-bold">AI Suggestions</h3>
          <p>Promotion Recommended</p>
        </div>
        <div className="bg-yellow-100 p-5 rounded">
          <h3 className="font-bold">Training</h3>
          <p>Leadership, Cloud</p>
        </div>
      </div>
    </div>
  )
}
export default Analytics;
