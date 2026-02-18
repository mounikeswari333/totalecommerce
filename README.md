# MERN Ecommerce (NovaCart)

Beginner-friendly full stack MERN ecommerce app with auth, admin panel, wishlist, and modern UI.

## Folder Structure

mern-ecommerce/
backend/
config/
cloudinary.js
db.js
controllers/
middleware/
adminMiddleware.js
authMiddleware.js
models/
routes/
uploads/
server.js
.env.example
frontend/
public/
src/
assets/
components/
context/
hooks/
pages/
admin/
services/
styles/
App.js
main.jsx
.env.example

## Backend Setup

1. Open a terminal and move into backend:
   - `cd mern-ecommerce/backend`
2. Install packages:
   - `npm install`
3. Create `.env` using `.env.example` as a guide.
4. Start the server:
   - `npm run dev`

## Frontend Setup

1. Open a new terminal and move into frontend:
   - `cd mern-ecommerce/frontend`
2. Install packages:
   - `npm install`
3. Create `.env` using `.env.example` as a guide.
4. Start the app:
   - `npm run dev`

## Environment Variables

Backend (.env):

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CLIENT_URL`

Frontend (.env):

- `VITE_API_URL`

## Admin Access

To make an admin, register a user and then update their role in MongoDB:

- `role: "admin"`

## Notes

- Image upload uses Cloudinary via `multer` memory storage.
- Cart, wishlist, and orders are stored in MongoDB.
- Payment is a fake simulation for demo purposes.
