import { useState } from "react";

const Form = () => {

   
    const [form, setForm] = useState({
    author: "",
    title: "",
    body: "",
    public: true, 
  });

    
    const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

    
    function handleSubmit(e) {
        e.preventDefault();
        window.axios.post("https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts", form)
            .then(res => res.data)
            .catch(error => alert(error))
    }

    return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="h4 mb-3">Crea nuovo post</h1>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="author" className="form-label">
                    Autore
                  </label>
                  <input
                    type="text"
                    id="author"
                    name="author"
                    className="form-control"
                    placeholder="Es. Mario Rossi"
                    value={form.author}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="title" className="form-label">
                    Titolo
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    className="form-control"
                    placeholder="Titolo del post"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="body" className="form-label">
                    Testo
                  </label>
                  <textarea
                    id="body"
                    name="body"
                    className="form-control"
                    rows="5"
                    placeholder="Scrivi qui il contenuto del post..."
                    value={form.body}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="public"
                    name="public"
                    checked={form.public}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="public">
                    Pubblico (deseleziona per salvare come bozza)
                  </label>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    Pubblica post
                  </button>
                </div>
              </form>

              <p className="text-muted small mt-3 mb-0">
                Apri la console del browser per vedere la risposta dell’API.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  
  );
};

export default Form;