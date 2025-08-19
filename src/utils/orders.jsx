//  export const ordersss=()=>{
//       document.addEventListener('DOMContentLoaded', function() {
//             renderOrders();
            
//             // Initialize animations
//             setTimeout(() => {
//                 document.querySelectorAll('.fade-in, .slide-in').forEach((el, index) => {
//                     setTimeout(() => {
//                         el.classList.add('animate');
//                     }, index * 200);
//                 });
//             }, 300);
//         });

//         function renderOrders() {
//             const ordersList = document.getElementById('ordersList');
//             ordersList.innerHTML = '';

//             filteredOrders.forEach((order, index) => {
//                 const orderCard = createOrderCard(order, index);
//                 ordersList.appendChild(orderCard);
//             });
//         }

//         function createOrderCard(order, index) {
//             const card = document.createElement('div');
//             card.className = 'admin-card fade-in';
//             card.style.animationDelay = `${index * 150}ms`;
            
//             const statusClass = `status-${order.status}`;
//             const statusIcon = getStatusIcon(order.status);
            
//             card.innerHTML = `
//                 <div class="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-8">
//                     <div>
//                         <h3 class="text-2xl font-bold text-white mb-3">Order #${order.orderId}</h3>
//                         <div class="flex items-center gap-4 flex-wrap">
//                             <span class="status-badge ${statusClass}">
//                                 <div class="status-dot"></div>
//                                 ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
//                             </span>
//                             <span class="text-sm font-medium" style="color: var(--medium-gray)">${order.orderDate}</span>
//                             <span class="text-lg font-bold text-white">${order.amount}</span>
//                         </div>
//                     </div>
//                     <div class="action-buttons mt-6 xl:mt-0">
//                         <select class="status-control" onchange="updateOrderStatus('${order.orderId}', this.value)" data-current="${order.status}">
//                             <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
//                             <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
//                             <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
//                         </select>
//                         <button class="btn-action btn-qr" onclick="generateQR('${order.orderId}')">
//                             Generate QR
//                         </button>
//                         <button class="btn-action btn-edit" onclick="editOrder('${order.orderId}')">
//                             Edit Order
//                         </button>
//                         <button class="btn-action btn-delete" onclick="deleteOrder('${order.orderId}')">
//                             Delete
//                         </button>
//                     </div>
//                 </div>
                
//                 <div class="info-grid">
//                     <div class="info-item">
//                         <div class="info-label">Customer Name</div>
//                         <div class="info-value">${order.name}</div>
//                     </div>
//                     <div class="info-item">
//                         <div class="info-label">Email Address</div>
//                         <div class="info-value">${order.email}</div>
//                     </div>
//                     <div class="info-item">
//                         <div class="info-label">Phone Number</div>
//                         <div class="info-value">${order.phone}</div>
//                     </div>
//                     <div class="info-item">
//                         <div class="info-label">Sticker Type</div>
//                         <div class="info-value">${order.stickerType}</div>
//                     </div>
//                 </div>
                
//                 <div class="info-grid">
//                     <div class="info-item">
//                         <div class="info-label">Shipping Address</div>
//                         <div class="info-value">${order.shippingAddress}</div>
//                     </div>
//                     <div class="info-item">
//                         <div class="info-label">Billing Address</div>
//                         <div class="info-value">${order.billingAddress}</div>
//                     </div>
//                 </div>
                
//                 <div class="mt-8 p-6 rounded-2xl border" style="background: rgba(92, 78, 78, 0.05); border-color: rgba(152, 134, 134, 0.15);">
//                     <div class="info-label mb-3">Generated URL</div>
//                     <div class="info-value font-mono text-sm break-all">
//                         https://easypark-three.vercel.app/orderId?${order.orderId}
//                     </div>
//                 </div>
//             `;
            
//             return card;
//         }

//         function getStatusIcon(status) {
//             const icons = {
//                 pending: '⏳',
//                 completed: '✅',
//                 shipped: '🚚'
//             };
//             return icons[status] || '📦';
//         }

//         function filterOrders() {
//             const searchTerm = document.getElementById('searchInput').value.toLowerCase();
//             const statusFilter = document.getElementById('statusFilter').value;
//             const stickerFilter = document.getElementById('stickerFilter').value;
            
//             filteredOrders = ordersData.filter(order => {
//                 const matchesSearch = 
//                     order.orderId.toLowerCase().includes(searchTerm) ||
//                     order.name.toLowerCase().includes(searchTerm) ||
//                     order.email.toLowerCase().includes(searchTerm) ||
//                     order.phone.includes(searchTerm);
                
//                 const matchesStatus = !statusFilter || order.status === statusFilter;
//                 const matchesSticker = !stickerFilter || order.stickerType.toLowerCase() === stickerFilter;
                
//                 return matchesSearch && matchesStatus && matchesSticker;
//             });
            
//             renderOrders();
//         }

//         function generateQR(orderId) {
//             const url = `https://easypark-three.vercel.app/orderId?${orderId}`;
//             const canvas = document.getElementById('qrCanvas');
            
//             // Generate QR code
//             QRCode.toCanvas(canvas, url, {
//                 width: 280,
//                 height: 280,
//                 color: {
//                     dark: '#000000',
//                     light: '#FFFFFF'
//                 },
//                 margin: 2
//             }, function (error) {
//                 if (error) {
//                     console.error(error);
//                     showNotification('Error generating QR code', 'error');
//                     return;
//                 }
                
