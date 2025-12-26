import { useEffect, useState } from "react";
import withLoader from "../hoc/withLoader";
import "../loader.css";

function UserList({ users }) {
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}

const EnhancedUserList = withLoader(UserList);

export default function UserContainer() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setUsers([
        { id: 1, name: "Sureka" },
        { id: 2, name: "React Developer" },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <EnhancedUserList
      users={users}
      loading={loading}
      error={error}
    />
  );
}
