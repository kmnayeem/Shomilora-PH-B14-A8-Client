# Shomilora — Community Event Management Platform

Shomilora is a community-driven social development platform that connects people with meaningful volunteering opportunities. Users can discover upcoming events, organize community initiatives, join social service activities, and track their participation.

## 🌐 Live Website & Repositories

- **Live Website:** [Shomilora](https://shomilora-client.vercel.app/)
- **Client Repository:** [Shomilora Client](https://github.com/kmnayeem/Shomilora-PH-B14-A8-Client)
- **Server Repository:** [Shomilora Server](https://github.com/kmnayeem/Shomilora-PH-B14-A8-Server)

## ✨ Key Features

- **Dynamic Homepage:** Showcases community initiatives, platform features, and upcoming events.
- **Event Discovery:** Browse upcoming events and explore different community-service categories.
- **Event Management:** Create, update, and delete events.
- **Event Participation:** Join community events and cancel participation.
- **User Authentication:** Register and log in using Better Auth.
- **Personal Dashboard:** Manage created events and view joined events.
- **Protected Routes:** Restricts event management features to authenticated users.
- **Date Validation:** Prevents users from joining or managing completed events.
- **Responsive Design:** Provides a user-friendly experience across desktop, tablet, and mobile devices.
- **Dark/Light Theme:** Switch between light and dark modes.
- **Community Gallery:** Showcases photographs of community-service initiatives.
- **Newsletter Section:** Provides a subscription interface for community updates.

## 🛠️ Technologies Used

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- HeroUI

### Authentication & Database
- Better Auth
- MongoDB
- MongoDB Adapter
- JWT Verification

### Additional Libraries
- next-themes
- React Hot Toast
- Lucide React
- React Icons

### Deployment
- Vercel

## 🔐 Authentication & Security

- Email and password-based authentication.
- Social login support, where configured.
- JWT verification for protected API endpoints.
- User-specific event management.
- Authorization checks to restrict event updates and deletion to their creators.

## 📅 Event Management

Shomilora provides the following event-related operations:

- Create community-service events with titles, descriptions, categories, dates, locations, and images.
- View all upcoming events and individual event details.
- Join events and store participation information.
- View events created by the logged-in user.
- View events joined by the logged-in user.
- Update or delete events created by the logged-in user.
- Prevent duplicate participation and joining one's own events.
- Validate event dates to prevent participation in completed events.

## 🚀 Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB connection
- Required authentication and environment configuration

### 1. Clone the Client Repository

```bash
git clone https://github.com/kmnayeem/Shomilora-PH-B14-A8-Client.git
cd Shomilora-PH-B14-A8-Client
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root and add the environment variables required by your application.

Configure the appropriate MongoDB connection, authentication settings, and backend API URL according to your project configuration.

Never commit secret credentials or environment files to GitHub.

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
npm run start
```

## 🌱 Project Goal

Shomilora aims to make community engagement easier by helping people discover local social initiatives, connect with volunteers, and participate in activities that create positive social change.

## 📄 License

This project was developed as part of an educational web development assignment.