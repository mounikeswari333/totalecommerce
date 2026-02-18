import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStats } from "../../../services/adminService";
import Loader from "../../../components/Loader/Loader";
import PageTransition from "../../../components/PageTransition/PageTransition";
import formatPrice from "../../../utils/formatPrice";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await fetchStats();
      setStats(data);
    };
    load();
  }, []);

  if (!stats) return <Loader label="Loading dashboard" />;

  return (
    <PageTransition>
      <div className="admin-dashboard">
        <h2>Admin dashboard</h2>
        <div className="admin-dashboard-stats">
          <div className="admin-dashboard-card">
            <p>Total orders</p>
            <h3>{stats.totalOrders}</h3>
          </div>
          <div className="admin-dashboard-card">
            <p>Total revenue</p>
            <h3>{formatPrice(stats.totalRevenue)}</h3>
          </div>
          <div className="admin-dashboard-card">
            <p>Today revenue</p>
            <h3>{formatPrice(stats.todayRevenue)}</h3>
          </div>
        </div>
        <div className="admin-dashboard-links">
          <Link to="/admin/products" className="button">
            Manage products
          </Link>
          <Link to="/admin/products/new" className="button secondary">
            Add new product
          </Link>
          <Link to="/admin/orders" className="button">
            Manage orders
          </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default AdminDashboard;
