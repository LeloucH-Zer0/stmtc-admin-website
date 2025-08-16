import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './EditFamily.css';

const relationshipOptions = [
  "Head of Family", "Father", "Mother", "Son", "Daughter", "Brother", "Sister",
  "Grandfather", "Grandmother", "Grandson", "Granddaughter",
  "Uncle", "Aunt", "Nephew", "Niece", "Cousin",
  "Father-in-law", "Mother-in-law", "Son-in-law", "Daughter-in-law",
  "Brother-in-law", "Sister-in-law", "Husband", "Wife", "Guardian"
];

const EditFamily = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [family, setFamily] = useState(null);
  const [hofPhoto, setHofPhoto] = useState(null);
  const [familyPhoto, setFamilyPhoto] = useState(null);

  useEffect(() => {
    if (location.state && location.state.family) {
      setFamily(location.state.family);
    } else {
      navigate('/');
    }
  }, [location, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFamily({ ...family, [name]: value });
  };

  const handleMemberChange = (index, e) => {
    const { name, value } = e.target;
    const members = [...family.members];
    members[index] = { ...members[index], [name]: value };
    setFamily({ ...family, members });
  };

  const addMember = () => {
    const newMember = {
      fullName: '',
      role: 'User',
      relationshipToHof: '',
      email: '',
      bloodGroup: '',
      phoneNumber: '',
      dateOfBirth: '',
      anniversaryDate: ''
    };
    setFamily({ ...family, members: [...family.members, newMember] });
  };

  const removeMember = (index) => {
    const members = [...family.members];
    members.splice(index, 1);
    setFamily({ ...family, members });
  };

  const handleSave = async () => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login');
      return;
    }

    let updatedFamily = { ...family };

    try {
      // 1. Image Uploads
      if (hofPhoto) {
        const formData = new FormData();
        formData.append('file', hofPhoto);
        const response = await fetch('https://api.stmtcmarathahalli.com/churchapi/api/upload', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        });
        if (!response.ok) throw new Error('HOF photo upload failed');
        const result = await response.json();
        updatedFamily.hofPhotoUrl = result.id; // Assuming the API returns an ID to be used as a URL or part of it
      }

      if (familyPhoto) {
        const formData = new FormData();
        formData.append('file', familyPhoto);
        const response = await fetch('https://api.stmtcmarathahalli.com/churchapi/api/upload', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        });
        if (!response.ok) throw new Error('Family photo upload failed');
        const result = await response.json();
        updatedFamily.familyPhotoUrl = result.id;
      }

      // 2. PUT /families/{FAMILY_ID}
      const { members, ...familyDetails } = updatedFamily;
      const familyResponse = await fetch(`https://api.stmtcmarathahalli.com/churchapi/api/families/${family.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(familyDetails)
      });

      if (!familyResponse.ok) {
        throw new Error('Failed to update family details.');
      }

      // 3. PUT /families/{FAMILY_ID}/members
      const membersResponse = await fetch(`https://api.stmtcmarathahalli.com/churchapi/api/families/${family.id}/members`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(members)
      });

      if (!membersResponse.ok) {
        throw new Error('Failed to update members.');
      }

      // 5. Navigate on success
      alert('Family updated successfully!');
      navigate('/');

    } catch (error) {
      // 4. Error Handling
      console.error('Save failed:', error);
      alert(`An error occurred: ${error.message}. Please try again.`);
    }
  };

  if (!family) {
    return <div>Loading...</div>;
  }

  return (
    <div className="edit-family-container">
      <h2>Edit Family: {family.familyName}</h2>

      <div className="form-section">
        <h3>Family Details</h3>
        <input type="text" name="familyName" value={family.familyName} onChange={handleInputChange} placeholder="Family Name" />
        <input type="text" name="contactAddress" value={family.contactAddress} onChange={handleInputChange} placeholder="Contact Address" />
        <input type="text" name="landline" value={family.landline} onChange={handleInputChange} placeholder="Landline" />
        <input type="text" name="motherParish" value={family.motherParish} onChange={handleInputChange} placeholder="Mother Parish" />
        <input type="text" name="prayerGroup" value={family.prayerGroup} onChange={handleInputChange} placeholder="Prayer Group" />
      </div>

      <div className="form-section">
        <h3>Photos</h3>
        <div className="photo-upload-section">
          <div className="photo-panel">
            <h4>Head of Family Photo</h4>
            <img src={family.hofPhotoUrl} alt="Head of Family" className="current-photo" />
            <input type="file" onChange={(e) => setHofPhoto(e.target.files[0])} />
          </div>
          <div className="photo-panel">
            <h4>Family Photo</h4>
            <img src={family.familyPhotoUrl} alt="Family" className="current-photo" />
            <input type="file" onChange={(e) => setFamilyPhoto(e.target.files[0])} />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Members</h3>
        {family.members.map((member, index) => (
          <div key={index} className="member-box">
            <input type="text" name="fullName" value={member.fullName} onChange={(e) => handleMemberChange(index, e)} placeholder="Full Name" />
            <select name="relationshipToHof" value={member.relationshipToHof} onChange={(e) => handleMemberChange(index, e)}>
              <option value="">Select Relationship</option>
              {relationshipOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <input type="email" name="email" value={member.email} onChange={(e) => handleMemberChange(index, e)} placeholder="Email" />
            <input type="text" name="bloodGroup" value={member.bloodGroup} onChange={(e) => handleMemberChange(index, e)} placeholder="Blood Group" />
            <input type="text" name="phoneNumber" value={member.phoneNumber} onChange={(e) => handleMemberChange(index, e)} placeholder="Phone Number" />
            <input type="date" name="dateOfBirth" value={member.dateOfBirth} onChange={(e) => handleMemberChange(index, e)} />
            <input type="date" name="anniversaryDate" value={member.anniversaryDate} onChange={(e) => handleMemberChange(index, e)} />
            <button onClick={() => removeMember(index)}>Remove</button>
          </div>
        ))}
        <button onClick={addMember}>Add Member</button>
      </div>

      <div className="save-button-container">
        <button onClick={handleSave}>Save Changes</button>
        <button onClick={() => navigate('/')}>Cancel</button>
      </div>
    </div>
  );
};

export default EditFamily;
