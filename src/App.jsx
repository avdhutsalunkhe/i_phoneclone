import Navbar from './components/Navbar';
import Advt from './components/advt.jsx';
import Highlights from './components/Highlights';
import Model from './components/Model.jsx';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import Test from './components/Test.jsx';
import TitaniumText from './components/TitaniumText.jsx';
import Slider from './components/slider.jsx';

const App = () => {
  return (
    <main className="bg-black">
    <Navbar/>
     <Advt/>
     <Highlights/>
     <Model/>
     <TitaniumText/>
     <Test/>
     <Features/>
     <HowItWorks/>

     <Footer/>
    </main>
  )
}

export default App;