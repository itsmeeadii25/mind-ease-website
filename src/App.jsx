import React, { useState } from 'react';
import './styles.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [userType, setUserType] = useState('student'); // 'student' or 'counselor'

  const navigateTo = (section) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setActiveSection(userData.type === 'student' ? 'student-dashboard' : 'counselor-dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setActiveSection('home');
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
      <div className="chat-container animate-fadeInUp">
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.sender} animate-slideInLeft`}>
              <span className={`message-bubble ${msg.sender}`}>
                {msg.text}
              </span>
            </div>
          ))}
        </div>
        <div className="chat-input-container">
          <input
            type="text"
            className="chat-input"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
          />
          <button onClick={handleSendMessage} className="send-button hover-scale">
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
      console.log("Booking Details:", bookingDetails);
      setConfirmationMessage(
        `Your ${bookingDetails.sessionType} session on ${bookingDetails.date} at ${bookingDetails.time} has been booked. Confirmation email sent!`
      );
      setBookingDetails({ date: '', time: '', sessionType: '' });
    };

    return (
      <div className="form-container animate-fadeInUp">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="date" className="form-label">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={bookingDetails.date}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="time" className="form-label">Time</label>
            <input
              type="time"
              id="time"
              name="time"
              value={bookingDetails.time}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="sessionType" className="form-label">Session Type</label>
            <select
              id="sessionType"
              name="sessionType"
              value={bookingDetails.sessionType}
              onChange={handleChange}
              className="form-select"
              required
            >
              <option value="">Select a session type</option>
              <option value="Individual Counseling">Individual Counseling</option>
              <option value="Group Therapy">Group Therapy</option>
              <option value="Wellness Coaching">Wellness Coaching</option>
            </select>
          </div>
          <button type="submit" className="submit-button hover-scale">
            Book Session
          </button>
        </form>
        {confirmationMessage && (
          <div className="confirmation-message animate-fadeInUp">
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
      <div className="resource-container animate-fadeInUp">
        {sections.map((section) => (
          <div key={section.type} className="resource-section">
            <h3 className="animate-slideInLeft">{section.title}</h3>
            <div className="resource-grid">
              {resources
                .filter((res) => res.type === section.type)
                .map((resource, index) => (
                  <div key={index} className="resource-card hover-lift animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                    <h4>{resource.title}</h4>
                    <p>{resource.description}</p>
                    <a href={resource.link} className="resource-link">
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
      <div className="support-container animate-fadeInUp">
        <p className="support-description animate-slideInLeft">A safe space to connect with other students.</p>
        <div className="topic-list">
          {topics.map((topic, index) => (
            <div key={topic.id} className="topic-card hover-lift animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
              <h4>{topic.title}</h4>
              <p className="topic-author">Started by {topic.author}</p>
              <div className="topic-stats">
                <span>Replies: {topic.replies}</span>
                <span>Views: {topic.views}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="view-all-button">
          <button className="hover-scale">View All Discussions</button>
        </div>
      </div>
    );
  };

  // Authentication Component
  const Authentication = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      specialty: '',
      experience: '',
      university: '',
      studentId: ''
    });

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      
      if (authMode === 'register') {
        if (formData.password !== formData.confirmPassword) {
          alert('Passwords do not match!');
          return;
        }
        
        // Simulate registration
        const newUser = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          type: userType,
          specialty: formData.specialty,
          experience: formData.experience,
          university: formData.university,
          studentId: formData.studentId
        };
        
        alert(`${userType === 'student' ? 'Student' : 'Counselor'} registered successfully!`);
        handleLogin(newUser);
      } else {
        // Simulate login
        const mockUser = {
          id: 1,
          name: userType === 'student' ? 'John Student' : 'Dr. Sarah Counselor',
          email: 'user@example.com',
          type: userType,
          specialty: userType === 'counselor' ? 'Cognitive Behavioral Therapy' : '',
          experience: userType === 'counselor' ? '5 years' : '',
          university: userType === 'student' ? 'University of Technology' : '',
          studentId: userType === 'student' ? 'STU001' : ''
        };
        
        handleLogin(mockUser);
      }
    };

    return (
      <div className="auth-container animate-fadeInUp">
        <div className="auth-tabs">
          <button 
            className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
            onClick={() => setAuthMode('login')}
          >
            Login
          </button>
          <button 
            className={`auth-tab ${authMode === 'register' ? 'active' : ''}`}
            onClick={() => setAuthMode('register')}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <h3>{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
          
          <div className="user-type-selector">
            <button 
              type="button"
              className={`user-type-btn ${userType === 'student' ? 'active' : ''}`}
              onClick={() => setUserType('student')}
            >
              Student
            </button>
            <button 
              type="button"
              className={`user-type-btn ${userType === 'counselor' ? 'active' : ''}`}
              onClick={() => setUserType('counselor')}
            >
              Counselor
            </button>
          </div>

          {authMode === 'register' && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleInputChange}
                className="auth-input"
                required
              />
              
              {userType === 'student' && (
                <>
                  <input
                    type="text"
                    name="university"
                    placeholder="University"
                    value={formData.university}
                    onChange={handleInputChange}
                    className="auth-input"
                    required
                  />
                  <input
                    type="text"
                    name="studentId"
                    placeholder="Student ID"
                    value={formData.studentId}
                    onChange={handleInputChange}
                    className="auth-input"
                    required
                  />
                </>
              )}
              
              {userType === 'counselor' && (
                <>
                  <input
                    type="text"
                    name="specialty"
                    placeholder="Specialty (e.g., CBT, Anxiety)"
                    value={formData.specialty}
                    onChange={handleInputChange}
                    className="auth-input"
                    required
                  />
                  <input
                    type="text"
                    name="experience"
                    placeholder="Years of Experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="auth-input"
                    required
                  />
                </>
              )}
            </>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            className="auth-input"
            required
          />
          
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            className="auth-input"
            required
          />
          
          {authMode === 'register' && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="auth-input"
              required
            />
          )}

          <button type="submit" className="auth-button">
            {authMode === 'login' ? 'Login' : 'Register'}
          </button>
        </form>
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
      <div className="admin-container animate-fadeInUp">
        <h3 className="admin-header animate-slideInLeft">Overview</h3>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className={`stat-card ${stat.color} hover-lift animate-fadeInUp`} style={{ animationDelay: `${index * 0.1}s` }}>
              <p className={`stat-title ${stat.color}`}>{stat.title}</p>
              <p className={`stat-value ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="charts-grid">
          <div className="chart-placeholder hover-lift animate-fadeInUp">
            <p>Placeholder Chart: User Engagement</p>
          </div>
          <div className="chart-placeholder hover-lift animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <p>Placeholder Chart: Session Trends</p>
          </div>
        </div>
      </div>
    );
  };

  // Student Dashboard Component
  const StudentDashboard = () => {
    const counselors = [
      {
        id: 1,
        name: 'Dr. Sarah Johnson',
        specialty: 'Cognitive Behavioral Therapy',
        rating: 4.8,
        experience: '5 years',
        description: 'Specialized in anxiety and depression management for students.',
        avatar: 'SJ'
      },
      {
        id: 2,
        name: 'Dr. Michael Chen',
        specialty: 'Stress Management',
        rating: 4.9,
        experience: '7 years',
        description: 'Expert in academic stress and time management techniques.',
        avatar: 'MC'
      },
      {
        id: 3,
        name: 'Dr. Emily Rodriguez',
        specialty: 'Relationship Counseling',
        rating: 4.7,
        experience: '4 years',
        description: 'Helps students navigate social relationships and communication.',
        avatar: 'ER'
      }
    ];

    const appointments = [
      {
        id: 1,
        counselor: 'Dr. Sarah Johnson',
        date: '2024-01-15',
        time: '10:00 AM',
        status: 'confirmed',
        type: 'Individual Counseling'
      },
      {
        id: 2,
        counselor: 'Dr. Michael Chen',
        date: '2024-01-20',
        time: '2:00 PM',
        status: 'pending',
        type: 'Stress Management'
      }
    ];

    const progressStats = [
      { label: 'Sessions Completed', value: '8' },
      { label: 'Goals Achieved', value: '5' },
      { label: 'Current Streak', value: '12 days' },
      { label: 'Overall Progress', value: '75%' }
    ];

    return (
      <div className="dashboard-container animate-fadeInUp">
        <div className="dashboard-header">
          <h2 className="dashboard-title">Student Dashboard</h2>
          <div className="user-info">
            <div className="user-avatar">{user.name.charAt(0)}</div>
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>

        <div className="progress-section">
          <h3 className="progress-title">Your Progress</h3>
          <div className="progress-stats">
            {progressStats.map((stat, index) => (
              <div key={index} className="progress-stat hover-lift">
                <div className="progress-stat-number">{stat.value}</div>
                <div className="progress-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="section-header">Available Counselors</h3>
        <div className="counselor-grid">
          {counselors.map((counselor) => (
            <div key={counselor.id} className="counselor-card hover-lift">
              <div className="counselor-header">
                <div className="counselor-avatar">{counselor.avatar}</div>
                <div className="counselor-info">
                  <h4>{counselor.name}</h4>
                  <p className="counselor-specialty">{counselor.specialty}</p>
                </div>
              </div>
              <div className="counselor-rating">
                <span className="stars">★★★★★</span>
                <span>{counselor.rating} ({counselor.experience})</span>
              </div>
              <p className="counselor-description">{counselor.description}</p>
              <button className="book-session-btn">Book Session</button>
            </div>
          ))}
        </div>

        <h3 className="section-header">Your Appointments</h3>
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div key={appointment.id} className="appointment-card hover-lift">
              <div className="appointment-header">
                <h4>{appointment.counselor}</h4>
                <span className={`appointment-status ${appointment.status}`}>
                  {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                </span>
              </div>
              <div className="appointment-details">
                <div className="appointment-detail">
                  <strong>Date:</strong>
                  <span>{appointment.date}</span>
                </div>
                <div className="appointment-detail">
                  <strong>Time:</strong>
                  <span>{appointment.time}</span>
                </div>
                <div className="appointment-detail">
                  <strong>Type:</strong>
                  <span>{appointment.type}</span>
                </div>
              </div>
              <div className="appointment-actions">
                <button className="action-btn primary">Join Session</button>
                <button className="action-btn secondary">Reschedule</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Counselor Dashboard Component
  const CounselorDashboard = () => {
    const appointments = [
      {
        id: 1,
        student: 'John Student',
        date: '2024-01-15',
        time: '10:00 AM',
        status: 'confirmed',
        type: 'Individual Counseling',
        studentId: 'STU001',
        university: 'University of Technology'
      },
      {
        id: 2,
        student: 'Jane Doe',
        date: '2024-01-16',
        time: '2:00 PM',
        status: 'pending',
        type: 'Stress Management',
        studentId: 'STU002',
        university: 'University of Technology'
      },
      {
        id: 3,
        student: 'Mike Smith',
        date: '2024-01-14',
        time: '11:00 AM',
        status: 'completed',
        type: 'Individual Counseling',
        studentId: 'STU003',
        university: 'University of Technology'
      }
    ];

    const counselorStats = [
      { label: 'Total Sessions', value: '45' },
      { label: 'Active Students', value: '12' },
      { label: 'This Month', value: '8' },
      { label: 'Rating', value: '4.8/5' }
    ];

    return (
      <div className="dashboard-container animate-fadeInUp">
        <div className="dashboard-header">
          <h2 className="dashboard-title">Counselor Dashboard</h2>
          <div className="user-info">
            <div className="user-avatar">{user.name.charAt(0)}</div>
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>

        <div className="progress-section">
          <h3 className="progress-title">Your Statistics</h3>
          <div className="progress-stats">
            {counselorStats.map((stat, index) => (
              <div key={index} className="progress-stat hover-lift">
                <div className="progress-stat-number">{stat.value}</div>
                <div className="progress-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="section-header">Appointment Management</h3>
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div key={appointment.id} className="appointment-card hover-lift">
              <div className="appointment-header">
                <h4>{appointment.student}</h4>
                <span className={`appointment-status ${appointment.status}`}>
                  {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                </span>
              </div>
              <div className="appointment-details">
                <div className="appointment-detail">
                  <strong>Date & Time:</strong>
                  <span>{appointment.date} at {appointment.time}</span>
                </div>
                <div className="appointment-detail">
                  <strong>Student ID:</strong>
                  <span>{appointment.studentId}</span>
                </div>
                <div className="appointment-detail">
                  <strong>University:</strong>
                  <span>{appointment.university}</span>
                </div>
                <div className="appointment-detail">
                  <strong>Session Type:</strong>
                  <span>{appointment.type}</span>
                </div>
              </div>
              <div className="appointment-actions">
                {appointment.status === 'pending' && (
                  <>
                    <button className="action-btn primary">Confirm</button>
                    <button className="action-btn secondary">Decline</button>
                  </>
                )}
                {appointment.status === 'confirmed' && (
                  <>
                    <button className="action-btn primary">Start Session</button>
                    <button className="action-btn secondary">Send Message</button>
                  </>
                )}
                {appointment.status === 'completed' && (
                  <>
                    <button className="action-btn primary">View Notes</button>
                    <button className="action-btn secondary">Schedule Follow-up</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">MindEase</h1>
          <div className="nav-links">
            <button onClick={() => navigateTo('home')} className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</button>
            <button onClick={() => navigateTo('chat')} className={`nav-link ${activeSection === 'chat' ? 'active' : ''}`}>Chat</button>
            <button onClick={() => navigateTo('book')} className={`nav-link ${activeSection === 'book' ? 'active' : ''}`}>Book</button>
            <button onClick={() => navigateTo('resources')} className={`nav-link ${activeSection === 'resources' ? 'active' : ''}`}>Resources</button>
            <button onClick={() => navigateTo('support')} className={`nav-link ${activeSection === 'support' ? 'active' : ''}`}>Support</button>
            <button onClick={() => navigateTo('admin')} className={`nav-link ${activeSection === 'admin' ? 'active' : ''}`}>Admin</button>
            {!user && (
              <button onClick={() => navigateTo('auth')} className={`nav-link ${activeSection === 'auth' ? 'active' : ''}`}>Login/Register</button>
            )}
          </div>
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>
        </div>
        {isMobileMenuOpen && (
          <div className="mobile-menu active">
            <button onClick={() => navigateTo('home')} className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</button>
            <button onClick={() => navigateTo('chat')} className={`nav-link ${activeSection === 'chat' ? 'active' : ''}`}>Chat</button>
            <button onClick={() => navigateTo('book')} className={`nav-link ${activeSection === 'book' ? 'active' : ''}`}>Book</button>
            <button onClick={() => navigateTo('resources')} className={`nav-link ${activeSection === 'resources' ? 'active' : ''}`}>Resources</button>
            <button onClick={() => navigateTo('support')} className={`nav-link ${activeSection === 'support' ? 'active' : ''}`}>Support</button>
            <button onClick={() => navigateTo('admin')} className={`nav-link ${activeSection === 'admin' ? 'active' : ''}`}>Admin</button>
            {!user && (
              <button onClick={() => navigateTo('auth')} className={`nav-link ${activeSection === 'auth' ? 'active' : ''}`}>Login/Register</button>
            )}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {activeSection === 'home' && (
            <div className="homepage animate-fadeInUp">
              <h1 className="animate-glow">MindEase</h1>
              <p className="tagline animate-fadeInUp">Simple, stigma-free mental health care for students.</p>
              <button onClick={() => navigateTo('chat')} className="cta-button hover-scale animate-pulse">
                Get Support Now
              </button>

              {/* Introduction Section */}
              <div className="intro-section animate-fadeInUp">
                <h3>Welcome to Your Safe Space</h3>
                <p className="intro-text">
                  College life is an incredible journey, but it can also be challenging. It's easy to feel overwhelmed by academic pressure, social changes, and personal stress. MindEase is a safe, confidential space designed by students for students, providing the support you need, when you need it, without judgment. We're here to help you navigate the ups and downs of student life and thrive.
                </p>
              </div>

              {/* Flash Cards Section */}
              <div className="flash-cards-section">
                <h3 className="section-title animate-slideInLeft">How MindEase Can Help You</h3>
                <div className="flash-cards-grid">
                  
                  {/* AI Support Flash Card */}
                  <div className="flash-card hover-lift">
                    <div className="flash-card-inner">
                      <div className="flash-card-front">
                        <div className="card-icon">🤖</div>
                        <h4>AI-guided First-Aid Support</h4>
                        <p>Talk to MindEase AI</p>
                      </div>
                      <div className="flash-card-back">
                        <h4>Your Confidential Companion</h4>
                        <p>Welcome! I'm your AI companion. I'm here to listen and offer coping strategies. Remember, I am a first-aid tool and not a substitute for professional care. If you're in crisis, please connect with a professional.</p>
                        <button onClick={() => navigateTo('chat')} className="card-action-btn">
                          Start Chat
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Professional Counseling Flash Card */}
                  <div className="flash-card hover-lift">
                    <div className="flash-card-inner">
                      <div className="flash-card-front">
                        <div className="card-icon">👩‍⚕️</div>
                        <h4>Professional Counseling</h4>
                        <p>Connect with Licensed Counselors</p>
                      </div>
                      <div className="flash-card-back">
                        <h4>Expert Mental Health Support</h4>
                        <p>Access qualified counselors and therapists who specialize in student mental health. Book confidential sessions and get personalized support for your unique challenges.</p>
                        <button onClick={() => navigateTo('book')} className="card-action-btn">
                          Book Session
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Peer Support Flash Card */}
                  <div className="flash-card hover-lift">
                    <div className="flash-card-inner">
                      <div className="flash-card-front">
                        <div className="card-icon">👥</div>
                        <h4>Peer Support Platform</h4>
                        <p>Connect with Fellow Students</p>
                      </div>
                      <div className="flash-card-back">
                        <h4>A Safe Space to Connect</h4>
                        <p>Join discussions with other students who understand what you're going through. Share experiences, get advice, and build a supportive community.</p>
                        <button onClick={() => navigateTo('support')} className="card-action-btn">
                          Join Community
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Resources Flash Card */}
                  <div className="flash-card hover-lift">
                    <div className="flash-card-inner">
                      <div className="flash-card-front">
                        <div className="card-icon">📚</div>
                        <h4>Mental Wellness Resources</h4>
                        <p>Educational Content & Tools</p>
                      </div>
                      <div className="flash-card-back">
                        <h4>Learn & Grow</h4>
                        <p>Access videos, audio guides, and wellness resources designed specifically for students. Learn coping strategies, mindfulness techniques, and mental health awareness.</p>
                        <button onClick={() => navigateTo('resources')} className="card-action-btn">
                          Explore Resources
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Progress Tracking Flash Card */}
                  <div className="flash-card hover-lift">
                    <div className="flash-card-inner">
                      <div className="flash-card-front">
                        <div className="card-icon">📊</div>
                        <h4>Progress Tracking</h4>
                        <p>Monitor Your Mental Health Journey</p>
                      </div>
                      <div className="flash-card-back">
                        <h4>Track Your Growth</h4>
                        <p>Monitor your mental health progress, set goals, and celebrate achievements. Keep track of your sessions, mood patterns, and personal development.</p>
                        <button onClick={() => navigateTo('auth')} className="card-action-btn">
                          Get Started
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 24/7 Support Flash Card */}
                  <div className="flash-card hover-lift">
                    <div className="flash-card-inner">
                      <div className="flash-card-front">
                        <div className="card-icon">🕐</div>
                        <h4>24/7 Availability</h4>
                        <p>Support When You Need It</p>
                      </div>
                      <div className="flash-card-back">
                        <h4>Always Here for You</h4>
                        <p>Whether it's 3 AM stress or midday anxiety, MindEase is always available. Our AI companion never sleeps, and our community is always ready to help.</p>
                        <button onClick={() => navigateTo('chat')} className="card-action-btn">
                          Get Help Now
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Mission Section */}
              <div className="mission-section animate-fadeInUp">
                <h3>Our Mission</h3>
                <p>
                  At MindEase, we believe that every student deserves access to mental health support without judgment. Our platform provides a safe, confidential, and easy-to-use space for students to explore their mental well-being, access resources, and connect with support.
                </p>
                <p>
                  We are committed to reducing the stigma surrounding mental health and empowering students to take proactive steps towards a healthier mind.
                </p>
              </div>
            </div>
          )}

          {activeSection === 'auth' && <Authentication />}
          {activeSection === 'student-dashboard' && <StudentDashboard />}
          {activeSection === 'counselor-dashboard' && <CounselorDashboard />}

          {activeSection === 'chat' && (
            <div>
              <h2 className="section-header animate-slideInLeft">AI-guided First-Aid Support</h2>
              <ChatBot />
            </div>
          )}

          {activeSection === 'book' && (
            <div>
              <h2 className="section-header animate-slideInLeft">Confidential Booking System</h2>
              <BookingForm />
            </div>
          )}

          {activeSection === 'resources' && (
            <div>
              <h2 className="section-header animate-slideInLeft">Psychoeducational Resource Hub</h2>
              <ResourceHub />
            </div>
          )}

          {activeSection === 'support' && (
            <div>
              <h2 className="section-header animate-slideInLeft">Peer Support Platform</h2>
              <PeerSupport />
            </div>
          )}

          {activeSection === 'admin' && (
            <div>
              <h2 className="section-header animate-slideInLeft">Admin Dashboard</h2>
              <AdminDashboard />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;