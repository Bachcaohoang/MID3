import React, { useState, useEffect } from 'react';
import { createTeacher, getPositions } from '../services/api';
import './CreateTeacher.css';

function CreateTeacher({ onSuccess, onCancel }) {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    status: 'active',
    education: '',
    positionId: ''
  });

  useEffect(() => {
    fetchPositions();
  }, []);

  const fetchPositions = async () => {
    try {
      const response = await getPositions(1, 100);
      if (response.data.success) {
        setPositions(response.data.data);
      }
    } catch (err) {
      console.error('Error fetching positions:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await createTeacher(formData);
      if (response.data.success) {
        alert('Teacher created successfully!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          status: 'active',
          education: '',
          positionId: ''
        });
        onSuccess && onSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating teacher');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-teacher-container">
      <div className="form-header">
        <h2>Tạo Giáo Viên Mới</h2>
        <button className="close-btn" onClick={onCancel}>×</button>
      </div>

      <form onSubmit={handleSubmit} className="teacher-form">
        <div className="form-group">
          <label>Tên Giáo Viên *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Nhập tên giáo viên"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Nhập email"
            />
          </div>
          <div className="form-group">
            <label>Số Điện Thoại *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Nhập số điện thoại"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Địa Chỉ</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Nhập địa chỉ"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Vị Trí Công Tác *</label>
            <select
              name="positionId"
              value={formData.positionId}
              onChange={handleChange}
              required
            >
              <option value="">-- Chọn vị trí --</option>
              {positions.map(pos => (
                <option key={pos._id} value={pos._id}>
                  {pos.name} ({pos.code})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Trạng Thái</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="active">Hoạt động</option>
              <option value="inactive">Không hoạt động</option>
              <option value="on_leave">Đang nghỉ</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Học Vấn</label>
          <input
            type="text"
            name="education"
            value={formData.education}
            onChange={handleChange}
            placeholder="Nhập học vấn"
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button type="submit" disabled={loading} className="btn-submit">
            {loading ? 'Đang tạo...' : 'Tạo Giáo Viên'}
          </button>
          <button type="button" onClick={onCancel} className="btn-cancel">
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateTeacher;
