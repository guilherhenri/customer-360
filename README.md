![Project Cover](./cover.png)

<div align="center">

# Customer 360° - Unified Profile System

A sophisticated microservice-based application designed to solve customer data fragmentation by creating a single, unified view of the customer across multiple brands and channels.

</div>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
</p>

---

## 📖 About The Project

In large retail ecosystems, customers interact with multiple brands through various channels (apps, physical stores, consultants). This often leads to fragmented data, making it impossible to understand the customer's complete journey.

This project solves this by implementing a **Customer 360° Unified Profile System**. It aggregates data from simulated legacy systems, unifies it into a single, rich profile, and provides a powerful frontend for business users to visualize insights and receive intelligent cross-brand recommendations.

### ✨ Key Features

- **Microservice Architecture**: Decoupled services for customer profiles, data integration, and recommendations, ensuring scalability and maintainability.
- **Rich Data Unification**: Aggregates customer data from multiple brand sources into a single, comprehensive profile stored in PostgreSQL.
- **Realistic Data Simulation**: Uses **Faker.js** to generate dynamic and realistic customer data, including purchase history and behavioral patterns.
- **Advanced Recommendation Engine**: Implements a sophisticated, rule-based algorithm that analyzes customer behavior to provide high-priority, cross-brand product recommendations.
- **Detailed Engagement Score**: Calculates a multi-faceted engagement score with a detailed breakdown and actionable advice to improve customer loyalty.
- **Modern Tech Stack**: Built with React, TypeScript, Node.js (ESM), Express, and PostgreSQL, containerized with Docker.
- **Interactive Frontend**: A two-page application allowing users to unify new customers on-demand and view a paginated list of all profiles, with a clickable drill-down to a detailed 360° view.

---

## 🛠️ Tech Stack & Architecture

This project is built with a modern, scalable tech stack, following Clean Architecture principles.

| Area               | Technologies                                              |
| :----------------- | :-------------------------------------------------------- |
| **Frontend**       | React, TypeScript, Vite, React Router, Axios, CSS Modules |
| **Backend**        | Node.js, Express.js, TypeScript (ESM)                     |
| **Database**       | PostgreSQL (Primary Storage)                              |
| **Architecture**   | Microservices, REST APIs                                  |
| **DevOps & Tools** | Docker, Docker Compose, Faker.js                          |

### Service Breakdown

- `customer-profile-service`: The core service. Manages the lifecycle of unified customer profiles, including CRUD operations and persistence in the PostgreSQL database.
- `integration-service`: Simulates the APIs of legacy brand systems, providing realistic, on-the-fly data for unification.
- `recommendation-engine`: The intelligence layer. It fetches a unified profile and runs advanced algorithms to calculate engagement scores and generate cross-sell recommendations.

---

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- **Node.js**: `v18.x` or later
- **npm** or **yarn**
- **Docker** & **Docker Compose**

### Installation & Running

All commands should be executed from the **root directory** of the project.

**1. Clone the Repository**

```bash
git clone https://your-repository-url.com/customer-360.git
cd customer-360
```

**2. Start the Infrastructure with Docker**

This command will start the PostgreSQL database in a container.

```bash
docker-compose -f docker/docker-compose.yml up -d
```

> 💡 **Note:** Please wait about 10-15 seconds for the PostgreSQL container to fully initialize before proceeding to the next step.

**3. Run Database Migrations**

This command executes the SQL script to create the `customers` table in the running Docker container.

```bash
docker exec -i customer-360-postgres psql -U admin -d customer_360_db < database/migrations/001_create_customers.sql
```

You should see output like `CREATE EXTENSION` and `CREATE TABLE`, indicating success.

**4. Run the Backend Services**

You will need to open **three separate terminal windows/tabs** for the backend services.

- **Terminal 1: Start the Customer Profile Service**

  ```bash
  cd backend/services/customer-profile
  npm install
  npm run dev
  ```

  > ✅ Expected output: `🚀 Customer Profile Service running on http://localhost:3001`

- **Terminal 2: Start the Integration Service**

  ```bash
  cd backend/services/integration-service
  npm install
  npm run dev
  ```

  > ✅ Expected output: `🚀 Integration Service running on http://localhost:3002`

- **Terminal 3: Start the Recommendation Engine**
  ```bash
  cd backend/services/recommendation-engine
  npm install
  npm run dev
  ```
  > ✅ Expected output: `🚀 Recommendation Engine running on http://localhost:3003`

**5. Run the Frontend**

Open a **fourth terminal window/tab** for the React application.

```bash
cd frontend
npm install
npm run dev
```

> ✅ Expected output: A message indicating the app is running, usually on `http://localhost:5173`.

🎉 **All done!** Open your browser to `http://localhost:5173` to start using the Customer 360° dashboard.

---

## 📋 API Endpoints

Here are the main endpoints for testing and interaction:

| Method | Endpoint                            | Description                                      |
| :----- | :---------------------------------- | :----------------------------------------------- |
| `POST` | `/api/customers/unify`              | Unifies a customer profile using an email.       |
| `GET`  | `/api/customers`                    | Retrieves a paginated list of all customers.     |
| `GET`  | `/api/customers/:id/profile`        | Fetches the full unified profile for a customer. |
| `GET`  | `/api/recommendations/customer/:id` | Generates detailed recommendations and score.    |

## ⚖️ License

This project is licensed under the MIT License - see the `LICENSE` file for details.
