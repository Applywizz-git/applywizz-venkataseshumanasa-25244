import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const About = () => {
  const certificationSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Me */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="section-divider mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Senior Data Engineer with 5 years of experience in high-performance ETL/ELT pipelines, distributed processing, and cloud data warehousing for enterprise healthcare analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-full h-96 rounded-2xl overflow-hidden border border-gray-700">
              <img src="images/project2.png" alt="About Me" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-6">Building Scalable Data Foundations</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              I'm VENKATA SESHU, a Data Engineer dedicated to engineering robust data platforms that power healthcare analytics and decision-making. I specialize in Azure, Databricks, and Snowflake.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I have a proven track record of reducing batch processing times by 30% and maintaining 99% accuracy across complex claims and eligibility datasets while ensuring HIPAA compliance.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-2xl font-bold gradient-text mb-2">5+</h4>
                <p className="text-gray-400">Years of Experience</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold gradient-text mb-2">20M+</h4>
                <p className="text-gray-400">Records Processed Annually</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold gradient-text mb-2">35%</h4>
                <p className="text-gray-400">Improved Data Availability</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold gradient-text mb-2">99%</h4>
                <p className="text-gray-400">Data Validation Accuracy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mb-16 mt-20">
          <h3 className="text-3xl lg:text-5xl font-bold text-center mb-8">
            Edu<span className="gradient-text">cation</span>
          </h3>
          <div className="grid md:grid-cols-1 gap-8">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-white mb-1">Masters in Data Science</h4>
              <p className="text-gray-400">Wichita State University | USA</p>
              <p className="text-gray-500 text-sm mt-1">Jan 2022 - May 2023</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-white mb-1">Bachelors of Technology in ECE</h4>
              <p className="text-gray-400">Malla Reddy Engineering College for Women | India</p>
              <p className="text-gray-500 text-sm mt-1">Aug 2015 - May 2019</p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16 mt-20">
          <h3 className="text-3xl lg:text-5xl font-bold text-center mb-8">
            Certifi<span className="gradient-text">cations</span>
          </h3>
          <Slider {...certificationSettings}>
            {[
              {
                title: "Power BI Data Analyst Associate",
                provider: "Microsoft Certified",
              },
              {
                title: "Data Engineering Professional",
                provider: "IBM | Coursera",
              },
              {
                title: "GCP Data Engineering Professional",
                provider: "Google | Coursera",
              },
              {
                title: "Learning Apache Spark",
                provider: "LinkedIn Learning",
              },
              {
                title: "Azure Data Engineering: Data Factory",
                provider: "LinkedIn Learning",
              },
            ].map((cert, index) => (
              <div className="px-1" key={index}>
                <div
                  className="w-72 h-72 mx-auto bg-gray-800 p-6 flex flex-col justify-center items-center text-center rounded-full border border-transparent bg-clip-padding hover:shadow-lg transition duration-300"
                  style={{
                    borderImage: "linear-gradient(135deg, #ff5100ff, #009dffff) 1",
                    borderWidth: "1px",
                    borderStyle: "solid",
                  }}
                >
                  <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full mb-2">Certified</span>
                  <h4 className="text-xl font-semibold text-white mb-2">{cert.title}</h4>
                  <p className="text-gray-400">{cert.provider}</p>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Experience */}
        <div className="mb-16 mt-20">
          <h3 className="text-3xl lg:text-5xl font-bold text-center mb-8">
            Ex<span className="gradient-text">perience</span>
          </h3>
          <div className="grid md:grid-cols-1 gap-8">
            <div className="px-4">
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:shadow-lg transition text-center">
                <h4 className="text-xl font-semibold text-white mb-1">Senior Data Engineer</h4>
                <p className="text-gray-400">Blue Cross Blue Shield of Michigan | Detroit, MI</p>
                <p className="text-gray-500 text-sm mt-1">Oct 2023 - Present</p>
                <p className="text-gray-400 mt-4">
                  Reengineered ETL pipelines in Databricks using PySpark/SQL to process 20M+ healthcare records, improving analytics availability by 35% and query performance by 30%.
                </p>
              </div>
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:shadow-lg transition text-center mt-8">
                <h4 className="text-xl font-semibold text-white mb-1">Data Engineer</h4>
                <p className="text-gray-400">Tata Consultancy Services | India</p>
                <p className="text-gray-500 text-sm mt-1">Aug 2019 - Dec 2021</p>
                <p className="text-gray-400 mt-4">
                  Built ETL pipelines to ingest ERP/financial datasets, achieving 99% accuracy and reducing manual data prep time through advanced SQL modeling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


