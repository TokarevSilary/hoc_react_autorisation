import withAuthorization from './hoc/withAuthorization';
import AdminPanel from './components/AdminPanel';

const AdministrationPanel = withAuthorization(
  AdminPanel,
  ['admin', 'superadmin', 'moderator']
);


function App() {
  return (
    <>
      <AdministrationPanel currentUser={{ roles: ['moderator'] }} />
    </>
  )
}

export default App
