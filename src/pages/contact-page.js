import React from "react";
import BlurText from "../components/blur-text";

const handleAnimationComplete = () => {
  console.log("Animation completed!");
};
function ContactPage() {
  return (
    <div className="BlurTextBox">
      <BlurText
        text="This is Contact page!"
        delay={150}
        animateBy="words"
        direction="top"
        onAnimationComplete={handleAnimationComplete}
        className="BlurText"
      />
    </div>
  );
}

export default ContactPage;
