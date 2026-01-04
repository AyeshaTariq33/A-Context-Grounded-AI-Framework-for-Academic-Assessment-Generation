import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logoImage from '../../images/Navbar/sec_logo.png';
import heroGirl from '../../images/Hero/hero-girl.png';
import { AdminContainer, ModalOverlay } from './styles';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('teachers');

  // Modals & Selection States
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [teacherToDelete, setTeacherToDelete] = useState(null);
  const [editingTeacher, setEditingTeacher] = useState(null);

  const subjects = [
    "Physics", "Chemistry", "Mathematic", "Biology",
    "Computer", "Urdu", "English", "Islamiate", "Pakistan Studies"
  ];

  // Professional Colors (Metric and Inter Unique)
  const categoryColors = {
    Matric: {
      "Physics": "#49BBBD", "Chemistry": "#FF7A59", "Mathematic": "#2F327D",
      "Biology": "#00CBB8", "Computer": "#FFD05B", "Urdu": "#696984",
      "English": "#9BA4B5", "Islamiate": "#4D96FF", "Pakistan Studies": "#6BCB77"
    },
    Inter: {
      "Physics": "#1E293B", "Chemistry": "#F43F5E", "Mathematic": "#8B5CF6",
      "Biology": "#10B981", "Computer": "#F97316", "Urdu": "#64748B",
      "English": "#0EA5E9", "Islamiate": "#D946EF", "Pakistan Studies": "#84CC16"
    }
  };

  // --- Data Initialization ---
  const [teachers, setTeachers] = useState(() => {
    const data = localStorage.getItem('paper_weaver_teachers');
    return data ? JSON.parse(data) : [];
  });

  const [adminProfile, setAdminProfile] = useState(() => {
    const data = localStorage.getItem('user');
    return data ? JSON.parse(data) : {
      name: 'M. Sharif',
      email: 'principal@sec.edu.pk',
      password: 'admin',
      institute: 'Sharif Educational Complex',
      joinDate: '12/05/2023'
    };
  });

  const [profileForm, setProfileForm] = useState({ 
    ...adminProfile, 
    oldPassword: '', 
    newPassword: '', 
    confirmPassword: '' 
  });

  const [form, setForm] = useState({
    name: '', email: '', category: 'Matric', password: '', subject: 'Physics'
  });

  useEffect(() => {
    localStorage.setItem('paper_weaver_teachers', JSON.stringify(teachers));
  }, [teachers]);

  // --- Core Handlers ---
  const handleAdd = (e) => {
    e.preventDefault();
    const prefix = form.category === 'Matric' ? 'T910' : 'T1112';
    const count = teachers.filter(t => t.category === form.category).length + 1;
    const newTeacher = {
      ...form,
      id: `${prefix}-${String(count).padStart(3, '0')}`,
      date: new Date().toLocaleDateString('en-GB')
    };
    setTeachers([newTeacher, ...teachers]);
    setForm({ name: '', email: '', category: 'Matric', password: '', subject: 'Physics' });
  };

  const handleEditClick = (teacher) => {
    setEditingTeacher({ ...teacher });
    setShowEditModal(true);
  };

  const handleUpdateTeacher = (e) => {
    e.preventDefault();
    setTeachers(teachers.map(t => t.id === editingTeacher.id ? editingTeacher : t));
    setShowEditModal(false);
  };

  const confirmDelete = (teacher) => {
    setTeacherToDelete(teacher);
    setShowDeleteModal(true);
  };

  const handleDelete = () => {
    setTeachers(teachers.filter(t => t.id !== teacherToDelete.id));
    setShowDeleteModal(false);
  };

  const saveProfileSettings = (e) => {
    e.preventDefault();
    const updatedAdmin = { ...adminProfile, ...profileForm };
    setAdminProfile(updatedAdmin);
    localStorage.setItem('user', JSON.stringify(updatedAdmin));
    alert("Admin Profile Updated Successfully!");
  };

  const getPieData = (category) => {
    const filtered = teachers.filter(t => t.category === category);
    if (filtered.length === 0) return [];
    const counts = {};
    filtered.forEach(t => counts[t.subject] = (counts[t.subject] || 0) + 1);
    let currentPercent = 0;
    return Object.entries(counts).map(([name, value]) => {
      const percent = (value / filtered.length) * 100;
      const start = currentPercent;
      currentPercent += percent;
      return { 
        name, 
        value, 
        start, 
        end: currentPercent, 
        color: categoryColors[category][name] || '#ccc' 
      };
    });
  };

  return (
    <AdminContainer>
      {/* 4.1 Navigation Bar (Top) */}
      <nav className="GlobalNav">
        <div className="NavInner">
          <div className="Brand" onClick={() => navigate('/')}>
            <img src={logoImage} alt="Logo" className="NavLogo" />
            <span className="BrandText">Paper<span className="Highlight">Weaver</span></span>
          </div>
          <ul className="NavLinks">
            <li $active={activeTab === 'teachers'} onClick={() => setActiveTab('teachers')}>Teachers</li>
            <li className={activeTab === 'institute' ? 'active' : ''} onClick={() => setActiveTab('institute')}>Institute</li>
            {/* 4.2 Logout Button */}
            <li><button className="LogoutBtn" onClick={() => navigate('/')}>Logout</button></li>
          </ul>
        </div>
      </nav>

      <div className="MainWrapper">
        {activeTab === 'teachers' ? (
          <div className="ContentFade">
            <header className="SectionHeader">
              <h1>Teacher Management</h1>
              <p>Onboard faculty for {adminProfile.institute}</p>
            </header>

            {/* 4.3 Add Teacher Form */}
            <div className="AdminFlexLayout">
              <section className="GlassCard FormSection">
                <h3>Add New Faculty Member</h3>
                <form onSubmit={handleAdd} className="TeacherForm">
                  <div className="FormGrid">
                    <div className="InputField">
                      <label>Full Name</label>
                      <input type="text" placeholder="Teacher Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div className="InputField">
                      <label>Email Address</label>
                      <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                    </div>
                    <div className="InputField">
                      <label>Assigned Subject</label>
                      <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                        {subjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                      </select>
                    </div>
                    <div className="InputField">
                      <label>Account Password</label>
                      <input type="password" placeholder="Generate Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                    </div>
                    <div className="InputField">
                      <label>Grade Category</label>
                      <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                        <option value="Matric">Matric (9th - 10th)</option>
                        <option value="Inter">Intermediate (11th - 12th)</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="PrimaryButton">Register Teacher</button>
                </form>
              </section>
              <div className="ExternalHeroWrapper">
                <img src={heroGirl} alt="Teacher Illustration" />
              </div>
            </div>

            {/* 4.4 Teachers List */}
            <section className="GlassCard TableSection">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Category</th>
                    <th>Date Added</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map((t) => (
                    <tr key={t.id}>
                      <td><span className="Badge">{t.id}</span></td>
                      <td className="Semibold">{t.name}</td>
                      <td>{t.email}</td>
                      <td>{t.subject}</td>
                      <td>{t.category}</td>
                      <td>{t.date}</td>
                      <td>
                        <button className="EditActionBtn" onClick={() => handleEditClick(t)}>Edit</button>
                        <button className="DeleteActionBtn" onClick={() => confirmDelete(t)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        ) : (
          /* 4.5 Institute Section (Admin Profile) */
          <div className="ContentFade">
            <header className="SectionHeader">
              <h1>{adminProfile.institute}</h1>
              <p>Admin Joined On: <strong>{adminProfile.joinDate}</strong></p>
            </header>

            <div className="ProfileLayout" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px' }}>
              <div className="AnalyticsCol">
                <div className="GlassCard">
                  <h3>Faculty Distribution</h3>
                  {['Matric', 'Inter'].map((cat, index) => {
                    const data = getPieData(cat);
                    const hasData = teachers.filter(t => t.category === cat).length > 0;
                    return (
                      <div key={cat} style={{ marginTop: index !== 0 ? '40px' : '0' }}>
                        <h4 style={{ color: '#2F327D', marginBottom: '20px', fontSize: '15px' }}>{cat} Distribution</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                          <div className="PieChart" style={{
                            width: '150px', height: '150px', flexShrink: 0,
                            background: hasData ? `conic-gradient(${data.map(d => `${d.color} ${d.start}% ${d.end}%`).join(', ')})` : '#f1f5f9'
                          }}>
                            <div className="PieInner" style={{ width: '100px', height: '100px' }}>
                              <span>{teachers.filter(t => t.category === cat).length}</span>
                              <small>Staff</small>
                            </div>
                          </div>
                          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                            {subjects.map(sub => (
                              <div key={sub} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: categoryColors[cat][sub] }}></div>
                                <span style={{ fontSize: '12px', color: '#64748B' }}>
                                  {sub} ({teachers.filter(t => t.category === cat && t.subject === sub).length})
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                        {index === 0 && <div style={{ margin: '30px 0', borderTop: '1px solid #f1f5f9' }}></div>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="SecurityCol">
                <section className="GlassCard">
                  <h3>Admin Settings</h3>
                  <form onSubmit={saveProfileSettings}>
                    <div className="InputField">
                      <label>Full Name</label>
                      <input type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} required />
                    </div>
                    <div className="InputField" style={{ marginTop: '15px' }}>
                      <label>Email Address</label>
                      <input type="email" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} required />
                    </div>
                    <div className="InputField" style={{ marginTop: '15px' }}>
                      <label>Institute Name</label>
                      <input type="text" value={profileForm.institute} onChange={(e) => setProfileForm({ ...profileForm, institute: e.target.value })} required />
                    </div>
                    <div style={{ margin: '25px 0', borderTop: '1px solid #f1f5f9' }}></div>
                    <div className="InputField">
                      <label>Update Password (Optional)</label>
                      <input type="password" placeholder="New Password" value={profileForm.newPassword} onChange={(e) => setProfileForm({ ...profileForm, newPassword: e.target.value })} />
                    </div>
                    <button type="submit" className="PrimaryButton full" style={{ marginTop: '25px' }}>Save Profile Changes</button>
                  </form>
                </section>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4.4.1 Edit Teacher Modal */}
      {showEditModal && (
        <ModalOverlay>
          <div className="ConfirmModal" style={{ maxWidth: '650px', textAlign: 'left' }}>
            <h2 style={{ marginBottom: '20px' }}>Edit Teacher: {editingTeacher?.id}</h2>
            <form onSubmit={handleUpdateTeacher}>
              <div className="FormGrid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="InputField"><label>Full Name</label><input type="text" value={editingTeacher.name} onChange={(e) => setEditingTeacher({ ...editingTeacher, name: e.target.value })} /></div>
                <div className="InputField"><label>Email</label><input type="email" value={editingTeacher.email} onChange={(e) => setEditingTeacher({ ...editingTeacher, email: e.target.value })} /></div>
                <div className="InputField"><label>Subject</label>
                  <select value={editingTeacher.subject} onChange={(e) => setEditingTeacher({ ...editingTeacher, subject: e.target.value })}>
                    {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="InputField"><label>Category</label>
                  <select value={editingTeacher.category} onChange={(e) => setEditingTeacher({ ...editingTeacher, category: e.target.value })}>
                    <option value="Matric">Matric</option><option value="Inter">Intermediate</option>
                  </select>
                </div>
                <div className="InputField"><label>Password</label><input type="text" value={editingTeacher.password} onChange={(e) => setEditingTeacher({ ...editingTeacher, password: e.target.value })} /></div>
                <div className="InputField"><label>Date Added</label><input type="text" value={editingTeacher.date} disabled /></div>
              </div>
              <div className="ModalActions" style={{ marginTop: '25px' }}>
                <button type="button" className="CancelBtn" onClick={() => setShowEditModal(false)}>Cancel</button>
                <button type="submit" className="PrimaryButton">Save Changes</button>
              </div>
            </form>
          </div>
        </ModalOverlay>
      )}

      {/* 4.4.2 Delete Confirmation Modal */}
      {showDeleteModal && (
        <ModalOverlay>
          <div className="ConfirmModal">
            <h2>Are you sure?</h2>
            <p>Do you really want to remove <strong>{teacherToDelete?.name}</strong>? This action cannot be undone.</p>
            <div className="ModalActions">
              <button className="CancelBtn" onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button className="ConfirmDeleteBtn" onClick={handleDelete}>Delete Teacher</button>
            </div>
          </div>
        </ModalOverlay>
      )}
    </AdminContainer>
  );
};

export default AdminPanel;