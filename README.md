# 🏛️ VIRTUAL PRODUCT SHOWROOM WITH ADMIN CMS

### Interactive 3D Product Visualization & Customer Engagement Platform
 
---

## 📌 PROJECT OVERVIEW

Virtual Product Showroom is a web-based platform designed to enhance the digital product exploration experience through interactive 3D visualization.

The application enables users to browse product collections, explore detailed product information, interact with 3D product models, and submit product enquiries.

It also provides administrator authentication and an analytics dashboard to monitor product engagement and customer enquiries.

---

## 🎯 PROJECT OBJECTIVES

- Develop an interactive virtual product showroom.
- Enable 3D product visualization.
- Support 360-degree product rotation and zoom.
- Improve product discovery and exploration.
- Provide secure administrator authentication.
- Track product engagement and customer enquiries.
- Store product and customer information using Supabase.

---

## ✨ KEY FEATURES

### 1. Interactive Virtual Showroom

- Modern and responsive user interface.
- Featured product collections.
- Category-based product browsing.
- Interactive product presentation.
- Responsive layouts for different screen sizes.

### 2. 3D Product Visualization

- Interactive 3D product viewer.
- Automatic 360-degree product rotation.
- Mouse-based model interaction.
- Zoom in and zoom out controls.
- Pause and resume rotation.
- Camera reset functionality.
- Multiple product model variations.

### 3. Product Catalogue

- Dynamic product listings.
- Product descriptions and specifications.
- Product images and galleries.
- Category-based filtering.
- Product search functionality.
- Price filtering and sorting.

### 4. Product Details & Enquiries

- Individual product detail pages.
- Product pricing and availability.
- Product image gallery.
- Related product suggestions.
- Customer enquiry form.

### 5. Admin Authentication

- Administrator login.
- Supabase authentication.
- Role-based administrator access.
- Protected admin dashboard.
- Secure sign-out functionality.

### 6. Admin Dashboard & Analytics

- Product and category statistics.
- Customer enquiry statistics.
- Product view statistics.
- Interactive analytics charts.
- Recent administrative activity.

### 7. Customer Enquiry Management

- Customer enquiry submission.
- Customer contact information.
- Company and phone number details.
- Enquiry status tracking.

### 8. Product Engagement Tracking

- Product view tracking.
- 3D viewer interaction events.
- Customer enquiry tracking.
- Product engagement visualization.

### 9. Backend & Database Integration

- Supabase backend integration.
- PostgreSQL database.
- Product and category data storage.
- Customer enquiry records.
- Product engagement events.
- Administrator activity records.

---

## 🛠️ TECHNOLOGY STACK

| Technology | Purpose |
|---|---|
| React.js | Frontend Development |
| TypeScript | Type-Safe Development |
| Vite | Development & Build Tool |
| Three.js | 3D Graphics |
| React Three Fiber | 3D Integration |
| React Three Drei | 3D Controls |
| Tailwind CSS | UI Styling |
| Supabase | Backend Services |
| PostgreSQL | Database |
| Supabase Auth | Authentication |
| Recharts | Analytics Charts |
| Lucide React | Icons |
| React Router | Navigation |

---

## 🏗️ PROJECT ARCHITECTURE

```text
VirtualProductShowroom/
│
├── src/
│   ├── admin/
│   │   ├── AdminDashboardPage.tsx
│   │   ├── AdminLoginPage.tsx
│   │   └── AdminBackground3D.tsx
│   │
│   ├── components/
│   │   ├── three/
│   │   │   ├── ProductViewer.tsx
│   │   │   ├── Model3DViewer.tsx
│   │   │   └── ParametricModel.tsx
│   │   ├── SiteHeader.tsx
│   │   ├── SiteFooter.tsx
│   │   └── ProductCard.tsx
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ShowroomPage.tsx
│   │   └── ProductDetailPage.tsx
│   │
│   ├── lib/
│   │   ├── auth.tsx
│   │   ├── data.ts
│   │   ├── supabase.ts
│   │   └── types.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── supabase/
│   └── migrations/
│
├── package.json
├── vite.config.ts
└── README.md
```

---

## ⚙️ INSTALLATION & SETUP

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Supabase Account

### Step 1: Clone the Repository

```bash
git clone https://github.com/IRENEPRICILLA/VirtualProductShowroom.git
```

### Step 2: Navigate to the Project Directory

```bash
cd VirtualProductShowroom
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory.

Add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 5: Configure Supabase

1. Create a Supabase project.
2. Configure the PostgreSQL database.
3. Apply the available database migrations.
4. Configure authentication.
5. Set up database security policies.
6. Create an administrator account.
7. Assign the appropriate administrator role.

### Step 6: Run the Application

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

---

## 🧪 BUILD & DEVELOPMENT

**Production Build**

```bash
npm run build
```

**Run Linting**

```bash
npm run lint
```

**Preview Production Build**

```bash
npm run preview
```

---

## 🔐 SECURITY CONSIDERATIONS

- Supabase authentication.
- Role-based administrator access.
- Database Row Level Security policies.
- Environment variable configuration.
- Form validation.
- Protected administrative routes.

**Important:** Never expose Supabase service-role credentials or private keys in frontend code or public repositories.

---

## 🚀 FUTURE ENHANCEMENTS

- Custom GLB/GLTF model uploads.
- Dynamic 3D model replacement.
- Advanced product management.
- Full WebXR immersive VR support.
- Advanced customer engagement reports.
- Customizable virtual showroom layouts.
- Enhanced mobile VR support.

---

## 📈 EXPECTED OUTCOME

The project aims to deliver an interactive digital showroom where customers can discover products, explore 3D visualizations, and submit enquiries.

The administrator dashboard provides insights into product activity and customer interactions, helping improve the overall product exploration experience.

---

## 👩‍💻 DEVELOPER

**Irene Pricilla A**

Computer Science and Engineering

**GitHub:** [IRENEPRICILLA](https://github.com/IRENEPRICILLA)

---

## ⭐ PROJECT HIGHLIGHT

**Virtual Product Showroom with Admin CMS**

An interactive digital product exploration platform combining 3D visualization, product discovery, customer enquiries, administrator authentication, and engagement analytics.
