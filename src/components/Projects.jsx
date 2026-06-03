import restaurantImg from "../assets/Home.png";
import weatherImg from "../assets/weather-dashboard.png";

const Projects = () => {
    return (
        <section className="projects" id="projects">
            <h2>Projects</h2>

            <div className="projects-container">
                <div className="project-card">
                    <img src={restaurantImg} alt="Restaurant App" />

                    <div className="project-info">
                        <h3>Restaurant Full Stack App</h3>
                        <p>Full Stack restaurant application with authentication, shopping cart, orders and
                            MongoDB integration.</p>

                        <div className="project-stack">
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express</span>
                            <span>MongoDB</span>
                        </div>

                        <div className="project-links">
                            <a href="https://menu-restaurante-fullstack.netlify.app" target="_blank">
                                Live Demo
                            </a>

                            <a href="https://github.com/Gaby-nieva/menu-restaurante-fullstack" target="_blank">
                                Github
                            </a>
                        </div>
                    </div>
                </div>

                <div className="project-card">
                    <img src={weatherImg} alt="Weather Dashboard" />

                    <div className="project-info">
                        <h3>Weather Dashboard</h3>
                        <p>
                            Modern weather application built with React and OpenWeather API.
                            Features dynamic weather backgrounds, favorites, recent searches,
                            Local Storage persistence and responsive design.
                        </p>

                        <div className="project-stack">
                            <span>React</span>
                            <span>JavaScript</span>
                            <span>SCSS</span>
                            <span>OpenWeather API</span>
                        </div>

                        <div className="project-links">
                            <a href="https://react-weather-app-gabriel.netlify.app/"
                            target="_blank" rel="noreferrer" >
                                Live Demo
                            </a>

                            <a href="https://github.com/Gaby-nieva/weather-dashboard-react/tree/main" 
                            target="_blank" rel="noreferrer">
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;