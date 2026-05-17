import { useState } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
} from 'firebase/firestore';

// ================= FIREBASE CONFIG =================
// Create Firebase project:
// https://console.firebase.google.com
//
// Enable Firestore Database:
// Build > Firestore Database > Create Database
//
// Replace values below with your Firebase project config.

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAkEiuyc6M4JwPuR1mVErATrWiA_jWMPmc",
  authDomain: "viralbyte-36cbc.firebaseapp.com",
  projectId: "viralbyte-36cbc",
  storageBucket: "viralbyte-36cbc.firebasestorage.app",
  messagingSenderId: "843845647083",
  appId: "1:843845647083:web:e3c4a7eddd629cdf445cae",
  measurementId: "G-7ZMTZMJMV4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ================= FIRESTORE COLLECTION =================
// Collection Name: orders
//
// Stored Data Example:
// {
//   service: 'TikTok Followers',
//   username: '@viraluser',
//   quantity: '1000',
//   email: 'user@gmail.com',
//   createdAt: Date
// }
// =======================================================

/*
======================== VIRALBYTE FULL SETUP GUIDE ========================

STEP 1 — CREATE REACT PROJECT

Open terminal:

npm create vite@latest viralbyte
cd viralbyte
npm install

STEP 2 — INSTALL REQUIRED PACKAGES

npm install firebase

STEP 3 — REPLACE src/App.jsx WITH THIS FILE

Delete old App.jsx code and paste this complete code.

STEP 4 — CREATE FIREBASE PROJECT

1. Open:
   https://console.firebase.google.com

2. Click Create Project
3. Project Name: viralbyte
4. Continue → Create

STEP 5 — ENABLE FIRESTORE DATABASE

1. Build → Firestore Database
2. Create Database
3. Start in test mode
4. Enable

STEP 6 — GET FIREBASE CONFIG

1. Project Settings ⚙️
2. Scroll to "Your Apps"
3. Click Web Icon </>
4. Register App
5. Copy Firebase Config
6. Paste into firebaseConfig below

STEP 7 — RUN WEBSITE

npm run dev

Your website will open.

STEP 8 — DEPLOY FREE ONLINE HOSTING

1. Create GitHub account:
   https://github.com

2. Upload project:

git init
git add .
git commit -m "viralbyte"
git branch -M main
git remote add origin YOUR_GITHUB_REPO
git push -u origin main

STEP 9 — DEPLOY ON VERCEL

1. Open:
   https://vercel.com

2. Login with GitHub
3. Click New Project
4. Import viralbyte repo
5. Click Deploy

DONE.

FREE DOMAIN EXAMPLE:
viralbyte.vercel.app

OPTIONAL FREE CUSTOM DOMAIN:
https://www.freenom.com

==========================================================================
*/

