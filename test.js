
import Url from "../models/url.Schema.js";

export const getClickAnalytics = async (req, res) => {
  try {
    const analytics = await Url.aggregate([
      {
        $unwind: "$clickHistory"
      },
      {
        $group: {
          _id: {
            month: { $month: "$clickHistory.clickedAt" },
            year: { $year: "$clickHistory.clickedAt" }
          },
          clicks: { $sum: 1 }
        }
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1
        }
      }
    ]);

    const graphData = analytics.map((item) => ({
      month: new Date(
        item._id.year,
        item._id.month - 1
      ).toLocaleString("en-US", { month: "short" }),
      clicks: item.clicks
    }));

    res.status(200).json({
      message: "Click analytics fetched successfully",
      graphData
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
