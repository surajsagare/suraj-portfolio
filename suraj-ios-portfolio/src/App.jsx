export default function PortfolioWebsite() {
  const experiences = [
    {
      company: 'e& (formerly Etisalat Group)',
      role: 'Sr iOS Freelancer / Consultant',
      achievements: [
        'Improved app startup time by 45% for telecom-scale mobile applications.',
        'Worked on SwiftUI + MVVM-C architecture for SMB applications.',
        'Contributed to applications with 10M+ downloads.'
      ]
    },
    {
      company: 'R Systems International',
      role: 'Senior iOS Engineer',
      achievements: [
        'Reduced crash rate from 3.3% to 0.7%.',
        'Delivered features used by 10M+ monthly active users.',
        'Built scalable video calling solutions using SwiftUI and Objective-C.'
      ]
    },
    {
      company: 'TechMahindra',
      role: 'Lead iOS Developer',
      achievements: [
        'Improved app startup time by 35%.',
        'Led 8 iOS developers across 3 countries.',
        'Reduced API latency by 40% using caching strategies.'
      ]
    },
    {
      company: 'GlobalLogic',
      role: 'Senior iOS Developer',
      achievements: [
        'Developed enterprise-grade applications using RxSwift and VIPER.',
        'Built award-winning HILTI POC with voice and 3D features.',
        'Worked on Apple TV OTT proof-of-concept applications.'
      ]
    }
  ]

  const skills = [
    'Swift',
    'SwiftUI',
    'UIKit',
    'Objective-C',
    'MVVM',
    'VIPER',
    'Clean Swift',
    'RxSwift',
    'Combine',
    'Firebase',
    'Core Data',
    'CI/CD',
    'GitLab Pipelines',
    'Jenkins',
    'Realm',
    'REST APIs'
  ]

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <section className="max-w-6xl mx-auto py-20">
        <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-4">
          Senior iOS Engineer
        </p>

        <h1 className="text-6xl font-bold mb-6">
          Suraj Sagare
        </h1>

        <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-10">
          12+ years of experience building scalable iOS applications for telecom,
          enterprise, sports, OTT, healthcare, and video communication domains.
        </p>

        <div className="grid md:grid-cols-4 gap-4 mb-20">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-4xl font-bold">12+</h3>
            <p className="text-gray-400">Years Experience</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-4xl font-bold">10M+</h3>
            <p className="text-gray-400">Downloads</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-4xl font-bold">45%</h3>
            <p className="text-gray-400">Startup Improvement</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-4xl font-bold">40%</h3>
            <p className="text-gray-400">API Latency Reduction</p>
          </div>
        </div>

        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-8">Technical Skills</h2>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-4xl font-bold mb-8">Professional Experience</h2>

          <div className="space-y-8">
            {experiences.map((exp) => (
              <div
                key={exp.company}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <h3 className="text-2xl font-bold">{exp.company}</h3>
                <p className="text-gray-400 mb-6">{exp.role}</p>

                <ul className="space-y-3 text-gray-300">
                  {exp.achievements.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </section>
    </div>
  )
}
