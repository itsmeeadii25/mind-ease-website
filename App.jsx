import React, { useState } from 'react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateTo = (section) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
  };

  // ChatBot Component
  const ChatBot = () => {
    const [messages, setMessages] = useState([
      { id: 1, text: "Hi there! I'm MindEase AI, your first-aid support. I can provide general guidance and resources, but I am not a substitute for professional help. How can I assist you today?", sender: "ai" },
    ]);
    const [input, setInput] = useState('');

    const handleSendMessage = () => {
      if (input.trim() === '') return;

      const newUserMessage = { id: messages.length + 1, text: input, sender: "user" };
      setMessages((prevMessages) => [...prevMessages, newUserMessage]);
      setInput('');

      // Simulate AI response
      setTimeout(() => {
        const aiResponse = { id: messages.length + 2, text: "Thank you for sharing. Remember, if you're feeling overwhelmed, please reach out to a professional. Here's a resource that might help: [Link to resource]", sender: "ai" };
        setMessages((prevMessages) => [...prevMessages, aiResponse]);
      }, 1000);
    };

    return (
      <div className="flex flex-col h-[70vh] bg-white rounded-lg shadow-xl p-4">
        <div className="flex-1 overflow-y-auto mb-4 p-2 border rounded-lg bg-gray-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`mb-2 ${msg.sender === "user" ? "text-right" : "text-left"}`}
            >
              <span
                className={`inline-block p-3 rounded-lg ${msg.sender === "user"
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-300 text-gray-800"
                }`}
              >
                {msg.text}
              </span>
            </div>
          ))}
        </div>
        <div className="flex">
          <input
            type="text"
            className="flex-1 border rounded-lg p-3 mr-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
          />
          <button
            onClick={handleSendMessage}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
          >
            Send
          </button>
        </div>
      </div>
    );
  };

  // BookingForm Component
  const BookingForm = () => {
    const [bookingDetails, setBookingDetails] = useState({
      date: '',
      time: '',
      sessionType: '',
    });
    const [confirmationMessage, setConfirmationMessage] = useState('');

    const handleChange = (e) => {
      const { name, value } = e.target;
      setBookingDetails((prevDetails) => ({ ...prevDetails, [name]: value }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      // Placeholder for submission logic
      console.log("Booking Details:", bookingDetails);
      setConfirmationMessage(
        `Your ${bookingDetails.sessionType} session on ${bookingDetails.date} at ${bookingDetails.time} has been booked. Confirmation email sent!`
      );
      setBookingDetails({ date: '', time: '', sessionType: '' }); // Clear form
    };

    return (
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-lg mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="date" className="block text-gray-700 font-semibold mb-2">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={bookingDetails.date}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="time" className="block text-gray-700 font-semibold mb-2">Time</label>
            <input
              type="time"
              id="time"
              name="time"
              value={bookingDetails.time}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="sessionType" className="block text-gray-700 font-semibold mb-2">Session Type</label>
            <select
              id="sessionType"
              name="sessionType"
              value={bookingDetails.sessionType}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Select a session type</option>
              <option value="Individual Counseling">Individual Counseling</option>
              <option value="Group Therapy">Group Therapy</option>
              <option value="Wellness Coaching">Wellness Coaching</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            Book Session
          </button>
        </form>
        {confirmationMessage && (
          <div className="mt-6 p-4 bg-green-100 text-green-800 rounded-lg text-center">
            {confirmationMessage}
          </div>
        )}
      </div>
    );
  };

  // ResourceHub Component
  const ResourceHub = () => {
    const resources = [
      { type: 'Videos', title: 'Understanding Anxiety', description: 'Learn about the symptoms and coping mechanisms for anxiety.', link: '#' },
      { type: 'Videos', title: 'Mindfulness for Stress', description: 'Guided video to help you practice mindfulness.', link: '#' },
      { type: 'Relaxation Audio', title: 'Deep Breathing Exercise', description: 'An audio guide for calming deep breathing techniques.', link: '#' },
      { type: 'Relaxation Audio', title: 'Nature Sounds for Sleep', description: 'Relaxing nature sounds to aid in better sleep.', link: '#' },
      { type: 'Mental Wellness Guides', title: 'Building Resilience', description: 'A comprehensive guide to developing mental resilience.', link: '#' },
      { type: 'Mental Wellness Guides', title: 'Managing Academic Stress', description: 'Tips and strategies for students to cope with academic pressures.', link: '#' },
    ];

    const sections = [
      { title: 'Videos', type: 'Videos' },
      { title: 'Relaxation Audio', type: 'Relaxation Audio' },
      { title: 'Mental Wellness Guides', type: 'Mental Wellness Guides' },
    ];

    return (
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-4xl mx-auto">
        {sections.map((section) => (
          <div key={section.type} className="mb-10">
            <h3 className="text-3xl font-bold text-indigo-700 mb-6 border-b-2 border-indigo-200 pb-2">
              {section.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources
                .filter((res) => res.type === section.type)
                .map((resource, index) => (
                  <div key={index} className="bg-gray-50 p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">{resource.title}</h4>
                    <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
                    <a
                      href={resource.link}
                      className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
                    >
                      View Resource
                    </a>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  // PeerSupport Component
  const PeerSupport = () => {
    const topics = [
      { id: 1, title: 'Coping with Exam Stress', author: 'StudentX', replies: 15, views: 230 },
      { id: 2, title: 'Balancing Studies and Social Life', author: 'StudyBuddy', replies: 8, views: 180 },
      { id: 3, title: 'Finding Motivation During Tough Times', author: 'HopefulHeart', replies: 22, views: 310 },
      { id: 4, title: 'Dealing with Loneliness in College', author: 'ConnectMe', replies: 12, views: 150 },
    ];

    return (
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-3xl mx-auto">
        <p className="text-center text-gray-600 italic mb-8">A safe space to connect with other students.</p>
        <div className="space-y-4">
          {topics.map((topic) => (
            <div key={topic.id} className="bg-gray-50 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <h4 className="text-xl font-semibold text-gray-800 mb-1">{topic.title}</h4>
              <p className="text-sm text-gray-600 mb-2">Started by {topic.author}</p>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Replies: {topic.replies}</span>
                <span>Views: {topic.views}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
            View All Discussions
          </button>
        </div>
      </div>
    );
  };

  // AdminDashboard Component
  const AdminDashboard = () => {
    const stats = [
      { title: 'Total Users', value: '1,234', color: 'blue' },
      { title: 'Sessions Booked', value: '567', color: 'green' },
      { title: 'Active Chat Sessions', value: '89', color: 'yellow' },
      { title: 'New Resources Added', value: '23', color: 'red' },
    ];

    return (
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-indigo-700 mb-6 border-b-2 border-indigo-200 pb-2">Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className={`bg-${stat.color}-100 p-5 rounded-lg shadow-md`}>
              <p className={`text-sm font-medium text-${stat.color}-700`}>{stat.title}</p>
              <p className={`text-3xl font-bold text-${stat.color}-800 mt-2`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-5 rounded-lg shadow-md h-64 flex items-center justify-center">
            <p className="text-xl text-gray-500">Placeholder Chart: User Engagement</p>
          </div>
          <div className="bg-gray-50 p-5 rounded-lg shadow-md h-64 flex items-center justify-center">
            <p className="text-xl text-gray-500">Placeholder Chart: Session Trends</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md p-4 fixed w-full top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-700">MindEase</h1>
          <div className="space-x-4 hidden md:flex">
            <button onClick={() => navigateTo('home')} className={`text-gray-600 hover:text-indigo-700 ${activeSection === 'home' ? 'font-bold' : ''}`}>Home</button>
            <button onClick={() => navigateTo('chat')} className={`text-gray-600 hover:text-indigo-700 ${activeSection === 'chat' ? 'font-bold' : ''}`}>Chat</button>
            <button onClick={() => navigateTo('book')} className={`text-gray-600 hover:text-indigo-700 ${activeSection === 'book' ? 'font-bold' : ''}`}>Book</button>
            <button onClick={() => navigateTo('resources')} className={`text-gray-600 hover:text-indigo-700 ${activeSection === 'resources' ? 'font-bold' : ''}`}>Resources</button>
            <button onClick={() => navigateTo('support')} className={`text-gray-600 hover:text-indigo-700 ${activeSection === 'support' ? 'font-bold' : ''}`}>Support</button>
            <button onClick={() => navigateTo('admin')} className={`text-gray-600 hover:text-indigo-700 ${activeSection === 'admin' ? 'font-bold' : ''}`}>Admin</button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 hover:text-indigo-700 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <button onClick={() => navigateTo('home')} className={`block w-full text-left p-2 rounded-md text-gray-600 hover:bg-gray-100 ${activeSection === 'home' ? 'font-bold bg-gray-100' : ''}`}>Home</button>
            <button onClick={() => navigateTo('chat')} className={`block w-full text-left p-2 rounded-md text-gray-600 hover:bg-gray-100 ${activeSection === 'chat' ? 'font-bold bg-gray-100' : ''}`}>Chat</button>
            <button onClick={() => navigateTo('book')} className={`block w-full text-left p-2 rounded-md text-gray-600 hover:bg-gray-100 ${activeSection === 'book' ? 'font-bold bg-gray-100' : ''}`}>Book</button>
            <button onClick={() => navigateTo('resources')} className={`block w-full text-left p-2 rounded-md text-gray-600 hover:bg-gray-100 ${activeSection === 'resources' ? 'font-bold bg-gray-100' : ''}`}>Resources</button>
            <button onClick={() => navigateTo('support')} className={`block w-full text-left p-2 rounded-md text-gray-600 hover:bg-gray-100 ${activeSection === 'support' ? 'font-bold bg-gray-100' : ''}`}>Support</button>
            <button onClick={() => navigateTo('admin')} className={`block w-full text-left p-2 rounded-md text-gray-600 hover:bg-gray-100 ${activeSection === 'admin' ? 'font-bold bg-gray-100' : ''}`}>Admin</button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {activeSection === 'home' && (
          <section id="home" className="container mx-auto p-8 text-center bg-white rounded-lg shadow-xl mt-8">
            <h2 className="text-5xl font-extrabold text-indigo-800 mb-4 animate-fadeIn">MindEase</h2>
            <p className="text-xl text-gray-700 mb-8 animate-fadeIn delay-100">Simple, stigma-free mental health care for students.</p>
            <button
              onClick={() => navigateTo('chat')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 animate-bounceIn"
            >
              Get Support Now
            </button>

            <div className="mt-16 text-left max-w-2xl mx-auto animate-fadeIn delay-200">
              <h3 className="text-3xl font-bold text-indigo-700 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                At MindEase, we believe that every student deserves access to mental health support without judgment. Our platform provides a safe, confidential, and easy-to-use space for students to explore their mental well-being, access resources, and connect with support.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                We are committed to reducing the stigma surrounding mental health and empowering students to take proactive steps towards a healthier mind.
              </p>
            </div>
          </section>
        )}

        {activeSection === 'chat' && (
          <section id="chat" className="container mx-auto p-8 mt-8">
            <h2 className="text-4xl font-bold text-center text-indigo-800 mb-8">AI-guided First-Aid Support</h2>
            <ChatBot />
          </section>
        )}

        {activeSection === 'book' && (
          <section id="book" className="container mx-auto p-8 mt-8">
            <h2 className="text-4xl font-bold text-center text-indigo-800 mb-8">Confidential Booking System</h2>
            <BookingForm />
          </section>
        )}

        {activeSection === 'resources' && (
          <section id="resources" className="container mx-auto p-8 mt-8">
            <h2 className="text-4xl font-bold text-center text-indigo-800 mb-8">Psychoeducational Resource Hub</h2>
            <ResourceHub />
          </section>
        )}

        {activeSection === 'support' && (
          <section id="support" className="container mx-auto p-8 mt-8">
            <h2 className="text-4xl font-bold text-center text-indigo-800 mb-8">Peer Support Platform</h2>
            <PeerSupport />
          </section>
        )}

        {activeSection === 'admin' && (
          <section id="admin" className="container mx-auto p-8 mt-8">
            <h2 className="text-4xl font-bold text-center text-indigo-800 mb-8">Admin Dashboard</h2>
            <AdminDashboard />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
