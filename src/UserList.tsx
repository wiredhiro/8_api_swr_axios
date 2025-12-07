// UserList.tsx
import React from 'react';
import useSWR from 'swr';
import { fetchUsers, User } from './UserService';

const UserList: React.FC = () => {
  // useSWRフックを使ってデータを取得
  const { data, error } = useSWR<User[]>('users', fetchUsers);

  if (error) return <p>Error loading users</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {data.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
