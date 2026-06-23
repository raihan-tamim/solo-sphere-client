import BrowsJob from "./BrowsJob";
import Carousel from "./Carosel";



const Home = () => {
    return (
        <div className="container mx-auto">
            <Carousel></Carousel>
            <BrowsJob></BrowsJob>
        </div>
    );
};

export default Home;