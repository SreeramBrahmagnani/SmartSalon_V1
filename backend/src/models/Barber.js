import mongoose from "mongoose";

const barberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  shopId: {
    type: String,
    unique: true,
    required: true
  },

  phone: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  address: {
    type: String,
    default: "",
  },

  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    enum: ["FREE", "BUSY"],
    default: "BUSY",
  },

  lastUpdated: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model("Barber", barberSchema);

