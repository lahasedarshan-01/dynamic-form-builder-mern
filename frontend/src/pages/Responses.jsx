import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getResponses } from "../api/responseApi";

function Responses() {

  const { id } = useParams();

  const [responses, setResponses] = useState([]);

  useEffect(() => {
    loadResponses();
  }, []);

  const loadResponses = async () => {

    try {

      const res = await getResponses(id);

      setResponses(res.data.data);

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <div className="container mt-5">

      <h2 className="mb-4">
        Form Responses
      </h2>

      {
        responses.length === 0 ? (

          <div className="alert alert-warning">
            No Responses Found
          </div>

        ) : (

          <table className="table table-bordered table-striped">

            <thead>

              <tr>

                <th>#</th>

                <th>Answers</th>

                <th>Submitted At</th>

              </tr>

            </thead>

            <tbody>

              {
                responses.map((response, index) => (

                  <tr key={response._id}>

                    <td>{index + 1}</td>

                    <td>

                      {
                        Object.entries(response.answers).map(
                          ([key, value]) => (

                            <div key={key}>

                              <strong>{key}</strong> : {value}

                            </div>

                          )
                        )
                      }

                    </td>

                    <td>

                      {
                        new Date(
                          response.createdAt
                        ).toLocaleString()
                      }

                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

        )
      }

    </div>

  );

}

export default Responses;