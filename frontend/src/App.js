import Header from './components/Header';
import Footer from './components/Footer';

import Homescreen from './screens/Homescreen';
import ProductDetail from './screens/ProductDetail';
import ProductList from './screens/ProductList';

import { Container } from 'react-bootstrap';
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom';

function App() {
  return (
    <Router>
      <Header />
        <main className='py-3'>
          <Container>
            <Routes>
              <Route path='/' element={<Homescreen />} />
              <Route path='/product/:id' element={<ProductDetail />} />
            </Routes>
          </Container>
        </main>
      <Footer />
    </Router>
  );
}

export default App;
