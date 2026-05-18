
function Login(){
  return(
    <div className="bg-white p-5 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <input className="border p-2 w-full mb-3" placeholder="Email"/>
      <input className="border p-2 w-full mb-3" placeholder="Password"/>
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Login
      </button>
    </div>
  )
}
export default Login;
