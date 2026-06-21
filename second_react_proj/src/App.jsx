import React from 'react';
import Students from './Students';

// 1. Import the images directly
import img1 from './assets/image1.jpg';
import img2 from './assets/image2.jpg';

function App() {
  return (
    <>
      <Students link={img1} name="Akash" age={23} />
      <Students link={img2} name="Harsh" age={47} />
    </>
  );
}

export default App;