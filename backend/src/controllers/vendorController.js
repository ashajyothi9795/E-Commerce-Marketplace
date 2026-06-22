const Vendor = require("../models/Vendor");

const createVendor = async (req, res) => {
  try {
    const { storeName, storeDescription } = req.body;

    const existingVendor = await Vendor.findOne({
      owner: req.user._id,
    });

    if (existingVendor) {
      return res.status(400).json({
        success: false,
        message: "Vendor profile already exists",
      });
    }

    const vendor = await Vendor.create({
      owner: req.user._id,
      storeName,
      storeDescription,
    });

    res.status(201).json({
      success: true,
      message: "Vendor request submitted",
      vendor,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createVendor,
};