export default function ViralByte() {
  // Firebase Connected Successfully
  const [service, setService] = useState('TikTok Followers');
  const [username, setUsername] = useState('');
  const [quantity, setQuantity] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [adminLoading, setAdminLoading] = useState(false);

  const loadOrders = async () => {
    try {
      setAdminLoading(true);

      const querySnapshot = await getDocs(collection(db, 'orders'));

      const ordersData = [];

      querySnapshot.forEach((doc) => {
        ordersData.push({ id: doc.id, ...doc.data() });
      });

      setOrders(ordersData);
      setAdminOpen(true);
    } catch (error) {
      console.error(error);
      alert('Failed to load admin panel');
    } finally {
      setAdminLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await addDoc(collection(db, 'orders'), {
        service,
        username,
        quantity,
        email,
        createdAt: new Date(),
      });

      setSuccess(true);
      setUsername('');
      setQuantity('');
      setEmail('');
    } catch (error) {
      console.error(error);
      alert('Failed to submit order');
    } finally {
      setLoading(false);
    }
  };
  const services = [
    {
      title: 'TikTok Followers',
      price: '1000 PKR / 1K',
      icon: '👥',
    },
    {
      title: 'TikTok Likes',
      price: '500 PKR / 1K',
      icon: '❤️',
    },
    {
      title: 'TikTok Views',
      price: '300 PKR / 10K',
      icon: '▶️',
    },
    {
      title: 'TikTok Comments',
      price: '700 PKR / 100',
      icon: '💬',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 bg-black/90 sticky top-0 z-50">
        <h1 className="text-3xl font-bold tracking-widest text-green-400">
          VIRALBYTE
        </h1>

        <div className="space-x-6 text-sm md:text-base flex items-center">
          <a href="#services" className="hover:text-green-400 transition">
            Services
          </a>
          <a href="#order" className="hover:text-green-400 transition">
            Order
          </a>
          <a href="#contact" className="hover:text-green-400 transition">
            Contact
          </a>

          <button
            onClick={loadOrders}
            className="bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded-xl font-semibold transition"
          >
            {adminLoading ? 'Loading...' : 'Admin Panel'}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">
        <div className="bg-green-500/10 border border-green-500 rounded-3xl px-4 py-2 mb-6 text-green-400 text-sm">
          #1 TikTok Growth Platform
        </div>

        <h2 className="text-5xl md:text-7xl font-extrabold leading-tight max-w-4xl">
          Boost Your <span className="text-green-400">TikTok</span>
          <br /> Presence Instantly
        </h2>

        <p className="mt-6 text-gray-400 max-w-2xl text-lg">
          Buy TikTok followers, likes, comments and views with fast delivery.
          Simple dashboard with secure order system.
        </p>

        <div className="mt-10 flex gap-4 flex-wrap justify-center">
          <a
            href="#order"
            className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-2xl transition"
          >
            Start Order
          </a>

          <a
            href="#services"
            className="border border-gray-700 hover:border-green-400 px-8 py-4 rounded-2xl transition"
          >
            View Services
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 md:px-20 py-20">
        <h3 className="text-4xl font-bold text-center mb-14">
          Our Services
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#0f0f0f] border border-gray-800 hover:border-green-400 transition rounded-3xl p-8 shadow-xl"
            >
              <div className="text-5xl mb-5">{service.icon}</div>

              <h4 className="text-2xl font-bold mb-3">{service.title}</h4>

              <p className="text-gray-400 mb-6">
                High quality service with quick delivery.
              </p>

              <div className="text-green-400 font-semibold text-lg">
                {service.price}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Order Form */}
      <section id="order" className="px-6 md:px-20 py-20">
        <div className="max-w-3xl mx-auto bg-[#0f0f0f] border border-gray-800 rounded-3xl p-10 shadow-2xl">
          <h3 className="text-4xl font-bold mb-8 text-center">
            Place Your Order
          </h3>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-gray-300">Select Service</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-green-400"
              >
                <option>TikTok Followers</option>
                <option>TikTok Likes</option>
                <option>TikTok Views</option>
                <option>TikTok Comments</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-gray-300">
                TikTok Username
              </label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                placeholder="@username"
                className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-green-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">Quantity</label>
              <input
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                type="number"
                placeholder="1000"
                className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-green-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="example@gmail.com"
                className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-green-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-2xl transition text-lg"
            >
              {loading ? 'Submitting...' : 'Submit Order'}
            </button>
          {success && (
              <div className="bg-green-500/10 border border-green-500 text-green-400 rounded-xl px-4 py-3 text-center">
                Order submitted successfully.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Admin Panel */}
      {adminOpen && (
        <section className="px-6 md:px-20 py-10">
          <div className="bg-[#0f0f0f] border border-green-500 rounded-3xl p-8 shadow-2xl overflow-x-auto">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-4xl font-bold text-green-400">
                Admin Dashboard
              </h3>

              <button
                onClick={() => setAdminOpen(false)}
                className="bg-red-500 hover:bg-red-400 text-black px-4 py-2 rounded-xl font-semibold"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-black border border-gray-800 rounded-2xl p-6">
                <h4 className="text-gray-400 mb-2">Total Orders</h4>
                <div className="text-4xl font-bold text-green-400">
                  {orders.length}
                </div>
              </div>

              <div className="bg-black border border-gray-800 rounded-2xl p-6">
                <h4 className="text-gray-400 mb-2">Website Status</h4>
                <div className="text-4xl font-bold text-green-400">
                  ONLINE
                </div>
              </div>

              <div className="bg-black border border-gray-800 rounded-2xl p-6">
                <h4 className="text-gray-400 mb-2">Platform</h4>
                <div className="text-4xl font-bold text-green-400">
                  TikTok
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-800 rounded-2xl overflow-hidden">
                <thead>
                  <tr className="bg-black text-green-400">
                    <th className="p-4 text-left">Service</th>
                    <th className="p-4 text-left">Username</th>
                    <th className="p-4 text-left">Quantity</th>
                    <th className="p-4 text-left">Email</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order, index) => (
                    <tr
                      key={index}
                      className="border-t border-gray-800 hover:bg-black/60"
                    >
                      <td className="p-4">{order.service}</td>
                      <td className="p-4">{order.username}</td>
                      <td className="p-4">{order.quantity}</td>
                      <td className="p-4">{order.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="px-6 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-[#0f0f0f] rounded-3xl p-10 border border-gray-800">
            <h4 className="text-5xl font-bold text-green-400">50K+</h4>
            <p className="text-gray-400 mt-3">Orders Completed</p>
          </div>

          <div className="bg-[#0f0f0f] rounded-3xl p-10 border border-gray-800">
            <h4 className="text-5xl font-bold text-green-400">24/7</h4>
            <p className="text-gray-400 mt-3">Customer Support</p>
          </div>

          <div className="bg-[#0f0f0f] rounded-3xl p-10 border border-gray-800">
            <h4 className="text-5xl font-bold text-green-400">100%</h4>
            <p className="text-gray-400 mt-3">Secure Checkout</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-gray-800 py-10 text-center text-gray-500"
      >
        <h4 className="text-2xl font-bold text-green-400 mb-4">
          VIRALBYTE
        </h4>

        <p>Fast TikTok Growth Services Platform</p>

        <div className="mt-4">
          Contact: support@viralbyte.com
        </div>

        <div className="mt-6 text-sm text-green-400">
          Firebase Database Connected
        </div>
      </footer>
    </div>
  );
}
