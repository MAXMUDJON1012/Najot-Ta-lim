import { useState } from "react";
import { users } from "./data/users";
import Modal from "./components/Modal";

function App() {
  const [userList, setUserList] = useState(users);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  function handleDelete(id) {
    setUserList((prev) => prev.filter((item) => item.id !== id));
  }

  function handleEditClick(user) {
    setEditingUser(user);
    setShowModal(true);
  }

  function handleSave(updatedUser) {
    setUserList((prev) =>
      prev.map((item) => (item.id === updatedUser.id ? updatedUser : item))
    );
    setShowModal(false);
    setEditingUser(null);
  }

  function handleReset() {
    setUserList(users);
  }

  return (
    <div className="app">
      {userList.length === 0 ? (
        <div className="empty-state">
          <p>Foydalanuvchilar ro‘yxati bo‘sh</p>
          <button type="button" className="showModal-btn" onClick={handleReset}>
            Qayta tiklash
          </button>
        </div>
      ) : (
        <table className="users-table">
          <tbody>
            {userList.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.job}</td>
                <td>{user.role}</td>
                <td>
                  <button type="button" onClick={() => handleEditClick(user)}>
                    edit
                  </button>
                </td>
                <td>
                  <button type="button" onClick={() => handleDelete(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && editingUser && (
        <Modal
          key={editingUser.id}
          user={editingUser}
          onSave={handleSave}
          setShowModal={setShowModal}
        />
      )}
    </div>
  );
}

export default App;
