import React from 'react'

const projectsData = [
  {
    title: 'Unsupervised ML for Railway Safety',
    description: `Applied unsupervised machine learning techniques including K-Means and DBSCAN to analyze real-time railway datasets. 
                  Detected unsafe passenger behavior and hazard-prone zones with anomaly detection accuracy of 92%, improving situational awareness.`,
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Machine Learning', 'Data Analysis']
  },
  {
    title: 'ML for Web Vulnerability Detection',
    description: `Developed and implemented machine learning models (Random Forest, SVM, XGBoost) combined with NLP techniques to detect web vulnerabilities such as SQL Injection, XSS, and RCE. 
                  Achieved classification accuracy of 95% in identifying malicious HTTP payloads.`,
    skills: ['Python', 'scikit-learn', 'NLP', 'Data Preprocessing', 'Model Evaluation']
  }
]

const Projects = () => {
  return (
    <div id="projects" className="w-full px-[12%] py-10 scroll-mt-28">
      <h2 className='text-center text-5xl font-Ovo mb-2'>Projects</h2>
      <h4 className='text-center mb-10 text-lg font-Ovo'>My Work</h4>

      <div className='flex flex-col gap-8'>
        {projectsData.map((project, index) => (
          <div
            key={index}
            className='rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300'
          >
            <h3 className='text-2xl font-semibold mb-2'>{project.title}</h3>
            <p className='mb-4'>{project.description}</p>
            <div className='flex flex-wrap gap-2'>
              {project.skills.map((skill, i) => (
                <span key={i} className='bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm'>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects

