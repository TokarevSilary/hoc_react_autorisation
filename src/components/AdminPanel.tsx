import type { CurrentUser } from "../types";

function AdminPanel({ currentUser }: { currentUser: CurrentUser }) {
  return (
    <> 
  <div>Админская панель</div>
  <div>Добро пожаловать, ваш уровень доступа: {currentUser.roles.join(', ')}</div>
  </>
);
}

export default AdminPanel;