import { useEffect, useState } from "react";
import api from "../../api/axiosClient";

const DashboardHome = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    newCustomers: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/admin/dashboard/summary");
        setStats(res.data);
      } catch {
        // Xử lý lỗi nếu cần
      }
    };
    fetchStats();
  }, []);

  // Dữ liệu biểu đồ vẫn dùng cứng, hoặc fetch thêm nếu backend có
  //   const data = [
  //     { date: "01 Aug", revenue: 4000, orders: 24 },
  //     { date: "02 Aug", revenue: 3000, orders: 22 },
  //     { date: "03 Aug", revenue: 5000, orders: 30 },
  //     { date: "04 Aug", revenue: 4000, orders: 25 },
  //     { date: "05 Aug", revenue: 3500, orders: 20 },
  //     { date: "06 Aug", revenue: 4500, orders: 28 },
  //     { date: "07 Aug", revenue: 6000, orders: 35 },
  //   ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard Overview</h2>
      <div style={{ display: "flex", gap: 20, marginBottom: 40 }}>
        {/* Card Tổng đơn hàng */}
        <div
          style={{
            flex: 1,
            padding: 20,
            backgroundColor: "#4caf50",
            color: "white",
            borderRadius: 8,
            textAlign: "center",
          }}
        >
          <h3>Tổng đơn hàng</h3>
          <p style={{ fontSize: 24, fontWeight: "bold" }}>
            {stats.totalOrders}
          </p>
        </div>

        {/* Card Tổng doanh thu */}
        <div
          style={{
            flex: 1,
            padding: 20,
            backgroundColor: "#2196f3",
            color: "white",
            borderRadius: 8,
            textAlign: "center",
          }}
        >
          <h3>Tổng doanh thu</h3>
          <p style={{ fontSize: 24, fontWeight: "bold" }}>
            ${stats.totalRevenue.toLocaleString()}
          </p>
        </div>

        {/* Card Khách hàng mới */}
        <div
          style={{
            flex: 1,
            padding: 20,
            backgroundColor: "#ff9800",
            color: "white",
            borderRadius: 8,
            textAlign: "center",
          }}
        >
          <h3>Khách hàng mới</h3>
          <p style={{ fontSize: 24, fontWeight: "bold" }}>
            {stats.newCustomers}
          </p>
        </div>
      </div>

      {/* Biểu đồ doanh thu */}
      {/* <div style={{ width: "100%", height: 300 }}>
        <h3>Doanh thu theo ngày</h3>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div> */}
    </div>
  );
};

export default DashboardHome;