//                 // Show modal
//                 document.getElementById('qrUrl').textContent = url;
//                 document.getElementById('qrModal').classList.add('active');
//                 currentQRData = { orderId, url };
                
//                 // Show success notification
//                 showNotification(`QR Code generated for Order #${orderId}`, 'success');
//             });
//         }

//         function downloadQR() {
//             if (!currentQRData) return;
            
//             const canvas = document.getElementById('qrCanvas');
//             const link = document.createElement('a');
//             link.download = `EasyPark-QR-${currentQRData.orderId}.png`;
//             link.href = canvas.toDataURL('image/png', 1.0);
//             link.click();
            
//             showNotification('QR Code downloaded successfully!', 'success');
//         }

//         function closeModal() {
//             document.getElementById('qrModal').classList.remove('active');
//             currentQRData = null;
//         }

//         function editOrder(orderId) {
//             const order = ordersData.find(o => o.orderId === orderId);
//             if (order) {
//                 showNotification(`Edit functionality for Order #${orderId} - Coming Soon!`, 'info');
//             }
//         }

//         function updateOrderStatus(orderId, newStatus) {
//             const order = ordersData.find(o => o.orderId === orderId);
//             if (order && order.status !== newStatus) {
//                 const oldStatus = order.status;
//                 order.status = newStatus;
                
//                 // Update filtered orders as well
//                 const filteredOrder = filteredOrders.find(o => o.orderId === orderId);
//                 if (filteredOrder) {
//                     filteredOrder.status = newStatus;
//                 }
                
//                 // Re-apply filters to maintain current filter state
//                 filterOrders();
                
//                 // Show success notification
//                 showNotification(`Order #${orderId} status updated from ${oldStatus} to ${newStatus}`, 'success');
//             }
//         }

//         function deleteOrder(orderId) {
//             if (confirm(`Are you sure you want to delete Order #${orderId}?\n\nThis action cannot be undone.`)) {
//                 const index = ordersData.findIndex(o => o.orderId === orderId);
//                 if (index > -1) {
//                     ordersData.splice(index, 1);
//                     filterOrders(); // Re-render
//                     showNotification(`Order #${orderId} deleted successfully`, 'success');
//                 }
//             }
//         }

//         function exportData() {
//             const csvContent = "data:text/csv;charset=utf-8," + 
//                 "Order ID,Name,Email,Phone,Shipping Address,Billing Address,Sticker Type,Status,Order Date,Amount\n" +
//                 ordersData.map(order => 
//                     `${order.orderId},"${order.name}","${order.email}","${order.phone}","${order.shippingAddress}","${order.billingAddress}","${order.stickerType}","${order.status}","${order.orderDate}","${order.amount}"`
//                 ).join("\n");
            
//             const encodedUri = encodeURI(csvContent);
//             const link = document.createElement("a");
//             link.setAttribute("href", encodedUri);
//             link.setAttribute("download", `easypark-orders-${new Date().toISOString().split('T')[0]}.csv`);
//             document.body.appendChild(link);
//             link.click();
//             document.body.removeChild(link);
            
//             showNotification('Orders data exported successfully!', 'success');
//         }

//         function showNotification(message, type = 'success') {
//             const notification = document.createElement('div');
//             const colors = {
//                 success: 'linear-gradient(135deg, var(--light-gray), var(--medium-gray))',
//                 error: 'linear-gradient(135deg, var(--dark-brown), #3a2f2f)',
//                 info: 'linear-gradient(135deg, var(--medium-gray), var(--dark-brown))'
//             };
            
//             const textColors = {
//                 success: 'var(--black)',
//                 error: 'var(--light-gray)',
//                 info: 'var(--light-gray)'
//             };
            
//             notification.style.cssText = `
//                 position: fixed;
//                 top: 120px;
//                 right: 30px;
//                 background: ${colors[type]};
//                 color: ${textColors[type]};
//                 padding: 20px 28px;
//                 border-radius: 16px;
//                 box-shadow: 
//                     0 20px 40px rgba(0, 0, 0, 0.4),
//                     0 0 60px rgba(152, 134, 134, 0.4);
//                 z-index: 1100;
//                 font-weight: 600;
//                 max-width: 350px;
//                 animation: slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1);
//                 border: 1px solid rgba(209, 208, 208, 0.2);
//                 backdrop-filter: blur(10px);
//             `;
//             notification.textContent = message;
            
//             const style = document.createElement('style');
//             style.textContent = `
//                 @keyframes slideInRight {
//                     from {
//                         transform: translateX(100%) scale(0.8);
//                         opacity: 0;
//                     }
//                     to {
//                         transform: translateX(0) scale(1);
//                         opacity: 1;
//                     }
//                 }
//             `;
//             document.head.appendChild(style);
            
//             document.body.appendChild(notification);
            
//             setTimeout(() => {
//                 notification.style.animation = 'slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) reverse';
//                 setTimeout(() => {
//                     notification.remove();
//                     style.remove();
//                 }, 600);
//             }, 5000);
//         }

//         // Close modal when clicking outside
//         document.getElementById('qrModal').addEventListener('click', function(e) {
//             if (e.target === this) {
//                 closeModal();
//             }
//         });

//         // Keyboard shortcuts
//         document.addEventListener('keydown', function(e) {
//             if (e.key === 'Escape') {
//                 closeModal();
//             }
//         });
   
   
//  }