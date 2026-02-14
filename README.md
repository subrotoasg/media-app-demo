## Live Streaming service

To know more about our api endpoints, please have a look at our documentation:

## License

````markdown
# Live Streaming Service

A full-stack live streaming application with separate backend and frontend modules.

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) (v6 or higher)
- [Git](https://git-scm.com/)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/subrotoasg/media-app-demo
cd live-streaming-service
```
````

### 2. Backend Setup (Server)

Navigate to the server directory: 

```bash
cd server
```

#### Install Dependencies

```bash
npm install
```

#### Environment Configuration

Create a `.env` file in the server directory:

```bash
touch .env
```

Add the following configuration to your `.env` file:

```env
PORT=4000
NODE_ENV=development
TM_API_URL="https://media.aparsclassroom.com/api"
CLIENT_ID="Your_Client_ID"
AUTH_KEY="Your_auth_key"
```

**Note:** Replace `Your_Client_ID` and `Your_auth_key` with your actual credentials.

#### Start the Backend Server

To run the backend server with hot-reload:

```bash
npm run dev:all
```

The server will start at `http://localhost:4000`

### 3. Frontend Setup (App)

Open a new terminal and navigate to the app directory:

```bash
cd app
```

#### Environment Configuration

Create a `.env` file in the app directory:

```bash
touch .env
```

Add the following configuration:

```env
SKIP_PREFLIGHT_CHECK=true
```

#### Install Dependencies

```bash
npm install
```

#### Start the Frontend Application

```bash
npm start
```

The frontend application will start at `http://localhost:3000`

## 📁 Project Structure

```
live-streaming-service/
├── server/                 # Backend application
│   ├── src/               # Source files
│   ├── .env               # Environment variables
│   ├── package.json       # Backend dependencies
│   └── ...
└── app/                   # Frontend application
    ├── src/               # Source files
    ├── public/            # Public assets
    ├── .env               # Environment variables
    ├── package.json       # Frontend dependencies
    └── ...
```

## 🔧 Configuration Details

### Backend Environment Variables

| Variable     | Description        | Example                              |
| ------------ | ------------------ | ------------------------------------ |
| `PORT`       | Server port number | 4000                                 |
| `NODE_ENV`   | Environment mode   | development                          |
| `TM_API_URL` | Media API endpoint | https://media.aparsclassroom.com/api |
| `CLIENT_ID`  | Your client ID     | Your_Client_ID                       |
| `AUTH_KEY`   | Authentication key | Your_auth_key                        |

### Frontend Environment Variables

| Variable               | Description          | Value |
| ---------------------- | -------------------- | ----- |
| `SKIP_PREFLIGHT_CHECK` | Skip preflight check | true  |

## 🎯 Available Scripts

### Backend (server directory)

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev:all` | Start backend server with hot-reload    |
| `npm start`       | Start backend server in production mode |
| `npm test`        | Run tests                               |

### Frontend (app directory)

| Command     | Description                       |
| ----------- | --------------------------------- |
| `npm start` | Start frontend development server |
| `npm build` | Build for production              |
| `npm test`  | Run tests                         |
| `npm eject` | Eject from Create React App       |

## 💻 Usage

1. **Start the backend server first:**

   ```bash
   cd server
   npm run dev:all
   ```

2. **In a new terminal, start the frontend:**

   ```bash
   cd app
   npm start
   ```

3. **Access the application:**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:4000`

## 🔍 Troubleshooting

### Common Issues

1. **Port already in use**
   - Change the PORT in server/.env file
   - Kill the process using the port

2. **Frontend dependency issues**
   - The `SKIP_PREFLIGHT_CHECK=true` in frontend .env helps avoid dependency conflicts

3. **Backend connection refused**
   - Ensure backend server is running
   - Check if the PORT matches in both environments

## 📝 Notes

- Always start the backend server before the frontend application
- Make sure both servers are running simultaneously for full functionality
- Keep your API credentials secure and never commit them to version control

## 🆘 Support

For issues or questions:

1. Check the troubleshooting section
2. Ensure all environment variables are correctly set
3. Verify Node.js and npm versions are compatible

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details

```

This README provides:
- Clear installation steps from cloning to running
- Separate instructions for backend and frontend
- Professional formatting with emojis for visual appeal
- Environment variable configuration details
- Troubleshooting section
- Command reference tables
- Complete project structure overview
```
# media-app-demo
