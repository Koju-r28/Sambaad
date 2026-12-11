
# Sambaad 
Sambaad is a mobile communication application built using React Native (Expo), Node.js, Express.js, and MongoDB.It is developing for  fulfillment of the university project of 5th semester.

## Tech Stack

### Frontend
- React Native
- Expo
- JavaScript
- Expo Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Project Structure
```text
sambaad/
│
├── frontend/
│   ├── src/
│   ├── assets/
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Prerequisites

Before running this project, install:

1. [Node.js (LTS)](https://nodejs.org/)
2. [Git](https://git-scm.com/)
3. [Visual Studio Code](https://code.visualstudio.com/)
4. [Expo Go](https://expo.dev/go) (for testing on a physical mobile device)
5. MongoDB Atlas account or a local MongoDB installation.

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/Koju-r28/Sambaad.git
```

Navigate to the project directory:

```bash
cd sambaad
```

### Step 2: Setup Backend

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend folder.

Add the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual configuration.

Start the backend server:

```bash
npm run dev
```

If your project does not have a `dev` script, use:

```bash
npm start
```

### Step 3: Setup Frontend

Open a new terminal in VS Code.

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file if your frontend uses environment variables.

Configure your backend API URL according to your network setup.

For example:

```env
EXPO_PUBLIC_API_URL=http://YOUR_COMPUTER_IP:5000
```

Start the Expo development server:

```bash
npx expo start
```

Scan the QR code using Expo Go to run the application on your mobile device.


## Running the Application

To run the application, you need two terminals.

**Terminal 1 – Backend**

```bash
cd backend
npm run dev
```

**Terminal 2 – Frontend**

```bash
cd frontend
npx expo start
```
Make sure your phone and computer are connected to the same Wi-Fi network when using a local backend.

## Development

Contributions and suggestions are welcome.

If you find any issues, feel free to open an issue or submit a pull request.

## License

This project is developed for educational purposes.
