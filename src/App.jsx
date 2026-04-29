import React, { useState, useMemo } from 'react';
import { 
  LogOut, User, BookOpen, Star, MessageSquare, 
  ShieldCheck, Users, LayoutDashboard, PlusCircle, 
  CheckCircle, AlertCircle
} from 'lucide-react';
const INITIAL_USERS = [
  { id: 1, name: "Bhavya Kuryawat", email: "b240040@nitsikkim.ac.in", role: "student", password: "password" },
  { id: 2, name: "Sanjeev Kr. Gupta", email: "b240024@nitsikkim.ac.in", role: "student", password: "password" },
  { id: 3, name: "Dr. Pankaj Kumar Kesarwani", email: "pankajkeserwani@nitsikkim.ac.in", role: "faculty", password: "password", dept: "Computer Science" },
  { id: 4, name: "Dr. Krishna Kumar", email: "krishnakumar@nitsikkim.ac.in", role: "faculty", password: "password", dept: "Computer Science" },
  { id: 5, name: "Dr. Md. Sarfaraj Alam Ansari", email: "sarfaraj@nitsikkim.ac.in", role: "faculty", password: "password", dept: "Computer Science" },
  { id: 6, name: "Dr. Pratyay Kuila", email: "pratyaykuila@nitsikkim.ac.in", role: "faculty", password: "password", dept: "Computer Science" },
  { id: 7, name: "Dr. Vishal Vishnoi", email: "vishalvishnoi@nitsikkim.ac.in", role: "faculty", password: "password", dept: "Electronics and Communication" },
  { id: 8, name: "Dr. Ankit Thakur", email: "ankitthakur@nitsikkim.ac.in", role: "faculty", password: "password", dept: "Computer Science" },
  { id: 5, name: "Dr. Md. Sarfaraj Alam Ansari", email: "sarfaraj@nitsikkim.ac.in", role: "admin", password: "password"},
];
const INITIAL_COURSES = [
  { id: 101, name: "Database Management System", code: "CS14114", teacherId: 3 },
  { id: 102, name: "Design Analysis and Algorithms", code: "CS14113", teacherId: 6},
  { id: 103, name: "Operating Systems", code: "CS14112", teacherId: 5},
  { id: 104, name: "Cyber Physical Systems", code: "CS14116", teacherId: 7 },
  { id: 105, name: "Data Warehousing and Mining", code: "CS14111", teacherId: 4 },
  { id: 106, name: "Software Engineering and Project Management", code: "CS14115", teacherId: 8 },
];
const INITIAL_FEEDBACKS = [
  { id: 1, studentId: 1, teacherId: 3, courseId: 101, rating: 4, comment: "Love sir's way of teaching", date: "2026-03-15" },
  { id: 2, studentId: 2, teacherId: 3, courseId: 101, rating: 5, comment: "Best professor I've had!, he makes complex topics easy to understand", date: "2026-03-16" },
  { id: 3, studentId: 1, teacherId: 4, courseId: 103, rating: 3, comment: "Sometimes goes a bit too slow in lectures.", date: "2026-03-18" },
  { id: 4, studentId: 1, teacherId: 3, courseId: 101, rating: 5, comment: "Excellent explanation of database concepts, very patient with doubts", date: "2026-03-20" },
  { id: 5, studentId: 2, teacherId: 6, courseId: 102, rating: 4, comment: "Great at explaining algorithms, assignments are challenging but helpful", date: "2026-03-21" },
  { id: 6, studentId: 1, teacherId: 6, courseId: 102, rating: 5, comment: "One of the best teachers, makes complex algorithms simple", date: "2026-03-22" },
  { id: 7, studentId: 2, teacherId: 5, courseId: 103, rating: 4, comment: "Good content delivery, very knowledgeable about OS concepts", date: "2026-03-23" },
  { id: 8, studentId: 1, teacherId: 5, courseId: 103, rating: 5, comment: "He delivers good explanations and is always available for doubts", date: "2026-03-24" },
  { id: 9, studentId: 2, teacherId: 7, courseId: 104, rating: 2, comment: "Lectures are unclear, not enough examples provided during class", date: "2026-03-25" },
  { id: 10, studentId: 1, teacherId: 7, courseId: 104, rating: 2, comment: "Could improve teaching methodology, notes are hard to follow", date: "2026-03-26" },
  { id: 11, studentId: 2, teacherId: 4, courseId: 105, rating: 5, comment: "Excellent course structure, sir explains data mining very clearly", date: "2026-03-27" },
  { id: 12, studentId: 1, teacherId: 4, courseId: 105, rating: 4, comment: "Very knowledgeable instructor, practical examples are great", date: "2026-03-28" },
  { id: 13, studentId: 2, teacherId: 8, courseId: 106, rating: 4, comment: "Great project management insights, very industry-oriented teaching", date: "2026-03-29" },
  { id: 14, studentId: 1, teacherId: 8, courseId: 106, rating: 5, comment: "Best course ever! Real-world examples make learning enjoyable", date: "2026-03-30" },
];
// --- MAIN APP COMPONENT ---
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [feedbacks, setFeedbacks] = useState(INITIAL_FEEDBACKS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const LoginView = () => {
    const [email, setEmail] = useState('student@nitsikkim.ac.in');
    const [password, setPassword] = useState('password');
    const [error, setError] = useState('');
    const handleLogin = (e) => {
      e.preventDefault();
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        setCurrentUser(user);
        setError('');
      } else {
        setError('Invalid credentials. Try student@, faculty@, or admin@nitsikkim.ac.in with password "password"');
      }
    };
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-100">
          <div>
            <div className="mx-auto flex items-center justify-center">
              <img src="/nitLogo.png" alt="NIT Sikkim Logo" className="h-12 w-12" />
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              NIT Sikkim feedback portal
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Sign in to NIT Sikkim feedback portal
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <input
                  type="email"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <input
                  type="password"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            {error && (
              <div className="text-red-500 text-sm flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" /> {error}
              </div>
            )}
            <div className="flex flex-col gap-2 text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded">
              <p className="font-semibold text-gray-700">Demo Accounts (Password: password):</p>
              <p>Student: student@nitsikkim.ac.in</p>
              <p>Faculty: faculty@nitsikkim.ac.in</p>
              <p>Admin: admin@nitsikkim.ac.in</p>
            </div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  };
  const StudentView = () => {
    const [selectedCourse, setSelectedCourse] = useState('');
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const handleSubmit = (e) => {
      e.preventDefault();
      if (!selectedCourse || rating === 0) return;
      const course = courses.find(c => c.id === parseInt(selectedCourse));
      const newFeedback = {
        id: feedbacks.length + 1,
        studentId: currentUser.id,
        teacherId: course.teacherId,
        courseId: course.id,
        rating,
        comment,
        date: new Date().toISOString().split('T')[0]
      };
      setFeedbacks([...feedbacks, newFeedback]);
      setSelectedCourse('');
      setRating(0);
      setComment('');
      setSuccessMsg('Feedback submitted successfully! Your identity remains anonymous to the faculty.');
      setTimeout(() => setSuccessMsg(''), 5000);
    };
    const myFeedbacks = feedbacks.filter(f => f.studentId === currentUser.id);
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Submit Course Feedback</h2>
        {successMsg && (
          <div className="bg-green-50 text-green-700 p-4 rounded-md flex items-center">
            <CheckCircle className="w-5 h-5 mr-2" />
            {successMsg}
          </div>
        )}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Course</label>
              <select 
                className="w-full border-gray-300 border rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                required
              >
                <option value="">-- Choose a course --</option>
                {courses.map(c => {
                  const teacher = users.find(u => u.id === c.teacherId);
                  return (
                    <option key={c.id} value={c.id}>
                      {c.code} - {c.name} (Prof. {teacher?.name})
                    </option>
                  );
                })}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`p-1 focus:outline-none transition-transform hover:scale-110 ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                  >
                    <Star className="w-8 h-8 fill-current" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Comments (Anonymous)</label>
              <textarea
                rows="4"
                className="w-full border-gray-300 border rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="What did you like? What could be improved?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={!selectedCourse || rating === 0}
              className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              Submit Anonymous Feedback
            </button>
          </form>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mt-8">Your Past Submissions</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {myFeedbacks.length === 0 ? (
            <p className="text-gray-500">No feedback submitted yet.</p>
          ) : (
            myFeedbacks.map(f => {
              const course = courses.find(c => c.id === f.courseId);
              return (
                <div key={f.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-800">{course?.name}</h4>
                    <span className="text-xs text-gray-500">{f.date}</span>
                  </div>
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < f.rating ? 'fill-current' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 italic">"{f.comment}"</p>
                </div>
              )
            })
          )}
        </div>
      </div>
    );
  };
  const FacultyView = () => {
    const myFeedbacks = useMemo(() => feedbacks.filter(f => f.teacherId === currentUser.id), [feedbacks, currentUser.id]);
    const averageRating = useMemo(() => {
      if (myFeedbacks.length === 0) return 0;
      return (myFeedbacks.reduce((acc, curr) => acc + curr.rating, 0) / myFeedbacks.length).toFixed(1);
    }, [myFeedbacks]);
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Faculty Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Star className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Average Rating</p>
              <p className="text-3xl font-bold text-gray-900">{averageRating} <span className="text-lg text-gray-400">/ 5.0</span></p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Responses</p>
              <p className="text-3xl font-bold text-gray-900">{myFeedbacks.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-800">Anonymous Student Feedback</h3>
            <p className="text-sm text-gray-500">Student identities are hidden to encourage honest responses.</p>
          </div>
          <div className="divide-y divide-gray-200">
            {myFeedbacks.length === 0 ? (
              <div className="p-6 text-center text-gray-500">No feedback received yet.</div>
            ) : (
              myFeedbacks.map(f => {
                const course = courses.find(c => c.id === f.courseId);
                return (
                  <div key={f.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {course?.code}
                        </span>
                        <span className="text-sm text-gray-500 font-medium">Anonymous Student</span>
                      </div>
                      <span className="text-xs text-gray-400">{f.date}</span>
                    </div>
                    <div className="flex text-yellow-400 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < f.rating ? 'fill-current' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <p className="text-gray-700 bg-white border border-gray-100 p-4 rounded-lg shadow-sm">
                      "{f.comment}"
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    );
  };
  const AdminView = () => {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Admin Control Panel</h2>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
            <PlusCircle className="w-4 h-4" />
            <span>Add Course</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500">Total Feedbacks</p>
            <p className="text-2xl font-bold text-gray-900">{feedbacks.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500">Total Students</p>
            <p className="text-2xl font-bold text-gray-900">{users.filter(u=>u.role==='student').length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500">Total Faculty</p>
            <p className="text-2xl font-bold text-gray-900">{users.filter(u=>u.role==='faculty').length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500">Active Courses</p>
            <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-blue-50 flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-blue-900">Master Feedback Log (Transparent View)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Faculty</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Comment</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {feedbacks.map(f => {
                  const student = users.find(u => u.id === f.studentId);
                  const teacher = users.find(u => u.id === f.teacherId);
                  const course = courses.find(c => c.id === f.courseId);
                  return (
                    <tr key={f.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{f.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{student?.name}</div>
                        <div className="text-xs text-gray-500">{student?.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{course?.code}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{teacher?.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < f.rating ? 'fill-current' : 'text-gray-200'}`} />
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate" title={f.comment}>
                        {f.comment}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };
  if (!currentUser) {
    return <LoginView />;
  }
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">NIT Sikkim feedback portal</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full">
              <User className="w-4 h-4 mr-2" />
              <span className="font-medium mr-1">{currentUser.name}</span> 
              <span className="text-gray-400 capitalize">({currentUser.role})</span>
            </div>
            <button 
              onClick={() => setCurrentUser(null)}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors flex items-center"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentUser.role === 'student' && <StudentView />}
        {currentUser.role === 'faculty' && <FacultyView />}
        {currentUser.role === 'admin' && <AdminView />}
      </main>
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          &copy; 2026 NIT Sikkim feedback portal.
        </div>
      </footer>
    </div>
  );
}
