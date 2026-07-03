import React from 'react';
import { 
  BookOpen, 
  BarChart3, 
  AlertTriangle, 
  Repeat, 
  Play, 
  GraduationCap, 
  FolderGit2 
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'indomain', label: 'In-Domain Results', icon: BarChart3 },
    { id: 'crossdomain', label: 'Domain Shift', icon: AlertTriangle },
    { id: 'continuation', label: 'Continuation Training', icon: Repeat },
    { id: 'playground', label: 'Headline Playground', icon: Play },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <FolderGit2 className="brand-icon" size={28} />
        <div className="brand-text">
          <span className="brand-title">Fake News PA</span>
          <span className="brand-subtitle">BERT TAPT Dashboard</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} className="nav-icon" />
              <span className="nav-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="researcher-card">
          <div className="researcher-header">
            <GraduationCap size={18} className="researcher-icon" />
            <span>RESEARCHER</span>
          </div>
          <p className="researcher-name">Mahargi Anugerahwan P.</p>
          <p className="researcher-nrp">NRP. 3122600012</p>
          <div className="divider"></div>
          <p className="advisors-title">Advisors:</p>
          <p className="advisor-name">Prof. Iwan Syarif, Ph.D</p>
          <p className="advisor-name">Arif Basofi, M.T</p>
          <p className="institution">PENS - 2026</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
