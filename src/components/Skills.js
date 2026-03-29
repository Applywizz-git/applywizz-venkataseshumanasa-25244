import React from 'react';

const Skills = () => {
  const skillsData = [
    {
      icon: "fas fa-code",
      color: "text-blue-400",
      title: "Programming & Languages",
      description: "Expertise in distributed processing and database querying languages.",
      skills: [
        { name: "Python" },
        { name: "SQL (T-SQL, PL/SQL)" },
        { name: "PySpark" },
        { name: "Scala (Basics)" }
      ]
    },
    {
      icon: "fas fa-database",
      color: "text-green-400",
      title: "Big Data & Distributed Processing",
      description: "Designing high-performance data processing engines and unified storage.",
      skills: [
        { name: "Apache Spark" },
        { name: "Databricks" },
        { name: "Delta Lake" },
        { name: "Hadoop Ecosystem" }
      ]
    },
    {
      icon: "fas fa-cloud",
      color: "text-yellow-400",
      title: "Cloud Data Platforms",
      description: "Cloud-native architecture and data lake management on Microsoft Azure.",
      skills: [
        { name: "Azure Data Factory" },
        { name: "Azure Synapse" },
        { name: "ADLS Gen2" },
        { name: "Azure Key Vault" }
      ]
    },
    {
      icon: "fas fa-warehouse",
      color: "text-indigo-400",
      title: "Data Warehousing",
      description: "Building analytics-ready datasets with advanced dimensional modeling.",
      skills: [
        { name: "Snowflake" },
        { name: "Azure Synapse Analytics" },
        { name: "SQL Server" },
        { name: "Dimensional Modeling" }
      ]
    },
    {
      icon: "fas fa-cogs",
      color: "text-purple-400",
      title: "Orchestration & DevOps",
      description: "Automating data lifecycles with CI/CD and workflow management.",
      skills: [
        { name: "Apache Airflow" },
        { name: "ADF Triggers" },
        { name: "GitHub Actions" },
        { name: "CI/CD Pipelines" }
      ]
    },
    {
      icon: "fas fa-shield-alt",
      color: "text-red-400",
      title: "Governance & Compliance",
      description: "Ensuring data integrity and security in regulated healthcare environments.",
      skills: [
        { name: "HIPAA Compliance" },
        { name: "PHI Data Handling" },
        { name: "Data Validation" },
        { name: "Data Lineage" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="section-divider mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Technical expertise in building scalable data pipelines, optimizing cloud data platforms, and ensuring healthcare data compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((skill, index) => (
            <div key={index} className="skill-card p-8 rounded-2xl hover-glow">
              <div className={`text-4xl ${skill.color} mb-4`}>
                <i className={skill.icon}></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">{skill.title}</h3>
              <p className="text-gray-400 mb-6">{skill.description}</p>
              <div className="flex flex-wrap gap-2">
                {skill.skills.map((item, idx) => (
                  <span key={idx} className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300 border border-gray-700">
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

