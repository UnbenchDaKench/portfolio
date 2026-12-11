import { useEffect } from "react";
import "./App.scss";
import { createTheme, ThemeProvider } from "@mui/material";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Experience from "./pages/experience/Experience";
import Projects from "./pages/projects/Projects";
import Contact from "./pages/contact/Contact";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0A1828",
      light: "#132e4d",
    },
    secondary: {
      main: "#178582",
    },
    tertiary: {
      main: "#BFA181",
      dark: "#95714b",
    },
    text: {
      body: "#869ba9",
    },
  },
  typography: {
    fontFamily: '"League Spartan", "Roboto", sans-serif',
    button: {
      textTransform: "none",
      fontWeight: 700,
    },
  },
});

const routes = [
  { path: "/", component: Home },
  { path: "/About", component: About },
  { path: "/Experience", component: Experience },
  { path: "/Projects", component: Projects },
  { path: "/Contact", component: Contact },
];

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const pageTransition = {
  type: "tween",
  ease: "easeOut",
  duration: 0.28,
};

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageVariants}
          transition={pageTransition}
          style={{ width: "100%" }}
        >
          <Routes location={location}>
            {routes.map((route) => (
              <Route key={route.path} path={route.path} element={<route.component />} />
            ))}
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <MotionConfig reducedMotion="user">
        <div className="App">
          <Router>
            <AppContent />
          </Router>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
