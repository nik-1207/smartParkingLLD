**** Parking Lot Management Backend ****

A scalable, real-time backend service for managing parking lots, built with TypeScript, Express, and Socket.IO. Designed for extensibility, reliability, and API-driven integration.

Table of Contents
Project Overview

Features

Getting Started

API Endpoints

Directory Structure

Technology Stack

Contributing

License

Project Overview
This backend system manages multiple parking floors, provides real-time spot updates, and handles check-in/checkout operations for motorcycles, cars, and buses. It uses object-oriented principles for vehicles and floors and enforces secure API access with API-key authentication.​

Features
Multi-floor parking management

Real-time spot availability via Socket.IO

API endpoints for vehicle check-in/checkout

Pluggable fee calculation

Secure access using API keys

Extensible architecture with TypeScript classes

Getting Started
Prerequisites
Node.js (v16+)

TypeScript (v4+)

npm/yarn

Socket.IO

Installation
Clone the repository:

text
git clone <your-repo-url>
cd <project-folder>
Install dependencies:

text
npm install
Configure environment variables:

Create a .env file based on .env.example

Set API_KEY and PORT as needed

Start the server:

text
npm run build
npm start
# or for development
npm run dev
API Endpoints
Check-In
POST /api/parking/checkin

Request JSON: { "licensePlate": "ABC123", "vehicleType": "car" }

Response: Returns parking ticket details or error

Checkout
POST /api/parking/checkout

Request JSON: { "ticketId": "<ticket_id>" }

Response: Returns calculated fee or error

Authentication
All API requests require a valid x-api-key header.


Technology Stack
TypeScript
Express.js
Socket.IO
Node.js

