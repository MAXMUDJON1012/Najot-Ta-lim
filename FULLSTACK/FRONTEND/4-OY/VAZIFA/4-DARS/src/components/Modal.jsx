import React, { useState } from "react";

function Modal({ user, onSave, setShowModal }) {
  const [name, setName] = useState(user.name);
  const [job, setJob] = useState(user.job);
  const [role, setRole] = useState(user.role);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !job.trim()) return;
    onSave({
      ...user,
      name: name.trim(),
      job: job.trim(),
      role,
    });
  }

  return (
    <div className="modal-backdrop" onClick={() => setShowModal(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <img
            src={user.image}
            alt={`${user.name} ${user.lastname}`}
            className="modal-avatar"
          />
          <div>
            <h2>
              Tahrirlash: {user.name} {user.lastname}
            </h2>
            <p className="modal-subtitle">{user.address}</p>
          </div>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="modal-field">
            <span>Ism</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label className="modal-field">
            <span>Kasb</span>
            <input
              type="text"
              value={job}
              onChange={(e) => setJob(e.target.value)}
              required
            />
          </label>

          <label className="modal-field">
            <span>Rol</span>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="user">user</option>
              <option value="admin">admin</option>
              <option value="moderator">moderator</option>
            </select>
          </label>

          <div className="modal-btns">
            <button type="submit" className="qoshish">
              Saqlash
            </button>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="bekor"
            >
              Bekor qilish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;
