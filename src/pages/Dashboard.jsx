import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

const initialOrders = [
  {
    orderId: "12345",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    phone: "+91 98765 43210",
    shippingAddress: "123 MG Road, Pune, Maharashtra 411001",
    billingAddress: "123 MG Road, Pune, Maharashtra 411001",
    stickerType: "Premium",
    status: "completed",
    orderDate: "2024-01-15",
    amount: "₹299",
  },
  {
    orderId: "12346",
    name: "Priya Sharma",
    email: "priya.sharma@email.com",
    phone: "+91 87654 32109",
    shippingAddress: "456 Brigade Road, Bangalore, Karnataka 560001",
    billingAddress: "789 Commercial Street, Bangalore, Karnataka 560001",
    stickerType: "Standard",
    status: "shipped",
    orderDate: "2024-01-16",
    amount: "₹199",
  },
  {
    orderId: "12347",
    name: "Amit Patel",
    email: "amit.patel@email.com",
    phone: "+91 76543 21098",
    shippingAddress: "321 SG Highway, Ahmedabad, Gujarat 380015",
    billingAddress: "321 SG Highway, Ahmedabad, Gujarat 380015",
    stickerType: "Basic",
    status: "pending",
    orderDate: "2024-01-17",
    amount: "₹99",
  },
];

