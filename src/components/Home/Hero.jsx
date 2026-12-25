import restaurant from '../../assets/restaurant.jpg';

const Hero = () => {
  return (
    <>
      <div className="h-[90vh] w-full border">
        <img src={restaurant} alt="heroimg" className="h-full w-full object-cover" />
      </div>
    </>
  );
};

export default Hero;
