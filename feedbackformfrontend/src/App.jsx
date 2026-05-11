import React, { useState } from "react";
import "./App.css";


function DeliveryFeedback() {
  const [formData, setFormData] = useState({
    name: "",
    street: "",
    address2: "",
    city: "",
    state: "",
    postalzipcode: "",
    country: "",
    delivery_person: "",
    condition: "",
    delivery_status: "",
    signature: "",
  });

  const [responseData, setResponseData] = useState(null);
  const [message, setMessage] = useState("");

  
  const changeEvent = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  
  const submitData = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      console.log("Response:", data);

setResponseData(data.data);
setMessage(data.message); 
      alert(data.message);

      setFormData({
        name: "",
        street: "",
        address2: "",
        city: "",
        state: "",
        postalzipcode: "",
        country: "",
        delivery_person: "",
        condition: "",
        delivery_status: "",
        signature: "",
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="page">
      <div className="main-container">
        <header className="header">
          <img src="/head1.jpg" alt="Logo" className="logo" />
        </header>

        <h1>DELIVERY FEEDBACK</h1>

        <p>
          Thanks for ordering with us. Please tell us about your experience.
        </p>

        <form onSubmit={submitData}>
          <table>
            <tbody>
              <tr>
                <td className="label-col">
                  <label>Name</label>
                </td>

                <td colSpan="2">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={changeEvent}
                  />
                </td>
              </tr>

              <tr>
                <td className="label-col">
                  <label>Where are you?</label>
                </td>

                <td colSpan="2">
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={changeEvent}
                  />

                  <span className="sub-label">Street Address</span>
                </td>
              </tr>

              <tr>
                <td></td>

                <td colSpan="2">
                  <input
                    type="text"
                    name="address2"
                    value={formData.address2}
                    onChange={changeEvent}
                  />

                  <span className="sub-label">Address line 2</span>
                </td>
              </tr>

              <tr>
                <td></td>

                <td>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={changeEvent}
                  />

                  <span className="sub-label">City</span>
                </td>

                <td>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={changeEvent}
                  />

                  <span className="sub-label">
                    State / Region / Province
                  </span>
                </td>
              </tr>

              <tr>
                <td></td>

                <td>
                  <input
                    type="text"
                    name="postalzipcode"
                    value={formData.postalzipcode}
                    onChange={changeEvent}
                  />

                  <span className="sub-label">Postal / Zip Code</span>
                </td>

                <td>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={changeEvent}
                  >
                    <option value="">Select Country</option>

                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>

                  <span className="sub-label">Country</span>
                </td>
              </tr>

              <tr>
                <td className="label-col">
                  <label>
                    Who delivered your parcel?{" "}
                    <span className="required">*</span>
                  </label>
                </td>

                <td colSpan="2">
                  <input
                    type="text"
                    name="delivery_person"
                    value={formData.delivery_person}
                    onChange={changeEvent}
                  />
                </td>
              </tr>

              <tr>
                <td className="label-col">
                  Was your parcel delivered in good condition?
                </td>

                <td colSpan="2">
                  <input
                    type="radio"
                    name="condition"
                    value="Yes"
                    checked={formData.condition === "Yes"}
                    onChange={changeEvent}
                  />
                  <label>Yes</label>

                  <br />

                  <input
                    type="radio"
                    name="condition"
                    value="Partly"
                    checked={formData.condition === "Partly"}
                    onChange={changeEvent}
                  />
                  <label>Partly</label>

                  <br />

                  <input
                    type="radio"
                    name="condition"
                    value="No"
                    checked={formData.condition === "No"}
                    onChange={changeEvent}
                  />
                  <label>No</label>
                </td>
              </tr>

              <tr>
                <td className="label-col">
                  Are you satisfied with our delivery system?
                </td>

                <td colSpan="2">
                  <input
                    type="radio"
                    name="delivery_status"
                    value="Yes"
                    checked={formData.delivery_status === "Yes"}
                    onChange={changeEvent}
                  />
                  <label>Yes</label>

                  <br />

                  <input
                    type="radio"
                    name="delivery_status"
                    value="Partly"
                    checked={formData.delivery_status === "Partly"}
                    onChange={changeEvent}
                  />
                  <label>Partly</label>

                  <br />

                  <input
                    type="radio"
                    name="delivery_status"
                    value="No"
                    checked={formData.delivery_status === "No"}
                    onChange={changeEvent}
                  />
                  <label>No</label>
                </td>
              </tr>

              <tr>
                <td className="label-col">
                  <label>Signature</label>
                </td>

                <td colSpan="2">
                  <input
                    type="text"
                    name="signature"
                    value={formData.signature}
                    onChange={changeEvent}
                    className="signature-box"
                  />
                </td>
              </tr>

              <tr>
                <td></td>

                <td colSpan="2">
                  <button type="submit" className="submit-btn">
                    Submit Feedback
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>

				{message && (
		  <div className="message-box">
			<p>{message}</p>
		  </div>
		)}
      </div>
    </div>
  );
}

export default DeliveryFeedback;