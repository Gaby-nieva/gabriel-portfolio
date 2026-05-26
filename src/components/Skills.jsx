
const Skills = () => {
    return (
        <section className="skills" id="skills">
            <h2>Skills</h2>
            <div className="skills-container">
                <div className="skill-card">
                    <h3>Frontend</h3>
                    <p>HTML</p>
                    <p>CSS</p>
                    <p>Sass</p>
                    <p>JavaScript</p>
                    <p>React</p>
                </div>

                <div className="skill-card">
                    <h3>Backend</h3>
                    <p>Node.js</p>
                    <p>Express</p>
                    <p>MongoDB</p>
                    <p>Mongoose</p>
                    <p>REST APIs</p>
                </div>

                <div className="skill-card">
                    <h3>Tools</h3>
                    <p>Git</p>
                    <p>GitHub</p>
                    <p>Netlify</p>
                    <p>Render</p>
                    <p>VS Code</p>
                </div>
            </div>
        </section>
    );
};

export default Skills;