\# E-commerce Backend API\
\
A RESTful E-commerce Backend built using \*\*Node.js, Express.js, TypeScript, and MySQL\*\*. This project provides APIs for user authentication, product and category management, shopping cart, address management, order processing, order tracking, and Razorpay payment integration.\
\
\---\
\
\## Table of Contents\
\
\- [Overview]\(#overview)\
\- [Features]\(#features)\
\- [Tech Stack]\(#tech-stack)\
\- [Project Structure]\(#project-structure)\
\- [Installation]\(#installation)\
\- [Environment Variables]\(#environment-variables)\
\- [Database Structure]\(#database-structure)\
\- [API Documentation]\(#api-documentation)\
\- [Authentication]\(#authentication)\
\- [Payment Integration]\(#payment-integration)\
\- [Error Handling]\(#error-handling)\
\- [Security]\(#security)\
\- [Future Improvements]\(#future-improvements)\
\
\---\
\
\## Overview\
\
This project is a backend REST API for an e-commerce application.\
\
It provides functionality for customers to browse products, manage shopping carts, save delivery addresses, place orders, track shipments, and make payments.\
\
The backend uses MySQL for data storage, JWT for authentication, Cloudinary for image uploads, and Razorpay for payment processing.\
\
\## Features\
\
\### 1. Authentication & Authorization\
\- User registration\
\- User login\
\- JWT-based authentication\
\- HTTP-only cookie authentication\
\- User logout\
\- Protected routes\
\- Role-based access for admin operations\
\
\### 2. Category Management\
\- Create categories\
\- Get all categories\
\- Get category by ID\
\- Update categories\
\- Delete categories\
\- Category image upload using Cloudinary\
\
\### 3. Product Management\
\- Create products\
\- Get all products\
\- Get product by ID\
\- Update products\
\- Soft delete products\
\- Hard delete products\
\- Product image management\
\- Category-based product association\
\- Product stock and pricing management\
\
\### 4. Shopping Cart\
\- Add products to cart\
\- Get cart details\
\- Update product quantity\
\- Remove individual cart items\
\- Clear entire cart\
\- Calculate item subtotal and cart total\
\
\### 5. Address Management\
\- Add delivery addresses\
\- Get all saved addresses\
\- Get address by ID\
\- Update address\
\- Delete address\
\- Set default delivery address\
\- Automatically set the first address as default\
\
\### 6. Order Management\
\- Create orders from cart items\
\- Validate product availability and stock\
\- Generate unique order numbers\
\- Save delivery address snapshots\
\- Save product details in order items\
\- Get customer orders\
\- Get order details\
\- Admin order listing\
\- Update order status\
\- Cancel eligible orders\
\- Clear cart after successful order creation\
\
\### 7. Order Tracking\
\- Add order tracking updates\
\- Get customer tracking history\
\- Get admin tracking history\
\- Delete tracking entries\
\- Track order status changes with timestamps and locations\
\
\### 8. Payment Integration\
\- Razorpay Test Mode integration\
\- Create Razorpay payment orders\
\- Store payment records\
\- Verify payment signatures\
\- Fetch payment status from Razorpay\
\- Handle captured, authorized, and failed payment states\
\
\---\
\
\## Tech Stack\
\
\| Technology | Purpose |\
\|---|---|\
\| Node.js | JavaScript runtime |\
\| Express.js | Backend framework |\
\| TypeScript | Type safety |\
\| MySQL / TiDB Cloud | Database |\
\| mysql2 | MySQL database connection |\
\| JWT | Authentication |\
\| bcrypt | Password hashing |\
\| cookie-parser | Cookie handling |\
\| Cloudinary | Image storage |\
\| Multer | File uploads |\
\| Razorpay | Payment gateway |\
\| dotenv | Environment configuration |\
\
\---\
\
\## Project Structure\
\
\`\`\`text\
ecommerce-backend/\
│\
├── src/\
│   ├── config/\
│   │   ├── DB.ts\
│   │   ├── cloudinary.ts\
│   │   └── razorpay.ts\
│   │\
│   ├── controllers/\
│   │   ├── auth.controller.ts\
│   │   ├── category.controller.ts\
│   │   ├── product.controller.ts\
│   │   ├── cart.controller.ts\
│   │   ├── address.controller.ts\
│   │   ├── order.controller.ts\
│   │   ├── tracking.controller.ts\
│   │   └── payment.controller.ts\
│   │\
│   ├── services/\
│   │   ├── auth.service.ts\
│   │   ├── category.service.ts\
│   │   ├── product.service.ts\
│   │   ├── cart.service.ts\
│   │   ├── address.service.ts\
│   │   ├── order.service.ts\
│   │   ├── tracking.service.ts\
│   │   └── payment.service.ts\
│   │\
│   ├── routes/\
│   │   ├── auth.routes.ts\
│   │   ├── category.routes.ts\
│   │   ├── product.routes.ts\
│   │   ├── cart.routes.ts\
│   │   ├── address.routes.ts\
│   │   ├── order.routes.ts\
│   │   ├── tracking.routes.ts\
│   │   └── payment.routes.ts\
│   │\
│   ├── middlewares/\
│   │   └── auth.middleware.ts\
│   │\
│   ├── types/\
│   │   ├── order.types.ts\
│   │   ├── tracking.types.ts\
│   │   └── payment.types.ts\
│   │\
│   └── app.ts\
│\
├── server.ts\
├── .env\
├── .env.example\
├── .gitignore\
├── package.json\
├── tsconfig.json\
└── README.md\
\`\`\`\
\
\*Adjust filenames to match your actual project structure.\*\
\
\---\
\
\## Installation\
\
\### Prerequisites\
\
Make sure you have installed:\
\
\- Node.js\
\- npm\
\- MySQL or TiDB Cloud\
\- Git\
\
\### 1. Clone Repository\
\
\`\`\`bash\
git clone \<your-repository-url>\
\`\`\`\
\
\### 2. Navigate to Project\
\
\`\`\`bash\
cd ecommerce-backend\
\`\`\`\
\
\### 3. Install Dependencies\
\
\`\`\`bash\
npm install\
\`\`\`\
\
\### 4. Configure Environment Variables\
\
Create a \`.env\` file in the root directory.\
\
\`\`\`env\
PORT=5000\
\
\# Database\
DB_HOST=localhost\
DB_USER=root\
DB_PASSWORD=your_database_password\
DB_NAME=ecommerce\
\
\# JWT\
JWT_SECRET=your_jwt_secret\
\
\# Cloudinary\
CLOUDINARY_CLOUD_NAME=your_cloud_name\
CLOUDINARY_API_KEY=your_api_key\
CLOUDINARY_API_SECRET=your_api_secret\
\
\# Razorpay Test Credentials\
RAZORPAY_KEY_ID=your_test_key_id\
RAZORPAY_KEY_SECRET=your_test_key_secret\
\`\`\`\
\
Use the actual variable names configured in your application.\
\
\### 5. Start Development Server\
\
\`\`\`bash\
npm run dev\
\`\`\`\
\
The server will run at:\
\
\`\`\`text\
http\://localhost:5000\
\`\`\`\
\
\---\
\
\## Database Structure\
\
The project uses a relational MySQL database.\
\
\### Main Tables\
\
\| Table | Description |\
\|---|---|\
\| users | Stores customer and admin details |\
\| categories | Stores product categories |\
\| products | Stores product information |\
\| product_images | Stores product image references |\
\| carts | Stores customer shopping carts |\
\| cart_items | Stores products added to carts |\
\| addresses | Stores customer delivery addresses |\
\| orders | Stores order information |\
\| order_items | Stores purchased product snapshots |\
\| order_tracking | Stores order tracking history |\
\| payments | Stores payment transaction records |\
\
\### Database Relationships\
\
\- One user can have one cart.\
\- One cart can contain multiple cart items.\
\- One category can contain multiple products.\
\- One product can have multiple images.\
\- One user can save multiple addresses.\
\- One user can place multiple orders.\
\- One order can contain multiple order items.\
\- One order can have multiple tracking records.\
\- One order can have multiple payment attempts.\
\
\---\
\
\## API Documentation\
\
Base URL:\
\
\`\`\`text\
http\://localhost:5000/api\
\`\`\`\
\
\### Authentication APIs\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/auth/register\` | Register user |\
\| POST | \`/auth/login\` | Login user |\
\| POST | \`/auth/logout\` | Logout user |\
\
\### Category APIs\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/categories\` | Create category |\
\| GET | \`/categories\` | Get all categories |\
\| GET | \`/categories/:id\` | Get category by ID |\
\| PUT | \`/categories/:id\` | Update category |\
\| DELETE | \`/categories/:id\` | Delete category |\
\
\### Product APIs\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/products\` | Create product |\
\| GET | \`/products\` | Get all products |\
\| GET | \`/products/:id\` | Get product by ID |\
\| PUT | \`/products/:id\` | Update product |\
\| PATCH | \`/products/:id\` | Soft delete product |\
\| DELETE | \`/products/:id\` | Hard delete product |\
\
\### Cart APIs\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/cart\` | Add product to cart |\
\| GET | \`/cart\` | Get customer cart |\
\| PUT | \`/cart/:id\` | Update cart item |\
\| DELETE | \`/cart/:id\` | Remove cart item |\
\| DELETE | \`/cart\` | Clear cart |\
\
\### Address APIs\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/addresses\` | Create address |\
\| GET | \`/addresses\` | Get all addresses |\
\| GET | \`/addresses/:id\` | Get address by ID |\
\| PUT | \`/addresses/:id\` | Update address |\
\| DELETE | \`/addresses/:id\` | Delete address |\
\| PATCH | \`/addresses/:id/default\` | Set default address |\
\
\### Order APIs\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/orders\` | Create order |\
\| GET | \`/orders\` | Get customer orders |\
\| GET | \`/orders/:id\` | Get order details |\
\| DELETE | \`/orders/:id\` | Cancel order |\
\| GET | \`/admin/orders\` | Get all orders |\
\| PATCH | \`/admin/orders/:id/status\` | Update order status |\
\
\### Order Tracking APIs\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/admin/orders/:id/tracking\` | Add tracking update |\
\| GET | \`/orders/:id/tracking\` | Get customer tracking history |\
\| GET | \`/admin/orders/:id/tracking\` | Get admin tracking history |\
\| DELETE | \`/admin/orders/:id/tracking/:trackingId\` | Delete tracking entry |\
\
\### Payment APIs\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/payments/create-order\` | Create Razorpay order |\
\| POST | \`/payments/verify\` | Verify payment |\
\
\*API paths should be checked against the actual route definitions before publishing.\*\
\
\---\
\
\## Authentication\
\
The application uses JWT-based authentication.\
\
\- User logs in using credentials.\
\- Backend generates a JWT token.\
\- Token is stored in an HTTP-only cookie.\
\- Protected APIs validate the token through authentication middleware.\
\- Admin APIs use role-based authorization.\
\
For authenticated requests, make sure cookies are included.\
\
\---\
\
\## Payment Integration\
\
The project integrates Razorpay in \*\*Test Mode\*\* for development and practice.\
\
\### Payment Flow\
\
1\. Customer creates an order.\
2\. Frontend requests a Razorpay order from the backend.\
3\. Backend calculates the amount using the saved order total.\
4\. Backend creates a Razorpay order.\
5\. React frontend opens Razorpay Checkout.\
6\. Customer completes the test payment.\
7\. Frontend sends payment details to the backend.\
8\. Backend verifies the payment signature.\
9\. Backend fetches the actual payment status from Razorpay.\
10\. Order is marked as paid only after payment capture is confirmed.\
\
\### Razorpay Test Credentials\
\
Generate test credentials from your Razorpay Dashboard.\
\
Official documentation:\
\
https\://razorpay.com/docs/payments/server-integration/nodejs/integration-steps/\
\
\*\*Important:\*\* Never expose the Razorpay Secret Key in frontend code or commit it to GitHub.\
\
\---\
\
\## Error Handling\
\
The API returns appropriate HTTP status codes.\
\
\| Status Code | Meaning |\
\|---|---|\
\| 200 | Request successful |\
\| 201 | Resource created |\
\| 400 | Bad request |\
\| 401 | Unauthorized |\
\| 403 | Forbidden |\
\| 404 | Resource not found |\
\| 500 | Internal server error |\
\
\---\
\
\## Security\
\
\- Password hashing\
\- JWT authentication\
\- HTTP-only cookies\
\- Role-based authorization\
\- Environment-based secrets\
\- Server-side payment verification\
\- User ownership checks for protected resources\
\- Database transactions for critical operations\
\
\---\
\
\## Future Improvements\
\
\- Product search and filtering\
\- Product reviews and ratings\
\- Wishlist functionality\
\- Coupon and discount management\
\- Inventory management\
\- Automated payment webhooks\
\- Email and order notifications\
\- Shipping provider integration\
\- API documentation with Swagger\
\- Pagination and sorting\
\- Automated testing\
\
\---\
\
\## Development Status\
\
\| Module | Status |\
\|---|---|\
\| Authentication | Implemented |\
\| Categories | Implemented |\
\| Products | Implemented |\
\| Shopping Cart | Implemented |\
\| Address Management | Implemented |\
\| Order Management | Implemented |\
\| Order Tracking | Implemented |\
\| Razorpay Integration | In Progress |\
\
\---\
\
\## Author\
\
\*\*Yogesh Patel\*\*\
\
Backend Developer\
\
\---\
\
\## License\
\
This project is developed for learning and practice purposes.\
\
