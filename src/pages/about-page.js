import React from "react";
import BlurText from "../components/blur-text.js";

const handleAnimationComplete = () => {
  console.log("Animation completed!");
};

function AboutPage() {
  return (
    <div className="BlurTextBox">
      <BlurText
        text="This is About Us page!"
        delay={150}
        animateBy="words"
        direction="top"
        onAnimationComplete={handleAnimationComplete}
        className="BlurText"
      />
    </div>
  );
}
export default AboutPage;
