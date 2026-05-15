import Header from "./Header";
import './About.css'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import  SocialIcons from "./SocialIcons";
import HorizontalNavbar from "./HorizontalNavbar";




function About() {
  return (
    <div className="section-container">
      <Header Heading="About Me"
      subHeading="Detail-oriented and passionate professional with hands-on learning experience in data 
      analysis, artificial intelligence, machine learning, prompt engineering, and 
      full-stack development. Skilled in Python, SQL, Machine Learning, Deep Learning, Data Visualization, 
      Generative AI, Power BI, Excel, Django, Flask, React.js, REST APIs, MySQL, 
      PostgreSQL, Git, HTML, CSS, and JavaScript. Experienced in building AI-powered applications, 
      predictive models, interactive dashboards, and scalable web solutions using modern technologies.
      Completed educational internships in software development and Python full-stack development, gaining 
      practical exposure to backend development, database management, API integration, debugging, automation, 
      and performance optimization through real-world projects and hands-on learning. Strong understanding 
      of data cleaning, exploratory data analysis (EDA), NLP basics, statistical analysis, and software 
      development lifecycle (SDLC) with strong analytical thinking, problem-solving, and continuous 
      learning abilities."/>

            <div className="education-accordian accordian-alignment">
            <Accordion className="accordians" style={{backgroundColor: "#84b4f7"}}>
                    <AccordionSummary className="accordian-summary"
                    expandIcon={<ExpandMoreIcon />}
                    
                    aria-controls="panel1a-content"
                    >
                    <Typography component={'span'} variant={'body2'} className="Accordian-heading" >
                                <h3>My Educational Details</h3>
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails className="accordian-details">
                        <Typography component={'span'} variant={'body2'}>
                            <div className="my-details">
                            <h2 className="about-sub-head">
                                Savitribai Phule Pune University (SPPU) :  <i> {' '}Jan’21 - July’23</i>
                            </h2>
                            <p className="about-deatils">
                                Bachelor of Engineering (Computer)	 <br/>		       	           
                                CGPA: <strong>8.88/10 (First Class with Distinction) </strong> <br/>
                            </p>

                            <h2 className="about-sub-head">
                                Matoshri Aasrabai Polytechnic - Maharashtra State Board : <i>  Aug’17 - Nov’20</i>
                            </h2>
                            <p className="about-deatils">
                                Diploma of Computer Engineering	 <br/>		       	           
                                Percentage: <strong>87.43%</strong>  <br/>
                            </p>

                            <h2 className="about-sub-head">
                                Pushpawati Rungta Kanya Vidyalaya - Maharashtra State Board  : <i> Mar’17</i>
                            </h2>
                            <p className="about-deatils">
                                10th 	 <br/>		       	           
                                Percentage: <strong>80%</strong>  <br/>
                            </p>
                        </div>
                        </Typography>
                    </AccordionDetails>
                </Accordion>
                </div>
                <div className="education-accordian">            
                <Accordion className="accordians" style={{backgroundColor: "#84b4f7"}}>
                <AccordionSummary className="accordian-summary"
                    expandIcon={<ExpandMoreIcon />}
                    
                    aria-controls="panel1a-content"
                    >
                        <Typography component={'span'} variant={'body2'} className="Accordian-heading">
                        <h3>My Personal Details</h3>
                        </Typography>
                        </AccordionSummary>
                    <AccordionDetails className="accordian-details">
                        <Typography component={'span'} variant={'body2'}>
                            <div className="my-details personal-details ">
                            <h2 className="about-sub-head ">
                                Name: <i>Pranali Namdev Valve</i>
                            </h2>
                            <h2 className="about-sub-head ">
                                Personal Email: <i>pranalivalve2001@gmail.com</i>
                            </h2>
                            <h2 className="about-sub-head ">
                            Current Address:<i> Nashik, Maharashtra, India - 422003</i>
                            </h2>
                            <h2 className="about-sub-head ">
                                Known Languages: <i>English, Hindi, Marathi</i>
                            </h2>
                            <h2 className="about-sub-head ">
                            Interpersonal Skills: <i> Problem-Solving, Analytical Thinking, Communication Skills, Team Collaboration
                            </i>
                            </h2>
                        </div>
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            </div>
            <SocialIcons/>

            <HorizontalNavbar/>
                    
            </div>

        

    
  )
}

export default About;













