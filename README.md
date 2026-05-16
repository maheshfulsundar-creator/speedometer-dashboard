# 🚀 Real-Time Speedometer Dashboard

A production-style real-time dashboard built using:

- React + Vite
- Node.js + Express
- PostgreSQL
- WebSocket
- Recharts

The application simulates sensor speed data, stores it in PostgreSQL, streams updates in real-time using WebSockets, and visualizes live speed using animated speedometers and charts.

---

# 📌 Features

## ✅ Real-Time Speed Updates
- Live sensor simulation
- Updates every 1 second
- WebSocket-based streaming

## ✅ PostgreSQL Integration
- Stores historical speed data
- Separate overspeed alert database/table

## ✅ Live Dashboard
- Animated speedometer
- Needle physics
- Tesla-style UI
- Curved labels
- Glowing tick animations

## ✅ Overspeed Alert System
- Detects speed > 100 km/h
- Toast notifications
- Separate alert history

## ✅ Charts & Analytics
- Real-time speed graph
- Overspeed history graph
- Time-series visualization

---

# 🏗️ Architecture

```text
Sensor Simulator
       ↓
 Node.js Backend (Express + WebSocket)
       ↓
 PostgreSQL Database
       ↓
 REST APIs + WebSocket Streaming
       ↓
 React Dashboard (Vite)
