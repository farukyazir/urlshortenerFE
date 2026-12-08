import axios from "axios";
import { Link, MousePointerClick } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../reducSlice/urlSlice";
import { toast } from "react-toastify";

const MyUrl = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.url);
  const [urls, setUrls] = useState([]);
  const getAllUrls = async () => {
    dispatch(setLoading(true));
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("/getallurls", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Token:", token);
console.log("Backend response:", response.data);
console.log("URLs:", response.data.urls);
      
      setUrls(response.data.urls);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    getAllUrls();
  }, []);

  const totalClicks = urls.reduce((total, url) => total + url.clicks ,0);
  return (
    <div className="myurl-container">
      {loading && (
        <div className="loading_overlay">
          <div className="loader"></div>
        </div>
      )}
      <div className="myurl-stats">
        <div className="myurl-card">
          <Link size={40} />
          <div className="myurl-card-header">
            <h1 className="myurl-count">{urls.length}</h1>
            <p className="myurl-label">Total Urls</p>
          </div>
        </div>

        <div className="myurl-card">
          <MousePointerClick size={40} />
          <div className="myurl-card-header">
            <h1 className="myurl-count">{totalClicks}</h1>
            <p className="myurl-label">Total Clicks</p>
          </div>
        </div>
      </div>

      <div className="myurl-table-container">
        <table className="myurl-table">
          <thead className="myurl-thead">
            <tr>
              <th>Original URL</th>
              <th>ShortURL</th>
              <th>Clicks</th>
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody className="myurl-tbody">
            {urls.map((url) => (
              <tr key={url._id}>
                <td>{url.originalUrl}</td>
                <td>{url.shortUrl}</td>
                <td>{url.clicks || 0}</td>
                <td>{url.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyUrl;
