import { useEffect, useState } from "react";
import { axiosInstance } from "../../axiosCalls/axios";
import Modal from "./Modal";
import { button, cell, errorMessage, input, money, primary } from "./shared";

const fields = [
  ["name", "Name", "text"], ["category", "Category", "text"],
  ["price", "Price (₹)", "number"], ["stock", "Stock", "number"]
];
const emptyProduct = { name: "", category: "", price: "", stock: "", description: "", image: "" };

function ProductForm({ product, onSave, onClose }) {
  const [form, setForm] = useState(product ?? emptyProduct);
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFilePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function save(event) {
    event.preventDefault();
    setError("");
    if (file?.size > 5 * 1024 * 1024) {
      setError("Image must be no larger than 5 MB.");
      return;
    }
    setBusy(true);
    const values = Object.fromEntries(
      [...fields.map(([key]) => key), "description", "image"].map(key => [key, form[key]])
    );
    try {
      let response;
      if (file) {
        const formData = new FormData();
        Object.entries(values).forEach(([key, value]) => { if (key !== "image") formData.append(key, value); });
        formData.append("image", file);
        const options = { headers: { "Content-Type": "multipart/form-data" } };
        response = product
          ? await axiosInstance.patch(`/products/${product._id}`, formData, options)
          : await axiosInstance.post("/products", formData, options);
      } else {
        response = product
          ? await axiosInstance.patch(`/products/${product._id}`, values)
          : await axiosInstance.post("/products", values);
      }
      onSave(response.data);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title={product ? "Edit product" : "Add product"} onClose={onClose} busy={busy}>
      <form onSubmit={save} className="space-y-4">
        <fieldset disabled={busy} className="grid gap-4 sm:grid-cols-2">
          {fields.map(([name, label, type]) => <label key={name} className="grid gap-1">
            {label}
            <input className={input} name={name} type={type} required value={form[name]} onChange={change}
              min={name === "price" ? 0.01 : name === "stock" ? 0 : undefined}
              step={name === "price" ? 0.01 : name === "stock" ? 1 : undefined} />
          </label>)}
          <label className="grid gap-1 sm:col-span-2">Description
            <textarea className={input} rows="3" required name="description" value={form.description} onChange={change} />
          </label>
          <label className="grid gap-1">Image URL
            <input className={input} type="text" name="image" disabled={Boolean(file)} required={!file}
              value={form.image} onChange={change} />
          </label>
          <label className="grid gap-1">Upload image
            <input className={input} type="file" accept="image/jpeg,image/png,image/webp"
              onChange={event => setFile(event.target.files[0] ?? null)} />
          </label>
        </fieldset>
        {(file ? filePreview : form.image) && <img className="h-24 w-24 rounded-lg object-cover"
          src={file ? filePreview : form.image} alt="Product preview" />}
        {error && <p className="text-red-800" role="alert">{error}</p>}
        <button type="submit" className={primary} disabled={busy}>{busy ? "Saving…" : "Save product"}</button>
      </form>
    </Modal>
  );
}

export default function AdminProducts() {
  const [products, setProducts] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [editor, setEditor] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    axiosInstance.get("/products", { signal: controller.signal })
      .then(({ data }) => setProducts(data))
      .catch(error => { if (!controller.signal.aborted) setError(errorMessage(error)); });
    return () => controller.abort();
  }, []);

  const categories = [...new Set((products ?? []).map(product => product.category))].sort();
  const visible = (products ?? []).filter(product =>
    (!category || product.category === category) &&
    product.name.toLowerCase().includes(search.trim().toLowerCase()));

  function saved(product) {
    setProducts(previous => [product, ...(previous ?? []).filter(item => item._id !== product._id)]);
    setEditor(null);
  }

  async function remove() {
    setDeleteError("");
    setBusy(true);
    try {
      await axiosInstance.delete(`/products/${removing._id}`);
      setProducts(previous => previous.filter(product => product._id !== removing._id));
      setRemoving(null);
    } catch (error) {
      setDeleteError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Products</h1>
        <button className={primary} onClick={() => setEditor({})} disabled={!products}>Add product</button>
      </div>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <input className={input} aria-label="Search products" placeholder="Search by product name"
          value={search} onChange={event => setSearch(event.target.value)} />
        <select className={input} aria-label="Category" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map(value => <option key={value}>{value}</option>)}
        </select>
      </div>
      {error && <p role="alert" className="text-red-800">{error}</p>}
      {!products && !error && <p role="status">Loading products…</p>}
      {products && <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-100"><tr>{["Product", "Category", "Price", "Stock", "Actions"].map(value => <th className={cell} scope="col" key={value}>{value}</th>)}</tr></thead>
          <tbody className="divide-y divide-stone-200">
            {visible.map(product => <tr key={product._id}>
              <td className={cell}><span className="flex min-w-36 items-center gap-3"><img alt="" className="size-10 rounded object-cover" src={product.image} />{product.name}</span></td>
              <td className={cell}>{product.category}</td>
              <td className={cell}>{money(product.price)}</td>
              <td className={cell}><span className={product.stock <= 5 ? "font-medium text-amber-800" : "text-green-800"}>
                {product.stock <= 0 ? "Out of stock" : product.stock <= 5 ? "Low stock" : "In stock"}
              </span><br />{product.stock} units</td>
              <td className={cell}><div className="flex gap-2">
                <button className={button} onClick={() => setEditor({ product })}>Edit</button>
                <button className={button + " text-red-800"} onClick={() => { setDeleteError(""); setRemoving(product); }}>Delete</button>
              </div></td>
            </tr>)}
            {!visible.length && <tr><td className={cell} colSpan="5">No matching products.</td></tr>}
          </tbody>
        </table>
      </div>}
      {editor && <ProductForm product={editor.product} onSave={saved} onClose={() => setEditor(null)} />}
      {removing && <Modal title="Delete product" busy={busy} onClose={() => setRemoving(null)}>
        <p className="mb-4">Remove {removing.name} from the storefront?</p>
        {deleteError && <p role="alert" className="mb-4 text-red-800">{deleteError}</p>}
        <button className="rounded-lg bg-red-800 px-4 py-2 text-white disabled:opacity-50"
          disabled={busy} onClick={remove}>{busy ? "Removing…" : "Delete product"}</button>
      </Modal>}
    </>
  );
}
