const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connection */

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* Schema */

const feedbackSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  street: {
    type: String,
    required: true,
  },

  address2: {
    type: String,
    required: true,
  },

  city: {
    type: String,
    required: true,
  },

  state: {
    type: String,
    required: true,
  },

  postalzipcode: {
    type: String,
    required: true,
  },

  country: {
    type: String,
    required: true,
  },

  delivery_person: {
    type: String,
    required: true,
  },

  condition: {
    type: String,
    required: true,
  },

  delivery_status: {
    type: String,
    required: true,
  },

  signature: {
    type: String,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

/* Model */

const Feedback = mongoose.model("Feedback", feedbackSchema);

/* API */

app.post("/submit", async (req, res) => {
  try {
    const {
      name,
      street,
      address2,
      city,
      state,
      postalzipcode,
      country,
      delivery_person,
      condition,
      delivery_status,
      signature,
    } = req.body;

    console.log(`Data Received -->

      Name: ${name}
      Street: ${street}
      Address2: ${address2}
      City: ${city}
      State: ${state}
      Postalzipcode: ${postalzipcode}
      Country: ${country}
      Delivery Person: ${delivery_person}
      Condition: ${condition}
      Delivery Status: ${delivery_status}
      Signature: ${signature}
    `);

    console.table({
      Name: name,
      Street: street,
      Address2: address2,
      City: city,
      State: state,
      Postalzipcode: postalzipcode,
      Country: country,
      Delivery_person: delivery_person,
      Condition: condition,
      Delivery_status: delivery_status,
      Signature: signature,
    });

    // Validation

    if (
      !name ||
      !street ||
      !address2 ||
      !city ||
      !state ||
      !postalzipcode ||
      !country ||
      !delivery_person ||
      !condition ||
      !delivery_status ||
      !signature
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    // Save Data in MongoDB

    const newFeedback = new Feedback({
      name,
      street,
      address2,
      city,
      state,
      postalzipcode,
      country,
      delivery_person,
      condition,
      delivery_status,
      signature,
    });

    await newFeedback.save();

    console.log("Data Saved in MongoDB");

			res.status(200).json({
		  success: true,
		  message: `Thank you ${name} for your feedback!`,
		  username: name,
		  data: newFeedback,
		});
			
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});
app.get

/* Server */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});