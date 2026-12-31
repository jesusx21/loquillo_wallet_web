import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home, SignUp } from '@/pages';
import type { API } from './API/API';
// import Navbar from './components/Navbar';
// import Budgets from './pages/Budgets';
// import Expenses from './pages/Expenses';
// import LoansAndDebts from './pages/LoansAndDebts';
// import Savings from './pages/Savings';
// import SharedExpenses from './pages/SharedExpenses';
// import Wallets from './pages/Wallets';

type AppProps = {
  api: API;
};

function App({ api }: AppProps) {
  return (
    <>
      <Router>
      {/* <Navbar /> */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/sign-up' element={<SignUp api={api} />} />
          {/* <Route path='/wallets' element={<Wallets />} />
          <Route path='/shared-expenses' element={<SharedExpenses />} />
          <Route path='/loans-debts' element={<LoansAndDebts />} />
          <Route path='/budgets' element={<Budgets />} />
          <Route path='/savings' element={<Savings />} />
          <Route path='/expenses' element={<Expenses />} */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
