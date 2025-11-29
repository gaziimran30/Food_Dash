import React from 'react'
import Header from './Components/Header/Header';
import Best_Delivered from './Components/Best_Delivered/Best_Delivered';
import ActiveSlider from './Components/ActiveSlider/ActiveSlider';
import Regular_Menu from './Components/Regular_Menu/Regular_Menu';
import Content from './Components/Content/Content';
import Footer from './Components/Footer/Footer';

const App = () => {
  return (
    <>
      <Header />
      <Best_Delivered />
      <ActiveSlider />
      <Regular_Menu />
      <Content />
      <Footer />
    </>
  )
}

export default App;