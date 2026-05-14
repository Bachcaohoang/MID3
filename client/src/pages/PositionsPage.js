import React, { useState, useEffect } from 'react';
import { getPositions, createPosition } from '../services/api';
import './PositionsPage.css';

function PositionsPage() {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchPositions();
  }, []);

  const fetchPositions = async () => {
    setLoading(true);
    try {
      const response = await getPositions(1, 100);
      if (response.data.success) {
        setPositions(response.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const response = await createPosition({ name, description });
      if (response.data.success) {
        setName('');
        setDescription('');
        fetchPositions();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating position');
    }
  };

  return (
    <div className="positions-page">
      <h2>Danh sách vị trí công tác</h2>
      <div className="positions-container">
        <form className="position-form" onSubmit={handleCreate}>
          <div className="form-group">
            <label>Tên vị trí *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Mô tả</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <button type="submit" className="btn-create">Tạo vị trí</button>
        </form>

        <div className="positions-list">
          {loading ? (
            <div>Đang tải...</div>
          ) : positions.length === 0 ? (
            <div>Chưa có vị trí nào</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Mã</th>
                  <th>Tên</th>
                  <th>Mô tả</th>
                </tr>
              </thead>
              <tbody>
                {positions.map(pos => (
                  <tr key={pos._id}>
                    <td>{pos.code}</td>
                    <td>{pos.name}</td>
                    <td>{pos.description || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default PositionsPage;
