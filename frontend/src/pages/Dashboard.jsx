import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getForms,
  deleteForm
} from "../api/formApi";
function Dashboard() {
  console.log("Dashboard Page Rendered");

  const navigate = useNavigate();
  const [forms, setForms] = useState([]);

  const loadForms = async () => {

  try {

    const response = await getForms();

    setForms(response.data.data);

  } catch (error) {

    console.error(error);

  }

};

const handleDelete = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this form?"
  );

  if (!confirmDelete) return;

  try {

    await deleteForm(id);

    loadForms();

  } catch (error) {

    console.error(error);

  }

};
useEffect(() => {
  loadForms();
}, []);

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          Dynamic Form Builder
        </h2>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/create")}
        >
          + Create New Form
        </button>

      </div>

      {
  forms.length === 0 ? (

    <div className="card shadow">

      <div className="card-body text-center">

        <h4>No Forms Available</h4>

        <p className="text-muted">
          Click "Create New Form" to create your first form.
        </p>

      </div>

    </div>

  ) : (

    <div className="row">

      {
        forms.map((form) => (

          <div
            className="col-md-6 mb-4"
            key={form._id}
          >

            <div className="card shadow h-100">

              <div className="card-body">

                <h4>{form.title}</h4>

                <p className="text-muted">
                  {form.description}
                </p>

                <p>
                  <strong>
                    Fields :
                  </strong>{" "}
                  {form.fields.length}
                </p>
                <div className="mt-3 d-flex gap-2 flex-wrap">
  <button
    className="btn btn-warning"
    onClick={() =>
      navigate(`/edit/${form._id}`)
    }
  >
    Edit
  </button>

  <button
    className="btn btn-danger"
    onClick={() =>
      handleDelete(form._id)
    }
  >
    Delete
  </button>

  <button
  className="btn btn-info text-white"
  onClick={() =>
    navigate(`/responses/${form._id}`)
  }
>
  Responses
</button>

<button
  className="btn btn-success"
  onClick={() =>
    navigate(`/form/${form._id}`)
  }
>
  Open Form
</button>


</div>

              </div>

            </div>

          </div>

        ))
      }

    </div>

  )
}

    </div>
  );
}

export default Dashboard;