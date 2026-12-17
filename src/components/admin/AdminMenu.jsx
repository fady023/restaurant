import { useEffect, useState } from "react";
import api from "../../api/axios";
import { getErrorMessage, imgUrl } from "../../utils/helpers";
import "../pages/tables.css";

const CATEGORIES = ["Breakfast", "Main Dishes", "Drinks", "Desserts"];
const EMPTY = { name: "", description: "", price: "", category: CATEGORIES[0] };

export default function AdminMenu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [modal, setModal] = useState(null);   // null = مقفول | "new" = إضافة | item = تعديل
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/menu")
      .then((res) => setItems(res.data))
      .catch((err) => setPageError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const openNew = () => {
    setForm(EMPTY); setFile(null); setError(""); setModal("new");
  };

  const openEdit = (item) => {
    setForm({
      name: item.name,
      description: item.description || "",
      price: item.price,
      category: item.category,
    });
    setFile(null); setError(""); setModal(item);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    // FormData عشان نبعت ملف الصورة مع باقي الحقول
    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => fd.append(key, value));
    if (file) fd.append("image", file);

    try {
      if (modal === "new") {
        const res = await api.post("/admin/menu", fd);
        setItems((list) => [...list, res.data]);
      } else {
        fd.append("_method", "PUT");   // PHP مبيقرأش multipart مع PUT، فبنبعت POST ونقول لـ Laravel إنه PUT
        const res = await api.post(`/admin/menu/${modal.id}`, fd);
        setItems((list) => list.map((i) => (i.id === modal.id ? res.data : i)));
      }
      setModal(null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.name}"?`)) return;
    try {
      await api.delete(`/admin/menu/${item.id}`);
      setItems((list) => list.filter((i) => i.id !== item.id));
    } catch (err) {
      setPageError(getErrorMessage(err));
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <div className="admin-toolbar">
        <h1 style={{ margin: 0 }}>Menu Items ({items.length})</h1>
        <button className="btn btn-primary" onClick={openNew}>+ Add item</button>
      </div>

      {pageError && <p className="form-error">{pageError}</p>}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Description</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.image && <img className="thumb" src={imgUrl(item.image)} alt={item.name} />}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>${item.price}</td>
                <td>{item.description || "—"}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-light" onClick={() => openEdit(item)}>Edit</button>
                    <button className="btn btn-danger" onClick={() => handleDelete(item)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{modal === "new" ? "Add menu item" : "Edit menu item"}</h2>
            {error && <p className="form-error">{error}</p>}

            <form onSubmit={handleSave}>
              <label>Name</label>
              <input name="name" value={form.name} onChange={handleChange} required />

              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>

              <label>Price ($)</label>
              <input type="number" step="0.01" min="0" name="price"
                     value={form.price} onChange={handleChange} required />

              <label>Description</label>
              <textarea name="description" rows="3" value={form.description} onChange={handleChange} />

              <label>Image {modal !== "new" && "(leave empty to keep current)"}</label>
              <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />

              <div className="modal-actions">
                <button type="button" className="btn btn-light" onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}