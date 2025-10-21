// import React from "react";
import { Download, Eye, FileText, Award, Calendar, MapPin } from "lucide-react";

const Resume = () => {
  // Google Drive file ID
  const googleDriveFileId = "1SEH_qDvXtngZxYSFb9dlEZFylykC-L_p";

  // Preview link (Google Drive viewer)
  const googleDrivePreviewUrl = `https://drive.google.com/file/d/${googleDriveFileId}/preview`;

  // Direct download link
  const googleDriveDownloadUrl = `https://drive.google.com/uc?export=download&id=${googleDriveFileId}`;

  return (
    <section id="resume" className="section-padding bg-navy-50 dark:bg-navy-950">
      <div className="container-padding">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-white mb-6">
            Resume
          </h2>
          <div className="w-24 h-1 bg-teal-600 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-navy-700 dark:text-navy-300 max-w-3xl mx-auto">
            Download my resume to learn more about my professional experience and
            qualifications
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="card p-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="bg-teal-100 dark:bg-teal-900/30 p-6 rounded-2xl">
                  <FileText size={40} className="text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-2">
                    Nalain Haider - Full Stack Developer Resume
                  </h3>
                  <p className="text-navy-600 dark:text-navy-300 text-lg">
                    Complete overview of my skills, experience, and education background
                  </p>
                </div>
              </div>

              {/* ✅ Fixed Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {/* View Resume (Google Drive preview in new tab) */}
                <a
                  href={googleDrivePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center justify-center gap-2"
                >
                  <Eye size={20} />
                  <span>View Resume</span>
                </a>

                {/* Download Resume */}
                <a
                  href={googleDriveDownloadUrl}
                  className="btn-primary flex items-center justify-center gap-2"
                >
                  <Download size={20} />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-navy-700">
              <h4 className="text-2xl font-bold text-navy-900 dark:text-white mb-8 text-center">
                Quick Overview
              </h4>
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                      <Award size={20} className="text-teal-600 dark:text-teal-400" />
                    </div>
                    <h5 className="font-bold text-navy-900 dark:text-white">Experience</h5>
                  </div>
                  <p className="text-navy-600 dark:text-navy-300">2+ years in web development</p>
                  <p className="text-navy-500 dark:text-navy-400 text-sm mt-1">
                    Specializing in MERN stack
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                      <Calendar size={20} className="text-teal-600 dark:text-teal-400" />
                    </div>
                    <h5 className="font-bold text-navy-900 dark:text-white">Education</h5>
                  </div>
                  <p className="text-navy-600 dark:text-navy-300">Bachelor of Science</p>
                  <p className="text-navy-500 dark:text-navy-400 text-sm mt-1">
                    Information Technology
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                      <MapPin size={20} className="text-teal-600 dark:text-teal-400" />
                    </div>
                    <h5 className="font-bold text-navy-900 dark:text-white">Location</h5>
                  </div>
                  <p className="text-navy-600 dark:text-navy-300">Gujranwala, Pakistan</p>
                  <p className="text-navy-500 dark:text-navy-400 text-sm mt-1">Open to remote work</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
