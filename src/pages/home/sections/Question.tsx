import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { motion } from 'motion/react';

const App: React.FC = () => {



  const [expanded, setExpanded] = React.useState<string | false>(false);

  const handleChange =
    (panel: string) =>
      (_event: React.SyntheticEvent, isExpanded: boolean): void => {
        setExpanded(isExpanded ? panel : false);
      };

  return (
    <>
      <motion.div
        className="question mb-9"
        initial={{ opacity: 0, y: 110 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto py-16">
          <h1 className="font-bold text-3xl text-center mb-10">
            Frequently Asked Questions
          </h1>
          {/* Accordion first start */}
          <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')} sx={{ mb: 2, borderRadius: '6px' }}>
            <AccordionSummary expandIcon={expanded === 'panel1' ? <RemoveIcon /> : <AddIcon />} aria-controls="panel1-content" id="panel1-header" sx={{ '&:hover': { backgroundColor: '#D3D3D3' } }}>
              <Typography sx={{ width: '100%' }}>
                <div className="text-base text-[#222222] font-semibold"> What makes Contriwhiz Technologies the ideal partner to accelerate your business growth? </div>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">
                <p className="font-light text-[14px] "> By partnering with us, you’re not just getting a website—you’re  gaining a dedicated team focused on accelerating your business growth. Our blend of technical expertise, personalized service, and commitment to your success makes us the ideal partner for turning your digital vision into reality.
                </p>
              </Typography>
            </AccordionDetails>
          </Accordion>
          {/* Accordion first end */}
          {/* Accordion second start */}
          <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')} sx={{ mb: 2, borderRadius: '6px' }}>
            <AccordionSummary expandIcon={expanded === 'panel2' ? <RemoveIcon /> : <AddIcon />} aria-controls="panel1-content" id="panel1-header" sx={{ '&:hover': { backgroundColor: '#D3D3D3' } }}>
              <Typography sx={{ width: '100%' }}>
                <div className="text-base text-[#222222] font-semibold">How can I oversee the remote team? </div>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">
                <p className="font-light text-[14px]"><span className='font-bold'> Dedicated Project Manager:</span> You’ll have a designated point of contact who manages the on-site team. Get regular progress reports and communicate your concerns.</p>
                <p className="font-light text-[14px]"><span className='font-bold'>Project Management Tools:</span>  We use popular PM tools such as Trello, ClickUp, Jira, and Asana. This helps clients track progress, tasks, and deadlines in real-time.</p>
                <p className="font-light text-[14px]"><span className='font-bold'>Regular Meetings:</span> We’ll schedule regular virtual meetings and calls to discuss progress, address concerns, and ensure everyone is on the same page.</p>
                <p className="font-light text-[14px]"><span className='font-bold'>Open Communication:</span> We encourage open communication via online chats, emails, and instant messaging platforms like Slack. </p>
              </Typography>
            </AccordionDetails>
          </Accordion>
          {/* Accordion second end */}
          {/* Accordion third start */}
          <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')} sx={{ mb: 2, borderRadius: '6px' }}>
            <AccordionSummary expandIcon={expanded === 'panel3' ? <RemoveIcon /> : <AddIcon />} aria-controls="panel1-content" id="panel1-header" sx={{ '&:hover': { backgroundColor: '#D3D3D3' } }}>
              <Typography sx={{ width: '100%' }}>
                <div className="text-base text-[#222222] font-semibold">How long does it take to develop a custom software solution? </div>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">
                <p className="font-light text-[14px]">The development timeline varies depending on the complexity and size of the project. After discussing your requirements, we’ll provide an estimated timeline. Small projects may take a few weeks, while larger, more complex systems can take several months.</p>
              </Typography>
            </AccordionDetails>
          </Accordion>
          {/* Accordion third end */}
          {/* Accordion fourth start */}
          <Accordion expanded={expanded === 'panel4'} onChange={handleChange('panel4')} sx={{ mb: 2, borderRadius: '6px' }}>
            <AccordionSummary expandIcon={expanded === 'panel4' ? <RemoveIcon /> : <AddIcon />} aria-controls="panel1-content" id="panel1-header" sx={{ '&:hover': { backgroundColor: '#D3D3D3' } }}>
              <Typography sx={{ width: '100%' }}>
                <div className="text-base text-[#222222] font-semibold">What industries do you serve? </div>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">
                <h1 className="font-bold text-[15px]">We serve a wide range of industries, including:</h1>
                <ul>
                  <li className="font-light text-[14px]">Healthcare</li>
                  <li className="font-light text-[14px]">Finance & Banking</li>
                  <li className="font-light text-[14px]">E-commerce</li>
                  <li className="font-light text-[14px]">Education</li>
                  <li className="font-light text-[14px]">Manufacturing</li>
                  <li className="font-light text-[14px]">Legal</li>
                  <li className="font-light text-[14px]">Government</li>
                  <li className="font-light text-[14px]">No matter your industry, we have the expertise to address your unique IT needs.</li>
                </ul>
              </Typography>
            </AccordionDetails>
          </Accordion>
          {/* Accordion fourth end */}
          {/* Accordion fivth start */}
          <Accordion expanded={expanded === 'panel5'} onChange={handleChange('panel5')} sx={{ mb: 2, borderRadius: '6px' }}>
            <AccordionSummary expandIcon={expanded === 'panel5' ? <RemoveIcon /> : <AddIcon />} aria-controls="panel1-content" id="panel1-header" sx={{ '&:hover': { backgroundColor: '#D3D3D3' } }}>
              <Typography sx={{ width: '100%' }}>
                <div className="text-base text-[#222222] font-semibold">What technologies do you specialize in?</div>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">
                <p className="font-light text-[15px] mb-4">Our team specializes in a variety of technologies, including</p>
                <ul>
                  <li className="font-light text-[14px]"><span className='font-bold'>Programming Languages:</span> Java, Python, C#, PHP, JavaScript, Ruby, etc.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Web Development:</span> HTML, CSS, React, Angular, Node.js</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Databases:</span> MySQL, MongoDB, PostgreSQL, SQL Server</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Cloud Platforms:</span> AWS, Microsoft Azure, Google Cloud</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Mobile Development:</span> iOS, Android, React Native</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Cybersecurity Tools:</span> SIEM, firewalls, encryption software</li>
                  <li className="font-light text-[14px]">We use the latest technologies to deliver high-quality, scalable solutions.</li>
                </ul>
              </Typography>
            </AccordionDetails>
          </Accordion>
          {/* Accordion fivth end */}
          {/* Accordion sixth start */}
          <Accordion expanded={expanded === 'panel6'} onChange={handleChange('panel6')} sx={{ mb: 2, borderRadius: '6px' }}>
            <AccordionSummary expandIcon={expanded === 'panel6' ? <RemoveIcon /> : <AddIcon />} aria-controls="panel1-content" id="panel1-header" sx={{ '&:hover': { backgroundColor: '#D3D3D3' } }}>
              <Typography sx={{ width: '100%' }}>
                <div className="text-base text-[#222222] font-semibold">How do you ensure the success of a project?</div>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">
                <p className="font-light text-[15px] mb-4"> We follow a structured project management methodology to ensure your project’s success:</p>
                 <ul>
                  <li className="font-light text-[14px]"><span className='font-bold'>Requirement Gathering:</span> Understanding your needs and goals.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Design & Planning:</span> Creating a roadmap and architecture.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Development:</span> Building the solution with constant feedback.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Testing:</span> Rigorous testing for functionality and security.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Deployment:</span> Seamless rollout of the system or solution.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Post-Launch Support:</span> Ongoing monitoring and maintenance.</li>
                </ul>
              </Typography>
            </AccordionDetails>
          </Accordion>
          {/* Accordion sixth end */}
          {/* Accordion seventh start */}
          <Accordion expanded={expanded === 'panel7'} onChange={handleChange('panel7')} sx={{ mb: 2, borderRadius: '6px' }}>
            <AccordionSummary expandIcon={expanded === 'panel7' ? <RemoveIcon /> : <AddIcon />} aria-controls="panel1-content" id="panel1-header" sx={{ '&:hover': { backgroundColor: '#D3D3D3' } }}>
              <Typography sx={{ width: '100%' }}>
                <div className="text-base text-[#222222] font-semibold">How do you ensure the quality of your work?</div>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">
                 <p className="font-light text-[15px] mb-4"> We follow best practices in software development and IT service delivery, including:</p>
                 <ul>
                  <li className="font-light text-[14px]"><span className='font-bold'>Code Reviews:</span> All code is reviewed by multiple developers to ensure quality and adherence to standards.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Design & Planning:</span> Creating a roadmap and architecture.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Automated Testing:</span> We use automated testing tools to catch bugs early.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>User Acceptance Testing (UAT): </span>We test the solution in real-world conditions with your input before final deployment.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Quality Assurance (QA):</span> Our dedicated QA team runs thorough tests to ensure functionality, performance, and security.</li>
                </ul>
              </Typography>
            </AccordionDetails>
          </Accordion>
          {/* Accordion seventh end */}
          {/* Accordion eighth start */}
          <Accordion expanded={expanded === 'panel8'} onChange={handleChange('panel8')} sx={{ mb: 2, borderRadius: '6px' }}>
            <AccordionSummary expandIcon={expanded === 'panel8' ? <RemoveIcon /> : <AddIcon />} aria-controls="panel1-content" id="panel1-header" sx={{ '&:hover': { backgroundColor: '#D3D3D3' } }}>
              <Typography sx={{ width: '100%' }}>
                <div className="text-base text-[#222222] font-semibold">What are your payment terms?</div>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">
               <p className="font-light text-[15px] mb-4"> Our payment terms depend on the scope and nature of the project. Typically, we work with the following structures:</p>
                 <ul>
                  <li className="font-light text-[14px]"><span className='font-bold'>Hourly Billing:</span> For ongoing support or smaller projects.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Fixed-Price Contracts:</span>For larger, well-defined projects.</li>
                  <li className="font-light text-[14px]"><span className='font-bold'>Retainer Models:</span> For long-term IT support or services. We provide detailed invoices and accept payments via bank transfer, credit card, and other secure methods.</li>
                </ul>
               



              </Typography>
            </AccordionDetails>
          </Accordion>
          {/* Accordion eighth end */}
        </div>
      </motion.div>
      </>
 );
}

export default App;