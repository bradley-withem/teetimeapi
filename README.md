# Tee Time Booking API

A RESTful backend API for booking golf tee times. This system allows users to browse golf courses, view available tee times, and make reservations. Admins can manage courses and tee times.

---

## Features

- JWT Authentication (Register / Login)
- Role-Based Access Control (Player & Admin)
- Golf Course Management
- Tee Time Scheduling
- Booking System
- Secure password hashing (bcrypt)
- RESTful API structure

---

## User Roles

### Player
- Register and log in
- View golf courses
- View available tee times
- Create and cancel bookings
- View own booking history

### Admin
- Create, update, and delete golf courses
- Create and manage tee times
- View all bookings in the system

---

## Authentication

This API uses JWT authentication.

### How it works:
1. Register a user
2. Login to receive a token
3. Add token to request headers:
