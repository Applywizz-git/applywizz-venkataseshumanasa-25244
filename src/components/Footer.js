import React from 'react';
// Footer Component (Footer.js)

const Footer = () => {
  return (
    <section id="footer">
      <footer className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold gradient-text mb-4">VENKATA SESHU</h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Senior Data Engineer with 5 years of experience in designing scalable ETL/ELT pipelines and cloud-based data platforms for healthcare analytics.
                Expertise in Azure, Databricks, and Snowflake.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/in/dvs-manasa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-400 hover:text-black transition-all duration-300"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            <div></div>

            <div>
              <h4 className="font-semibold mb-4">Core Skills</h4>
              <ul className="space-y-2">
                <li><span className="text-gray-400 hover:text-green-400 transition-colors">ETL/ELT Pipelines</span></li>
                <li><span className="text-gray-400 hover:text-green-400 transition-colors">Python & PySpark</span></li>
                <li><span className="text-gray-400 hover:text-green-400 transition-colors">Azure Data Platform</span></li>
                <li><span className="text-gray-400 hover:text-green-400 transition-colors">Snowflake Data Warehousing</span></li>
                <li><span className="text-gray-400 hover:text-green-400 transition-colors">HIPAA Compliant Data Handling</span></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2026 VENKATA SESHU. All rights reserved. Built with expertise in Data Engineering & Cloud Analytics.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Footer;

