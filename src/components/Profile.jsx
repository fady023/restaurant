import { useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../utils/helpers";
import "./tables.css";
import "./auth.css";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    password: "",
    password_confirmation: "",
  });
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: "", text: "" });


    const payload = { name: form.name, email: form.email, phone: form.phone };
    if (form.password) {
      payload.password = form.password;
      payload.password_confirmation = form.password_confirmation;
    }

    try {
      const res = await api.put("/profile", payload);
      setUser(res.data.user);                   
      setForm((f) => ({ ...f, password: "", password_confirmation: "" }));
      setMsg({ type: "success", text: "Profile updated successfully" });
    } catch (err) {
      setMsg({ type: "error", text: getErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>My Profile</h1>
        {msg.text && (
          <p className={msg.type === "success" ? "form-success" : "form-error"}>{msg.text}</p>
        )}

        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />

        <label>New password (leave empty to keep current)</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} />
        <input type="password" name="password_confirmation" placeholder="Confirm new password"
               value={form.password_confirmation} onChange={handleChange} />

        <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button>
      </form>
    </section>
  );
}