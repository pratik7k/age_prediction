# Pediatric Bone Age Prediction - Frontend

A modern React + Vite frontend for the ArogyaBone Seva - Pediatric Bone Age Prediction system using advanced AI and deep learning.

## 🚀 Features

- 📤 Drag & drop or click to upload X-ray images
- 👤 Gender selection (Male/Female)
- 🎯 Real-time bone age prediction with 98%+ accuracy
- 📊 Interactive charts and beautiful result visualization
- 📈 Comparative analysis with chronological age
- 🔍 Detailed clinical interpretation
- 📱 Fully responsive design for all devices
- ⚡ Fast and modern Vite build system
- 🎨 Professional UI with Tailwind CSS

## 🛠️ Setup & Installation

### Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Python 3.8+** (for backend)
- Backend API running on `http://localhost:8001`

### Quick Start

#### 1. Running the Frontend:

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

#### 2. Running the Backend:

```bash
cd bone_age
python -m uvicorn api:app --reload --host 0.0.0.0 --port 8001
```

The backend API will be available at `http://localhost:8001`

### Complete Setup Steps

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd AgePrediction
   ```

2. **Install frontend dependencies**:

   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**:

   ```bash
   cd ../bone_age
   pip install -r requirements.txt
   ```

4. **Start backend server** (Terminal 1):

   ```bash
   cd bone_age
   python -m uvicorn api:app --reload --host 0.0.0.0 --port 8001
   ```

5. **Start frontend server** (Terminal 2):

   ```bash
   cd frontend
   npm run dev
   ```

6. **Open your browser** and navigate to `http://localhost:3000`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔌 API Integration

The frontend connects to the backend API via proxy configuration in `vite.config.js`:

- **Frontend**: `http://localhost:3000`
- **Backend**: `http://localhost:8001`
- API endpoint: `/predict` proxies to backend server

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Home/
│   │   │   └── Home.jsx              # Main home page with upload & results
│   │   ├── About/
│   │   │   └── About.jsx             # About page
│   │   ├── HowItWorks/
│   │   │   └── HowItWorks.jsx        # How it works page
│   │   ├── Contact/
│   │   │   └── Contact.jsx           # Contact page
│   │   ├── Header/
│   │   │   └── Header.jsx            # Navigation header
│   │   ├── Footer/
│   │   │   └── Footer.jsx            # Footer component
│   │   ├── ImageUpload.jsx           # Image upload component
│   │   ├── ImageUpload.css
│   │   ├── PredictionResult.jsx      # Results display component
│   │   └── PredictionResult.css
│   ├── App.jsx                        # Main application layout
│   ├── App.css
│   ├── main.jsx                       # Entry point with routing
│   └── index.css                      # Global styles
├── index.html
├── package.json
├── vite.config.js                     # Vite configuration
├── tailwind.config.js                 # Tailwind CSS config
└── README.md
```

## 🎨 UI Components

### Home Page

- Interactive image upload with drag & drop
- Gender selection interface
- Real-time bone age prediction
- Interactive charts (Bar, Pie, Radial)
- Comparative analysis with chronological age
- Detailed clinical interpretation
- Summary cards with key metrics

### About Page

- Mission statement
- Key features showcase
- Technology stack details
- Clinical notice and guidelines

### How It Works

- Step-by-step process guide
- Visual workflow with icons
- Best practices for X-ray images
- Technical details and statistics

### Contact Page

- Contact form with validation
- Contact information (Email, Phone, Address)
- FAQ section
- Support hours

### ImageUpload Component

- Handles image selection via click or drag & drop
- Displays image preview
- Validates file types (JPEG, PNG, DICOM)
- Remove/reset functionality

### PredictionResult Component

- Displays predicted bone age (years and months)
- Shows age group classification
- Presents reference age ranges
- Includes medical disclaimer

## 🔧 Configuration

### Backend URL

The backend runs on port **8001** (configured in `vite.config.js`):

```js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      "/predict": {
        target: "http://localhost:8001",
        changeOrigin: true,
      },
    },
  },
});
```

If you need to change the backend port, update the `target` value in `vite.config.js`.

## 📝 Usage

### For Users

1. **Access the application** at `http://localhost:3000`

2. **Upload an X-ray image**:
   - Click the upload area or drag & drop
   - Use left hand PA (posteroanterior) view X-ray
   - Supported formats: JPEG, PNG, DICOM

3. **Select patient gender** (Male/Female)

4. **Click "Predict Bone Age"** to get instant results

5. **View results** including:
   - Predicted bone age
   - Age group classification
   - Reference ranges

6. **Optional: Compare with actual age**:
   - Enter patient's chronological age
   - Click "Analyze Age Difference"
   - View comparative analysis with charts

### For Developers

#### Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linting
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

#### Making Changes

1. Components are in `src/components/`
2. Global styles in `src/index.css`
3. Tailwind utilities configured in `tailwind.config.js`
4. API proxy configured in `vite.config.js`

## 🚢 Production Build

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

To preview the production build locally:

```bash
npm run preview
```

## 🛠️ Tech Stack

- **React 18.2** - UI library
- **Vite 5.0** - Build tool & dev server
- **Tailwind CSS 4.1** - Styling framework
- **React Router DOM 7.12** - Client-side routing
- **Recharts 3.6** - Data visualization & charts
- **Lucide React** - Icon library
- **Axios 1.6** - HTTP client

## 🎯 Key Features Detail

### Interactive Charts

- Bar charts for age comparison
- Pie charts for age distribution
- Visual difference analysis
- Color-coded status indicators

### Clinical Analysis

- Advanced/Delayed/Normal classification
- ±6 months threshold for status determination
- Detailed clinical interpretation
- Professional medical terminology

### Responsive Design

- Mobile-first approach
- Tablet optimization
- Desktop full-screen experience
- Touch-friendly interface

## ⚙️ Environment Variables

Create a `.env` file in the frontend directory if needed:

```env
VITE_API_URL=http://localhost:8001
VITE_APP_TITLE=ArogyaBone Seva
```

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is occupied, Vite will automatically use the next available port (3001, 3002, etc.)

### Backend Connection Error

- Ensure backend is running on port 8001
- Check `vite.config.js` proxy configuration
- Verify firewall settings

### Image Upload Issues

- Check file format (JPEG, PNG, DICOM supported)
- Ensure file size is reasonable (<10MB)
- Verify image is a proper X-ray scan

## 📞 Contact & Support

**Army Institute of Technology**  
Dighi Hills, Alandi Road  
Pune, Maharashtra 411015, India

**Email**: support@arogyabone.in  
**Phone**: +91 20 6729 3000

**Support Hours**:  
Monday - Friday: 9:00 AM - 6:00 PM (IST)  
Saturday: 10:00 AM - 4:00 PM (IST)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is for educational and research purposes at Army Institute of Technology, Pune.

## ⚠️ Medical Disclaimer

This tool is for educational and reference purposes only. Always consult with qualified healthcare professionals for medical diagnosis and treatment decisions.
