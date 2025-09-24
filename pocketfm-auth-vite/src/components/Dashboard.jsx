import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) return navigate("/login");

    fetch("http://localhost:5000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(() => navigate("/login"));
  }, [navigate]);

  const logout = () => {
    Cookies.remove("token");
    navigate("/login");
  };

  return (
    <div>
      <h1>Dashboard</h1>
      {user && <p>Welcome, {user.username}</p>}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
