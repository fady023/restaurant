import { useAuth } from "../../context/AuthContext";
import { Link, replace, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../auth.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, seterr] = useState("");
  const [submit, setSubmit] = useState(false);

  const handle_change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handle_submit = async (e) => {
    e.preventDefault();
    seterr("");
    setSubmit(true);
    try {
      const user = await login(form);
      const fallback = user.role === "admin" ? "/admin" : "/";
      navigate(location.state?.from?.pathname || fallback, { replace: true });
    } catch (error) {
      seterr(error.response?.data?.message || "something went wrong");
    }
    finally{
        setSubmit(false);
    }
  };

    return (
    <section className="auth-page">
      <form className="auth-form" onSubmit={handle_submit}>
        <h1>Login</h1>
        {err && <p className="auth-error">{err}</p>}
        <input type="email" name="email" placeholder="Email" onChange={handle_change} required />
        <input type="password" name="password" placeholder="Password" onChange={handle_change} required />
        <button type="submit" disabled={submit}>{submit ? "..." : "Login"}</button>
        <p>No account? <Link to="/register">Register</Link></p>
      </form>
    </section>
  );
}
