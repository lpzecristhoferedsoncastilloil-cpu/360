import { useState } from 'react'; 
import { Entity, Scene } from 'aframe-react';
import './App.css';
import HelloName from './components/HelloName';

function App() {
 
  const [skyImage, setSkyImage] = useState('/nose.jpg');
  

  const [boxColor, setBoxColor] = useState('red');

  
  const handleClick = () => {
   
    setSkyImage('/playa.jpg');

    
    setBoxColor('blue');
  };

  return (
    <>
      <Scene>
        
        <Entity
          primitive="a-sky"
          src={skyImage}
          rotation="0 -90 0"
        />

        <Entity primitive="a-camera" rotation="0 1.6 0">
          
          <Entity primitive="a-cursor" />
        </Entity>
        
        
        <Entity
          primitive="a-box"
          position="0 1 -3" 
          color={boxColor} 
          events={{ 
            click: handleClick
          }}
        />
        
        <HelloName name='cristhofer'></HelloName>
      </Scene>
    </>
  );
}

export default App;