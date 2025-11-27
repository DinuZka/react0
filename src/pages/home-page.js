import BlurText from "../components/blur-text";

const handleAnimationComplete = () => {
  console.log("Animation completed!");
};
function HomePage() {
  return (
    <div className="BlurTextBox">
      <BlurText
        text="This is Home page!"
        delay={150}
        animateBy="words"
        direction="top"
        onAnimationComplete={handleAnimationComplete}
        className="BlurText"
      />
    </div>
  );
}

export default HomePage;
