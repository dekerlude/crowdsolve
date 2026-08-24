import { useState } from 'react';
import { currentUser } from '../data/residents';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import Input from '../components/common/Input';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(currentUser);

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    // In Phase 1, we just update local component state to simulate saving
    setIsEditing(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="mb-4" style={{ paddingTop: '16px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem' }}>My Profile</h2>
      </div>

      <Card className="text-center" style={{ backgroundColor: 'var(--md-surface-container)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <Avatar name={profileData.name} size={80} />
        </div>
        
        {!isEditing ? (
          <div>
            <h3 className="title-large mb-1" style={{ fontSize: '1.5rem' }}>{profileData.name}</h3>
            <p className="body-large text-on-surface-variant mb-4">Block {profileData.block}, Apt {profileData.apartment}</p>
            <Button variant="tonal" onClick={() => setIsEditing(true)}>Edit Profile</Button>
          </div>
        ) : (
          <form onSubmit={handleSave} style={{ textAlign: 'left', marginTop: '20px' }}>
            <Input 
              label="Name"
              type="text" 
              name="name" 
              value={profileData.name}
              onChange={handleChange}
              required
            />
            
            <div className="flex gap-4">
              <div style={{ flex: 1 }}>
                <Input 
                  label="Block"
                  type="text" 
                  name="block" 
                  value={profileData.block}
                  onChange={handleChange}
                  required
                />
              </div>
              <div style={{ flex: 1 }}>
                <Input 
                  label="Apartment"
                  type="text" 
                  name="apartment" 
                  value={profileData.apartment}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="flex gap-4 mt-4 justify-center">
              <Button type="submit" variant="primary">Save Changes</Button>
              <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
            </div>
          </form>
        )}
      </Card>

      <h3 className="title-large mb-4 mt-8">My Activity</h3>
      <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
        <Card style={{ flex: '1 1 calc(50% - 8px)', textAlign: 'center', padding: '24px 16px' }}>
          <h2 className="display-medium" style={{ color: 'var(--md-primary)', margin: '0 0 8px 0' }}>2</h2>
          <p className="label-medium text-on-surface-variant">Issues Reported</p>
        </Card>
        <Card style={{ flex: '1 1 calc(50% - 8px)', textAlign: 'center', padding: '24px 16px' }}>
          <h2 className="display-medium" style={{ color: 'var(--md-primary)', margin: '0 0 8px 0' }}>14</h2>
          <p className="label-medium text-on-surface-variant">Posts Created</p>
        </Card>
        <Card style={{ flex: '1 1 calc(50% - 8px)', textAlign: 'center', padding: '24px 16px' }}>
          <h2 className="display-medium" style={{ color: 'var(--md-primary)', margin: '0 0 8px 0' }}>5</h2>
          <p className="label-medium text-on-surface-variant">Events Joined</p>
        </Card>
        <Card style={{ flex: '1 1 calc(50% - 8px)', textAlign: 'center', padding: '24px 16px' }}>
          <h2 className="display-medium" style={{ color: 'var(--md-primary)', margin: '0 0 8px 0' }}>12</h2>
          <p className="label-medium text-on-surface-variant">Issues Upvoted</p>
        </Card>
      </div>
    </div>
  );
}
