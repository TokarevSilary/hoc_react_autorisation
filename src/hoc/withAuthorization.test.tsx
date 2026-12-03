import { describe, it, expect } from 'vitest';
import { create, act } from 'react-test-renderer';
import withAuthorization from './withAuthorization';
import type { CurrentUser } from '../types';
import AccessDenied from '../components/AccessDenied';


function AdminPanel({ currentUser }: { currentUser: CurrentUser }) {
        return (
    <> 
        <div>Админская панель</div>
        <div>Добро пожаловать, ваш уровень доступа: {currentUser.roles.join(', ')}</div>
  </>
);
};

const ProtectedPanel = withAuthorization(AdminPanel, ['admin']);




describe('withAuthorization HOC', () => {
it('Доступ для Админа разрешен', () => {
    const user: CurrentUser | null = { roles: ['admin'] };
let component;
act(() => {
    component = create(<ProtectedPanel currentUser={user} />);
});
expect(component!.root.findByType(AdminPanel)).toBeDefined();
    })

    it('Доступ для пользователя запрещен', () => {
    const user: CurrentUser | null = { roles: ['user'] };
let component;
act(() => {
    component = create(<ProtectedPanel currentUser={user} />);
});
expect(component!.root.findByType(AccessDenied)).toBeDefined();
    });
it('Доступ пустого пользователя запрещен', () => {
    const user: CurrentUser | null = null;
let component;
act(() => {
    component = create(<ProtectedPanel currentUser={user} />);
});
expect(component!.root.findByType(AccessDenied)).toBeDefined();
    })
})