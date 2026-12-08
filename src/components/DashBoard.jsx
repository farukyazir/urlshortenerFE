import axios from "axios";
import { CalendarDays, Link, MousePointerClick } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DashBoard = () => {
  const [graphData, setGraphData] = useState([]);
  const [stats, setStats] = useState({
    totalUrls: 0,
    todayUrls: 0,
    monthlyUrls: 0,
    totalClicks: 0,
  });
  useEffect(() => {
    const getAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get("/analytics", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log(response.data);
        setGraphData(response.data.graphData);
      } catch (error) {
        console.log(error);
      }
    };
    getAnalytics();

    const getDashboardStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get("/stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setStats(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    getDashboardStats();
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard_inner">
        <div className="graph_container">
          <div className="chart_container">
            <div className="chart_header">
              <h3>Recent Clicks</h3>

              <select>
                <option>Last Month</option>
                <option>Last Week</option>
                <option>Last 3 Months</option>
                <option>Last Year</option>
              </select>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={graphData}>
                <defs>
                  <linearGradient id="pinkGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d77b91" stopOpacity={0.7} />
                    <stop
                      offset="100%"
                      stopColor="#d77b91"
                      stopOpacity={0.05}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="clicks"
                  stroke="#c76c85"
                  strokeWidth={2}
                  fill="url(#pinkGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dashboard_cards_container">
          <div className="card">
            <div className="card_inner">
              <Link />
              <p>Total URL Created</p>
            </div>
            <h1>{stats.totalUrls}</h1>
          </div>

          <div className="card">
            <div className="card_inner">
              <CalendarDays />
              <p>Urls created Today</p>
            </div>
            <h1>{stats.todayUrls}</h1>
          </div>

          <div className="card">
            <div className="card_inner">
              <CalendarDays />
              <p>Urls Created This Month</p>
            </div>
            <h1>{stats.monthlyUrls}</h1>
          </div>

          <div className="card">
            <div className="card_inner">
              <MousePointerClick />
              <p>Total Clicks</p>
            </div>
            <h1>{stats.totalClicks}</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
