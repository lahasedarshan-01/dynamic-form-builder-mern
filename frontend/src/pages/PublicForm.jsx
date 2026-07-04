import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getForm } from "../api/formApi";
import { submitResponse } from "../api/responseApi";

function PublicForm() {
  const { id } = useParams();

  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    loadForm();
  }, []);

  const loadForm = async () => {
    try {
      const response = await getForm(id);
      setForm(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (label, value) => {
    setAnswers((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await submitResponse({
        formId: form._id,
        answers,
      });

      alert("Response Submitted Successfully!");

      setAnswers({});
    } catch (error) {

  console.error(error);

  console.log(error.response);

  console.log(error.response?.data);

  alert(error.response?.data?.message || error.message);

}
  };

  if (!form) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <h2>{form.title}</h2>

            <p className="text-muted">
              {form.description}
            </p>

            <hr />

            {form.fields.map((field) => (
              <div
                className="mb-3"
                key={field.id}
              >
                <label className="form-label">
                  {field.label}

                  {field.required && (
                    <span className="text-danger"> *</span>
                  )}
                </label>

                <input
                  className="form-control"
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  value={answers[field.label] || ""}
                  onChange={(e) =>
                    handleChange(field.label, e.target.value)
                  }
                />
              </div>
            ))}

            <button
              type="submit"
              className="btn btn-success"
            >
              Submit
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default PublicForm;