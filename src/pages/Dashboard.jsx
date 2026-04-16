function Dashboard() {
  const logout = () => {
    localStorage.removeItem("login");
    window.location.href = "/";
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Protected Page</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;