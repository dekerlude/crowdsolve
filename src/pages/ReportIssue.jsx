import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { currentUser } from '../data/residents';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export default function ReportIssue({ setIssues }) {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    category: 'Water',
    location: '',
    description: '',
    severity: 'Medium'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create new issue object
    const newIssue = {
      id: `issue-${Date.now()}`,
      title: formData.title,
      category: formData.category,
      location: formData.location,
      description: formData.description,
      severity: formData.severity,
      status: 'Reported',
      upvotes: 0,
      comments: 0,
      reportedBy: currentUser.id,
      createdAt: new Date().toISOString()
    };

    // Add to global state
    setIssues(prev => [newIssue, ...prev]);
    
    // Navigate back to issues list
    navigate('/issues');
  };

  return (
    <div>
      <div className="mb-4" style={{ paddingTop: '16px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem' }}>Report an Issue</h2>
      </div>
      
      <Card>
        <form onSubmit={handleSubmit}>
          <Input 
            label="Issue Title"
            type="text" 
            name="title" 
            value={formData.title}
            onChange={handleChange}
            required 
            placeholder="E.g., Water leaking in basement"
          />

          <div className="md3-input-group">
            <label className="md3-input-label">Category</label>
            <select 
              name="category" 
              className="md3-input"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Water">Water</option>
              <option value="Electricity">Electricity</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Cleanliness">Cleanliness</option>
              <option value="Parking">Parking</option>
              <option value="Security">Security</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <Input 
            label="Location"
            type="text" 
            name="location" 
            value={formData.location}
            onChange={handleChange}
            required 
            placeholder="E.g., Block B Parking"
          />

          <div className="md3-input-group">
            <label className="md3-input-label">Description</label>
            <textarea 
              name="description" 
              className="md3-input" 
              rows="4"
              style={{ height: 'auto', paddingTop: '16px', paddingBottom: '16px' }}
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Describe the problem in detail..."
            ></textarea>
          </div>

          <div className="md3-input-group">
            <label className="md3-input-label">Severity</label>
            <select 
              name="severity" 
              className="md3-input"
              value={formData.severity}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="flex gap-4 mt-4">
            <Button type="submit" variant="primary">Submit Issue</Button>
            <Button type="button" variant="outline" onClick={() => navigate('/issues')}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
