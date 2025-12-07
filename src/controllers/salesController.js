const salesService = require('../services/salesService');
const { sendResponse } = require('../utils/apiResponse');

exports.getSales = (req, res) => {
  try {
    const result = salesService.processSalesData(req.query);
    sendResponse(res, 200, true, result, "Data fetched successfully");
  } catch (error) {
    console.error("Controller Error:", error);
    sendResponse(res, 500, false, null, "Internal Server Error");
  }
};