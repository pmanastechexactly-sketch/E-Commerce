import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// 2. Admin Dashboard Structure
// admin /
// │
// ├── public /
// │
// ├── src /
// │   │
// │   ├── assets /
// │   │   ├── images /
// │   │   ├── icons /
// │   │   └── charts /
// │   │
// │   ├── app /
// │   │   └── store.js
// │   │
// │   ├── components /
// │   │   │
// │   │   ├── common /
// │   │   │   ├── Button.jsx
// │   │   │   ├── Loader.jsx
// │   │   │   ├── Modal.jsx
// │   │   │   ├── Table.jsx
// │   │   │   └── SearchInput.jsx
// │   │   │
// │   │   ├── layout /
// │   │   │   ├── Sidebar.jsx
// │   │   │   ├── Topbar.jsx
// │   │   │   ├── Header.jsx
// │   │   │   └── AdminLayout.jsx
// │   │   │
// │   │   ├── dashboard /
// │   │   │   ├── DashboardCard.jsx
// │   │   │   ├── RevenueChart.jsx
// │   │   │   ├── SalesChart.jsx
// │   │   │   └── RecentOrders.jsx
// │   │   │
// │   │   ├── products /
// │   │   │   ├── ProductTable.jsx
// │   │   │   ├── AddProductForm.jsx
// │   │   │   ├── EditProductForm.jsx
// │   │   │   ├── ProductImageUpload.jsx
// │   │   │   └── ProductFilter.jsx
// │   │   │
// │   │   ├── orders /
// │   │   │   ├── OrderTable.jsx
// │   │   │   ├── OrderDetails.jsx
// │   │   │   └── OrderStatusUpdate.jsx
// │   │   │
// │   │   ├── users /
// │   │   │   ├── UserTable.jsx
// │   │   │   └── UserDetails.jsx
// │   │   │
// │   │   └── categories /
// │   │       ├── CategoryTable.jsx
// │   │       └── AddCategoryForm.jsx
// │   │
// │   ├── features /
// │   │   │
// │   │   ├── auth /
// │   │   │   ├── authSlice.js
// │   │   │   └── authAPI.js
// │   │   │
// │   │   ├── dashboard /
// │   │   │   ├── dashboardSlice.js
// │   │   │   └── dashboardAPI.js
// │   │   │
// │   │   ├── products /
// │   │   │   ├── productSlice.js
// │   │   │   └── productAPI.js
// │   │   │
// │   │   ├── orders /
// │   │   │   ├── orderSlice.js
// │   │   │   └── orderAPI.js
// │   │   │
// │   │   ├── users /
// │   │   │   ├── userSlice.js
// │   │   │   └── userAPI.js
// │   │   │
// │   │   └── categories /
// │   │       ├── categorySlice.js
// │   │       └── categoryAPI.js
// │   │
// │   ├── hooks /
// │   │   ├── useAuth.js
// │   │   └── useDashboard.js
// │   │
// │   ├── layouts /
// │   │   └── AdminLayout.jsx
// │   │
// │   ├── pages /
// │   │   │
// │   │   ├── Login.jsx
// │   │   ├── Dashboard.jsx
// │   │   ├── Products.jsx
// │   │   ├── AddProduct.jsx
// │   │   ├── EditProduct.jsx
// │   │   ├── Orders.jsx
// │   │   ├── Users.jsx
// │   │   ├── Categories.jsx
// │   │   └── NotFound.jsx
// │   │
// │   ├── routes /
// │   │   ├── AdminRoutes.jsx
// │   │   └── ProtectedRoutes.jsx
// │   │
// │   ├── services /
// │   │   ├── axiosInstance.js
// │   │   └── apiEndpoints.js
// │   │
// │   ├── utils /
// │   │   ├── helper.js
// │   │   └── constants.js
// │   │
// │   ├── styles /
// │   │   └── global.css
// │   │
// │   ├── App.jsx
// │   └── main.jsx
// │
// ├── package.json
// ├── vite.config.js
// └── tailwind.config.js