import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppStore } from '../store/useAppStore';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import Input from '../components/common/Input';
import PageHeader from '../components/common/PageHeader';
import { useToast } from '../context/ToastContext';

// Keep an editable copy so Cancel can restore the saved profile.
export default function Profile() {
  const { user, updateProfile } = useAuth();
  const toast = useToast();
  const issues = useAppStore(state => state.issues); const posts = useAppStore(state => state.posts); const events = useAppStore(state => state.events);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(user);

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const changes = {
      name: profileData.name.trim(),
      block: profileData.block.trim().toUpperCase(),
      apartment: profileData.apartment.trim().toUpperCase()
    };
    if (changes.name.length < 2 || !changes.block || !changes.apartment) {
      toast('Enter a name, block and apartment before saving.');
      return;
    }
    updateProfile(changes);
    setProfileData({ ...profileData, ...changes });
    toast('Profile updated');
    setIsEditing(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <PageHeader title="Your corner of the community." description="A little about you, and the difference you’re making." eyebrow="MY PROFILE" />

      <Card className="text-center profile-card" style={{ backgroundColor: 'var(--md-surface-container)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <Avatar name={profileData.name} size={80} />
        </div>
        
        {!isEditing ? (
          <div>
            <h3 className="title-large mb-1" style={{ fontSize: '1.5rem' }}>{profileData.name}</h3>
            <p className="body-large text-on-surface-variant">Block {profileData.block}, Apt {profileData.apartment} · {profileData.role}</p>
            <p className="label-medium text-on-surface-variant mb-4">{profileData.email}</p>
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
              <Button type="button" variant="outline" onClick={() => { setProfileData(user); setIsEditing(false); }}>Cancel</Button>
            </div>
          </form>
        )}
      </Card>

      <h3 className="title-large mb-4 mt-8">My Activity</h3>
      <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
        <Card style={{ flex: '1 1 calc(50% - 8px)', textAlign: 'center', padding: '24px 16px' }}>
          <h2 className="display-medium" style={{ color: 'var(--md-primary)', margin: '0 0 8px 0' }}>{issues.filter(issue => issue.reportedBy === user?.id).length}</h2>
          <p className="label-medium text-on-surface-variant">Issues Reported</p>
        </Card>
        <Card style={{ flex: '1 1 calc(50% - 8px)', textAlign: 'center', padding: '24px 16px' }}>
          <h2 className="display-medium" style={{ color: 'var(--md-primary)', margin: '0 0 8px 0' }}>{posts.filter(post => post.authorId === user?.id).length}</h2>
          <p className="label-medium text-on-surface-variant">Posts Created</p>
        </Card>
        <Card style={{ flex: '1 1 calc(50% - 8px)', textAlign: 'center', padding: '24px 16px' }}>
          <h2 className="display-medium" style={{ color: 'var(--md-primary)', margin: '0 0 8px 0' }}>{events.filter(event => event.isInterestedBy?.includes(user?.id)).length}</h2>
          <p className="label-medium text-on-surface-variant">Events Joined</p>
        </Card>
        <Card style={{ flex: '1 1 calc(50% - 8px)', textAlign: 'center', padding: '24px 16px' }}>
          <h2 className="display-medium" style={{ color: 'var(--md-primary)', margin: '0 0 8px 0' }}>{issues.filter(issue => issue.upvotedBy?.includes(user?.id)).length}</h2>
          <p className="label-medium text-on-surface-variant">Issues Upvoted</p>
        </Card>
      </div>
    </div>
  );
}
