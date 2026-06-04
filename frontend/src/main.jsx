import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// 1. User Website Structure(client)
// client /
// │
// ├── public /
// │
// ├── src /
// │   │
// │   ├── assets /
// │   │   ├── images /
// │   │   ├── icons /
// │   │   ├── banners /
// │   │   └── videos /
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
// │   │   │   ├── Input.jsx
// │   │   │   └── EmptyState.jsx
// │   │   │
// │   │   ├── layout /
// │   │   │   ├── Navbar.jsx
// │   │   │   ├── Footer.jsx
// │   │   │   ├── MobileMenu.jsx
// │   │   │   └── Topbar.jsx
// │   │   │
// │   │   ├── home /
// │   │   │   ├── HeroBanner.jsx
// │   │   │   ├── CategorySection.jsx
// │   │   │   ├── FeaturedProducts.jsx
// │   │   │   └── OfferBanner.jsx
// │   │   │
// │   │   ├── product /
// │   │   │   ├── ProductCard.jsx
// │   │   │   ├── ProductGrid.jsx
// │   │   │   ├── ProductFilter.jsx
// │   │   │   ├── ProductSort.jsx
// │   │   │   ├── ProductImageGallery.jsx
// │   │   │   ├── ProductReview.jsx
// │   │   │   └── RelatedProducts.jsx
// │   │   │
// │   │   ├── cart /
// │   │   │   ├── CartItem.jsx
// │   │   │   ├── CartSummary.jsx
// │   │   │   └── CouponBox.jsx
// │   │   │
// │   │   ├── wishlist /
// │   │   │   └── WishlistItem.jsx
// │   │   │
// │   │   ├── checkout /
// │   │   │   ├── AddressForm.jsx
// │   │   │   ├── PaymentMethod.jsx
// │   │   │   └── OrderSummary.jsx
// │   │   │
// │   │   └── user /
// │   │       ├── LoginForm.jsx
// │   │       ├── RegisterForm.jsx
// │   │       ├── ForgotPasswordForm.jsx
// │   │       └── ProfileSidebar.jsx
// │   │
// │   ├── features / --> Redux Toolkit
// │   │   │
// │   │   ├── auth /
// │   │   │   ├── authSlice.js
// │   │   │   └── authAPI.js
// │   │   │
// │   │   ├── products /
// │   │   │   ├── productSlice.js
// │   │   │   └── productAPI.js
// │   │   │
// │   │   ├── cart /
// │   │   │   ├── cartSlice.js
// │   │   │   └── cartAPI.js
// │   │   │
// │   │   ├── wishlist /
// │   │   │   ├── wishlistSlice.js
// │   │   │   └── wishlistAPI.js
// │   │   │
// │   │   └── orders /
// │   │       ├── orderSlice.js
// │   │       └── orderAPI.js
// │   │
// │   ├── hooks /
// │   │   ├── useAuth.js
// │   │   ├── useCart.js
// │   │   └── useWishlist.js
// │   │
// │   ├── layouts /
// │   │   └── MainLayout.jsx
// │   │
// │   ├── pages /
// │   │   │
// │   │   ├── Home.jsx
// │   │   ├── Shop.jsx
// │   │   ├── ProductDetails.jsx
// │   │   ├── Cart.jsx
// │   │   ├── Wishlist.jsx
// │   │   ├── Checkout.jsx
// │   │   ├── Orders.jsx
// │   │   ├── Profile.jsx
// │   │   ├── Login.jsx
// │   │   ├── Register.jsx
// │   │   ├── ForgotPassword.jsx
// │   │   └── NotFound.jsx
// │   │
// │   ├── routes /
// │   │   ├── AppRoutes.jsx
// │   │   └── ProtectedRoutes.jsx
// │   │
// │   ├── services /
// │   │   ├── axiosInstance.js
// │   │   └── apiEndpoints.js
// │   │
// │   ├── utils /
// │   │   ├── formatPrice.js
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