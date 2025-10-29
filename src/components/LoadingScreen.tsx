import { useEffect, useState } from "react";

const profilePic = "/lovable-uploads/c9e25fed-2a84-4bf3-bfe4-94c9bd4dd375.png";

const LoadingScreen = ({ onComplete }) => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentText, setCurrentText] = useState(0);

  const loadingTexts = [
    "VisionarySpaces",
    "Loading Portfolio...",
    "Initializing Design...",
    "Almost Ready..."
  ];

  useEffect(() => {
    // Smooth progress increment
    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Jab progress 100% ho jaye → parent ko notify karo
          setTimeout(() => onComplete(), 800); // small delay for fade
          return 100;
        }
        return Math.min(prev + Math.random() * 2.5, 100);
      });
    }, 65);

    // Text switching
    const textInterval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % loadingTexts.length);
    }, 1200);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background overflow-hidden transition-opacity duration-700">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-20 animate-pulse"></div>

      {/* Main Loading Container */}
      <div className="relative z-10 text-center px-4">
        {/* Logo / Profile */}
        <div className="mb-10">
          <div className="relative inline-block">
            <div className="absolute inset-0 w-28 h-28 md:w-32 md:h-32 rounded-full border-2 border-transparent bg-gradient-to-r from-primary via-secondary to-accent opacity-80 animate-spin">
              <div className="h-full w-full rounded-full bg-background m-0.5"></div>
            </div>

            <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-glow-cyan animate-pulse-glow p-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-background/10 backdrop-blur-sm">
                <img
                  src={profilePic}
                  alt="Muhammad Rizwan"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="mb-6 h-16 flex items-center justify-center">
          <h1 className="text-2xl md:text-4xl font-bold text-neon-primary">
            <span className="inline-block animate-pulse tracking-wider">
              {loadingTexts[currentText]}
            </span>
            <span className="animate-ping text-secondary ml-1 text-3xl">|</span>
          </h1>
        </div>

        {/* Smooth Progress Bar */}
        <div className="w-72 md:w-96 max-w-full mx-auto mb-6">
          <div className="relative h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary via-secondary to-accent shadow-glow-cyan rounded-full"
              style={{
                width: `${loadingProgress}%`,
                transition: "width 0.6s ease-in-out"
              }}
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>
          </div>
          <div className="text-center mt-3">
            <span className="text-lg font-semibold text-neon-primary">
              {Math.floor(loadingProgress)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