const Dashboard = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [filteredOrders, setFilteredOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [stickerFilter, setStickerFilter] = useState("");
  const [qrData, setQrData] = useState(null);

  // Debug log
  useEffect(() => {
    if (qrData) {
      console.log("Generated QR Data:", qrData);
    }
  }, [qrData]);

  // 🔎 Filtering
  useEffect(() => {
    let result = orders.filter((order) => {
      const matchesSearch =
        order.orderId.toLowerCase().includes(search.toLowerCase()) ||
        order.name.toLowerCase().includes(search.toLowerCase()) ||
        order.email.toLowerCase().includes(search.toLowerCase()) ||
        order.phone.includes(search);

      const matchesStatus = !statusFilter || order.status === statusFilter;
      const matchesSticker =
        !stickerFilter ||
        order.stickerType.toLowerCase() === stickerFilter.toLowerCase();

      return matchesSearch && matchesStatus && matchesSticker;
    });

    setFilteredOrders(result);
  }, [search, statusFilter, stickerFilter, orders]);

  // ✅ Update status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.orderId === orderId ? { ...o, status: newStatus } : o
      )
    );
  };

  // ✅ Delete order
  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((o) => o.orderId !== orderId));
  };

  // ✅ Export CSV
  const exportData = () => {
    const csv =
      "Order ID,Name,Email,Phone,Shipping Address,Billing Address,Sticker Type,Status,Order Date,Amount\n" +
      orders
        .map(
          (o) =>
            `${o.orderId},"${o.name}","${o.email}","${o.phone}","${o.shippingAddress}","${o.billingAddress}","${o.stickerType}","${o.status}","${o.orderDate}","${o.amount}"`
        )
        .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `orders-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // ✅ Generate QR
  const generateQR = async (orderId) => {
    const url = `https://easypark-three.vercel.app/order?orderId=${orderId}`;

    try {
      const qr = await QRCode.toDataURL(url, { width: 280 });
      setQrData({ orderId, url, qr });
    } catch (err) {
      console.error("Error generating QR", err);
    }
  };

  // ✅ Download QR
  const downloadQR = () => {
    if (!qrData) return;
    const link = document.createElement("a");
    link.download = `EasyPark-QR-${qrData.orderId}.png`;
    link.href = qrData.qr;
    link.click();
  };

  return (
    <div className="clean-bg min-h-screen">
      {/* Navbar */}
      <nav className="nav-glow fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 sm:py-6">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="logo1-glow w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center">
                <span className="text-black font-bold text-base sm:text-lg">
                  EP
                </span>
              </div>
              <span className="text-lg sm:text-2xl font-bold text-white whitespace-nowrap">
                EasyPark Admin
              </span>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-6">
              <span
                className="hidden sm:inline text-sm font-medium"
                style={{ color: "var(--medium-gray)" }}
              >
                Orders Management
              </span>
              <button
                onClick={exportData}
                className="btn-glow text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-3 whitespace-nowrap"
              >
                Export Data
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-32 pb-20 min-h-screen max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            animation: "fadeInUp 0.8s ease-out forwards",
          }}
        >
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            Admin Dashboard
          </h1>
          <p className="text-xl" style={{ color: "var(--medium-gray)" }}>
            Manage EasyPark orders and generate QR codes with advanced controls
          </p>

          <style>
            {`
              @keyframes fadeInUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
              }
            `}
          </style>
        </div>

        {/* Search and Filter */}
        <div
          className="search-container"
          style={{ animation: "fadeInUp 0.8s ease-out forwards" }}
        >
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <input
                type="text"
                className="search-input"
                placeholder="Search by Order ID, Name, Email, or Phone..."
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-4">
              <select
                className="search-input"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="shipped">Shipped</option>
              </select>
              <select
                className="search-input"
                onChange={(e) => setStickerFilter(e.target.value)}
              >
                <option value="">All Stickers</option>
                <option value="premium">Premium</option>
                <option value="standard">Standard</option>
                <option value="basic">Basic</option>
              </select>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-10">
          {filteredOrders.map((order) => (
            <div key={order.orderId} className="p-6 rounded-2xl admin-card">
              <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Order #{order.orderId}
                  </h3>
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className={`status-badge ${order.status}`}>
                      <div className="status-dot"></div>
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </span>
                    <span
                      className="text-sm font-medium"
                      style={{ color: "var(--medium-gray)" }}
                    >
                      {order.orderDate}
                    </span>
                    <span className="text-lg font-bold text-white">
                      {order.amount}
                    </span>
                  </div>
                </div>
                <div className="action-buttons mt-6 xl:mt-0 flex gap-4">
                  <select
                    className="status-control"
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.orderId, e.target.value)
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="shipped">Shipped</option>
                  </select>
                  <button
                    className="btn-action btn-qr"
                    onClick={() => generateQR(order.orderId)}
                  >
                    Generate QR
                  </button>
                  <button className="btn-action btn-edit">Edit Order</button>
                  <button
                    className="btn-action btn-delete"
                    onClick={() => deleteOrder(order.orderId)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* Info Grid */}
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-label">Customer Name</div>
                  <div className="info-value">{order.name}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Email Address</div>
                  <div className="info-value">{order.email}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Phone Number</div>
                  <div className="info-value">{order.phone}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Sticker Type</div>
                  <div className="info-value">{order.stickerType}</div>
                </div>
              </div>

              <div className="info-grid mt-6">
                <div className="info-item">
                  <div className="info-label">Shipping Address</div>
                  <div className="info-value">{order.shippingAddress}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Billing Address</div>
                  <div className="info-value">{order.billingAddress}</div>
                </div>
              </div>

              <div className="mt-8 p-6 rounded-2xl info-item">
                <div className="info-label mb-3">Generated URL</div>
                <div className="info-value font-mono text-sm break-all">
                  https://easypark-three.vercel.app/order?orderId={order.orderId}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QR Modal */}
{qrData && (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-70">
    <div className="relative bg-[#000000] p-8 rounded-xl shadow-2xl max-w-md w-full mx-4 animate-fadeIn border border-[#5C4E4E]">
      <h3 className="text-2xl font-bold text-[#D1D0D0] mb-6 text-center">
        Generated QR Code
      </h3>

      <div className="flex justify-center mb-6">
        <img
          src={qrData.qr}
          alt="QR Code"
          className="w-56 h-56 object-contain border border-[#988686] rounded-lg"
        />
      </div>

      <p className="text-sm mb-6 text-center break-all text-[#988686]">
        {qrData.url}
      </p>

      <div className="flex gap-4 justify-center">
        <button
          className="px-4 py-2 bg-[#5C4E4E] hover:bg-[#988686] text-[#D1D0D0] rounded-lg transition"
          onClick={downloadQR}
        >
          Download QR
        </button>
        <button
          className="px-4 py-2 bg-[#988686] hover:bg-[#5C4E4E] text-[#D1D0D0] rounded-lg transition"
          onClick={() => setQrData(null)}
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}



    </div>
  );
};

export default Dashboard;
