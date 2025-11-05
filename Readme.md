

# 🚗 Parking Lot Management Backend

A scalable, real-time backend service for managing parking lots, built with TypeScript, Express, and Socket.IO.

## Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Directory Structure](#directory-structure)
- [Getting Started](#getting-started)
- [API Endpoints & Examples](#api-endpoints--examples)
- [Workflows](#workflows)
- [Technology Stack](#technology-stack)
- [Contributing](#contributing)
- [License](#license)

## Project Overview
This backend system manages multiple parking floors, provides real-time spot updates, and handles check-in/checkout operations for motorcycles, cars, and buses. It uses object-oriented principles for vehicles and floors and enforces secure API access with API-key authentication.

## Features
- Multi-floor parking management
- Real-time spot availability via Socket.IO
- API endpoints for vehicle check-in/checkout
- Pluggable fee calculation
- Secure access using API keys
- Extensible architecture with TypeScript classes

## Directory Structure
```
smartParkingLLD/
├── src/
│   ├── app.ts                # Express app entry point
│   ├── config/
│   │   └── socket.ts         # Socket.IO setup
│   ├── controllers/
│   │   └── vehicleCheckin.ts # Check-in/checkout logic
│   ├── models/
│   │   ├── ParkingFloor.ts   # Floor logic
│   │   ├── ParkingLot.ts     # Lot logic
│   │   ├── ParkingSpot.ts    # Spot logic
│   │   ├── ParkingTicket.ts  # Ticket logic
│   │   └── Vehicle.ts        # Vehicle classes
│   ├── routes/
│   │   └── parkingRoutes.ts  # API routes
│   ├── services/
│   │   ├── createParkingSpots.ts # Spot creation utility
│   │   ├── FeeCalculator.ts      # Fee calculation
│   │   └── ParkingService.ts     # Main parking logic
├── package.json
├── tsconfig.json
├── .env.example
└── Readme.md
```

## Getting Started
### Prerequisites
- Node.js (v16+)
- TypeScript (v4+)
- npm/yarn
- Socket.IO

### Installation
```sh
# Clone the repository
$ git clone <your-repo-url>
$ cd smartParkingLLD

# Install dependencies
$ npm install

# Configure environment variables
$ cp .env.example .env
# Set API_KEY and PORT as needed in .env

# Build and start the server
$ npm run build
$ npm start
# For development
$ npm run dev
```

## API Endpoints & Examples
### Authentication
All API requests require a valid `x-api-key` header.

### Check-In Vehicle
`POST /api/parking/checkin`
#### Request
```json
{
	"licensePlate": "ABC123",
	"vehicleType": "car" // motorcycle | car | bus
}
```
#### Response
```json
{
	"ticketId": "<ticket_id>",
	"spotId": "1-7",
	"entryTime": "2025-11-05T10:00:00.000Z"
}
```
#### Example (curl)
```sh
curl -X POST http://localhost:3000/api/parking/checkin \
	-H "x-api-key: <your_api_key>" \
	-H "Content-Type: application/json" \
	-d '{"licensePlate": "ABC123", "vehicleType": "car"}'
```

### Checkout Vehicle
`POST /api/parking/checkout`
#### Request
```json
{
	"ticketId": "<ticket_id>"
}
```
#### Response
```json
{
	"fee": 40
}
```
#### Example (curl)
```sh
curl -X POST http://localhost:3000/api/parking/checkout \
	-H "x-api-key: <your_api_key>" \
	-H "Content-Type: application/json" \
	-d '{"ticketId": "<ticket_id>"}'
```

## Workflows
### 1. Vehicle Check-In
- Client sends license plate and vehicle type to `/api/parking/checkin`.
- System allocates a suitable spot and returns a ticket.
- Real-time spot update is broadcast via Socket.IO.

### 2. Vehicle Checkout
- Client sends ticket ID to `/api/parking/checkout`.
- System calculates fee based on vehicle size and duration.
- Spot is freed and real-time update is broadcast.

### 3. Real-Time Updates
- Clients can subscribe to Socket.IO events:
	- `availabilityUpdate`: Get current available spots per floor.
	- `spotAllocated`: Notification when a spot is occupied.
	- `spotFreed`: Notification when a spot is freed.

## Technology Stack
- TypeScript
- Express.js
- Socket.IO
- Node.js

