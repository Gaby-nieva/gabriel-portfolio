import restaurantImg from "../assets/Home.png";

const Projects = ()=> {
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

                            <a href="https://github.com/Gaby-nieva" target="_blank">
                                Github
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;