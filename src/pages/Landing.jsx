import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import {
  FiArrowRight,
  FiShield,
  FiClock,
  FiInbox,
  FiBarChart2,
  FiUsers,
  FiCheckCircle,
  FiChevronDown,
  FiChevronUp,
  FiSun,
  FiMoon,
  FiZap,
  FiRefreshCw,
} from 'react-icons/fi';
import { useState } from 'react';

const features = [
  { icon: FiInbox, title: 'Easy Submission', description: 'Submit IT complaints quickly with a simple and intuitive form.' },
  { icon: FiClock, title: 'Real-time Tracking', description: 'Track the status of your complaints from submission to resolution.' },
  { icon: FiShield, title: 'Role-based Access', description: 'Secure authentication with admin and employee role separation.' },
  { icon: FiBarChart2, title: 'Analytics & Reports', description: 'Comprehensive dashboard with statistics and detailed reports.' },
  { icon: FiUsers, title: 'Team Management', description: 'Admins can manage employee accounts and assign complaints.' },
  { icon: FiZap, title: 'Fast Resolution', description: 'Streamlined workflow ensures quick complaint handling and resolution.' },
];

const workflow = [
  { step: '01', title: 'Submit', description: 'Employee submits an IT complaint with details and description.' },
  { step: '02', title: 'Review', description: 'Admin reviews the complaint and assigns it a priority.' },
  { step: '03', title: 'Process', description: 'Admin handles the complaint and adds progress notes.' },
  { step: '04', title: 'Resolve', description: 'Complaint is marked as done with resolution details.' },
];

const benefits = [
  'Streamlined IT support workflow',
  'Transparent complaint tracking',
  'Detailed handling notes and history',
  'Role-based dashboard views',
  'Dark mode support',
  'Responsive on all devices',
];

const faqData = [
  { question: 'How do I submit a complaint?', answer: 'Log in as an employee, navigate to My Complaints, and click "New Complaint". Fill in the title and description, then submit.' },
  { question: 'How can I track my complaint status?', answer: 'Your complaint status is displayed in the complaints table. You can click on any complaint to see detailed information and admin handling notes.' },
  { question: 'What roles are available?', answer: 'There are two roles: Admin (manages complaints, employees, and system settings) and Employee (submits complaints and views their own history).' },
  { question: 'Can I edit my profile?', answer: 'Yes, navigate to Profile or Settings to update your personal information and change your password.' },
  { question: 'Is there a dark mode?', answer: 'Yes, you can toggle between light and dark mode from the sidebar or settings page.' },
];

export default function Landing() {
  const { theme, toggleTheme } = useTheme();
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-200">
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Logo" className="w-9 h-9 rounded-xl object-cover" />
              <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">IT Helpdesk</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all"
              >
                {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
              </button>
              <Link to="/login" className="btn-primary">
                <span>Sign In</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-blue-50 dark:from-gray-950 dark:to-gray-900" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 dark:bg-primary-800/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-300/20 dark:bg-primary-700/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight animate-slide-up">
              Streamline Your IT Support Workflow
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
              A modern helpdesk system designed for IT support operations. Efficiently submit, track, and resolve IT issues using role-based dashboards and real-time status updates.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link to="/login" className="btn-primary px-8 py-3 text-base">
                <span>Get Started</span>
                <FiArrowRight className="w-5 h-5" />
              </Link>
              <a href="#features" className="btn-secondary px-8 py-3 text-base">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">About the IT Helpdesk</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              The IT Helpdesk is an internal complaint management system built to simplify IT support operations. It provides a centralized platform for employees to report issues and for administrators to manage and resolve them efficiently.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FiInbox, title: 'Centralized Hub', desc: 'All IT complaints in one place, organized and easy to manage.' },
              { icon: FiRefreshCw, title: 'Transparent Process', desc: 'Every step is tracked from submission to resolution.' },
              { icon: FiShield, title: 'Secure & Private', desc: 'Role-based access ensures data privacy and security.' },
            ].map((item) => (
              <div key={item.title} className="card p-8 text-center hover:shadow-md transition-shadow duration-300">
                <div className="inline-flex p-3 rounded-2xl bg-primary-50 dark:bg-primary-900/20 text-primary-500 mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20 sm:py-28 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Powerful Features</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              Everything you need for efficient IT support management.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="card p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="inline-flex p-3 rounded-2xl bg-primary-50 dark:bg-primary-900/20 text-primary-500 mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">How It Works</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              A simple four-step workflow to resolve IT issues.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflow.map((step) => (
              <div key={step.step} className="text-center relative">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-500 text-white text-xl font-extrabold mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="py-20 sm:py-28 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
                Why Choose Our Helpdesk?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Built specifically for internal company use, our helpdesk system offers a clean, efficient, and modern approach to IT support management.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <div className="p-1 rounded-full bg-primary-100 dark:bg-primary-900/30">
                      <FiCheckCircle className="w-4 h-4 text-primary-500" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-8 bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/10 border-primary-100 dark:border-primary-800">
              <div className="space-y-6">
                {[
                  { label: 'Active Complaints', value: '24', color: 'bg-blue-500' },
                  { label: 'Resolved This Month', value: '156', color: 'bg-emerald-500' },
                  { label: 'Avg. Resolution Time', value: '2.4h', color: 'bg-amber-500' },
                  { label: 'Satisfaction Rate', value: '98%', color: 'bg-primary-500' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${stat.color}`} />
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{stat.label}</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">FAQ</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              Frequently asked questions about the helpdesk system.
            </p>
          </div>
          <div className="space-y-3">
            {faqData.map((faq, index) => (
              <div key={index} className="card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-sm font-bold text-gray-900 dark:text-white pr-4">{faq.question}</span>
                  {openFaq === index ? (
                    <FiChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  ) : (
                    <FiChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-800">
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed pt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <footer className="bg-primary-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Logo" className="w-9 h-9 rounded-xl object-cover bg-white" />
              <div>
                <span className="text-lg font-bold text-white tracking-tight">IT Helpdesk</span>
                <p className="text-xs text-primary-100">Program IT Support</p>
              </div>
            </div>
            <p className="text-sm text-primary-100">
              &copy; {new Date().getFullYear()} Program IT Support. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
