import React, { useState, useEffect } from 'react';
import { getTeachers, deleteTeacher } from '../services/api';
import CreateTeacher from './CreateTeacher';
import './TeacherList.css';

function TeacherList() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    fetchTeachers();
  }, [currentPage, pageSize]);

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const response = await getTeachers(currentPage, pageSize);
      if (response.data.success) {
        setTeachers(response.data.data);
        setTotalPages(response.data.pagination.pages);
      }
    } catch (err) {
      setError('Error fetching teachers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa giáo viên này?')) {
      try {
        const response = await deleteTeacher(id);
        if (response.data.success) {
          alert('Giáo viên đã được xóa');
          fetchTeachers();
        }
      } catch (err) {
        alert('Error deleting teacher');
      }
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (e) => {
    setPageSize(parseInt(e.target.value));
    setCurrentPage(1);
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'active': { text: 'Hoạt động', class: 'badge-active' },
      'inactive': { text: 'Không hoạt động', class: 'badge-inactive' },
      'on_leave': { text: 'Đang nghỉ', class: 'badge-leave' }
    };
    return statusMap[status] || { text: status, class: 'badge-default' };
  };

  if (showCreateForm) {
    return (
      <CreateTeacher
        onSuccess={() => {
          setShowCreateForm(false);
          fetchTeachers();
        }}
        onCancel={() => setShowCreateForm(false)}
      />
    );
  }

  return (
    <div className="teacher-list-container">
      <div className="list-header">
        <h2>Danh Sách Giáo Viên</h2>
        <button
          className="btn-create"
          onClick={() => setShowCreateForm(true)}
        >
          + Thêm Giáo Viên
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Đang tải dữ liệu...</div>
      ) : teachers.length === 0 ? (
        <div className="no-data">Chưa có giáo viên nào</div>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="teacher-table">
              <thead>
                <tr>
                  <th>Mã</th>
                  <th>Tên</th>
                  <th>Email</th>
                  <th>Số Điện Thoại</th>
                  <th>Địa Chỉ</th>
                  <th>Trạng Thái</th>
                  <th>Vị Trí</th>
                  <th>Học Vấn</th>
                  <th>Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map(teacher => {
                  const status = getStatusBadge(teacher.status);
                  return (
                    <tr key={teacher._id}>
                      <td className="code">{teacher.code}</td>
                      <td>{teacher.name}</td>
                      <td>{teacher.email}</td>
                      <td>{teacher.phone}</td>
                      <td>{teacher.address || '-'}</td>
                      <td>
                        <span className={`badge ${status.class}`}>
                          {status.text}
                        </span>
                      </td>
                      <td>{teacher.positionId?.name || '-'}</td>
                      <td>{teacher.education || '-'}</td>
                      <td className="actions">
                        <button className="btn-delete" onClick={() => handleDelete(teacher._id)}>
                          Xóa
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="pagination-container">
            <div className="page-size">
              <label>Hiển thị:</label>
              <select value={pageSize} onChange={handlePageSizeChange}>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <span>trên mỗi trang</span>
            </div>

            <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="btn-nav"
              >
                ← Trước
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                >
                  {page}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="btn-nav"
              >
                Sau →
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default TeacherList;
