import React from 'react'
import './Projects.css'

const ProjectCard = ({projectName,projectDescription,projectUrl,projectSkills})=>{
    return(
        <div className="project-card">
            <div className="project-details-container">
                <h3 className="project-heading">{projectName}</h3> 
                <p className="project-details">{projectDescription}</p>
                <i className="project-details"><strong>Key Skills:</strong> {projectSkills}</i>
                <p>GitHub:<a className="project-link" href={projectUrl} target="_blank" rel="noreferrer"  > <i>{projectUrl}</i></a></p>

                
            </div>
        </div>
  )
}
export default ProjectCard;
