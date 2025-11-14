'use client';

import { useState, useEffect } from 'react';

export default function DeerEcosystem() {
  const [scrollY, setScrollY] = useState(0);
  const [deerPosition, setDeerPosition] = useState({ x: 10, y: 50 });
  const [seeds, setSeeds] = useState([]);
  const [plants, setPlants] = useState([]);
  const [isSwimming, setIsSwimming] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setDeerPosition(prev => ({
        x: (prev.x + 0.5) % 100,
        y: 50 + Math.sin(Date.now() / 1000) * 10
      }));

      if (Math.random() > 0.7) {
        setSeeds(prev => [...prev, {
          id: Date.now(),
          x: deerPosition.x,
          y: deerPosition.y,
          age: 0
        }]);
      }

      setSeeds(prev => prev.map(seed => ({
        ...seed,
        age: seed.age + 1,
        y: seed.y + 0.5
      })).filter(seed => seed.age < 100));

      setSeeds(prev => {
        const matureSeed = prev.find(s => s.age > 50 && s.y > 80);
        if (matureSeed) {
          setPlants(p => [...p, {
            id: Date.now(),
            x: matureSeed.x,
            y: matureSeed.y,
            size: 0
          }]);
          return prev.filter(s => s.id !== matureSeed.id);
        }
        return prev;
      });

      setPlants(prev => prev.map(plant => ({
        ...plant,
        size: Math.min(plant.size + 0.5, 30)
      })));

      setIsSwimming(deerPosition.x > 40 && deerPosition.x < 60);
    }, 100);

    return () => clearInterval(interval);
  }, [deerPosition]);

  return (
    <div style={{
      width: '100%',
      minHeight: '300vh',
      background: 'linear-gradient(to bottom, #87CEEB 0%, #90EE90 30%, #3CB371 60%, #1E90FF 80%, #4682B4 100%)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Header */}
      <div style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        padding: '20px',
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, color: '#2d5016', fontSize: '2em' }}>🦌 हिरण - प्रकृति का बीज फैलाने वाला</h1>
        <p style={{ margin: '5px 0 0 0', color: '#555' }}>गति: 80 किमी/घंटा | तैराक | पारिस्थितिकी तंत्र का इंजीनियर</p>
      </div>

      {/* Animated Deer */}
      <div style={{
        position: 'fixed',
        left: `${deerPosition.x}%`,
        top: `${deerPosition.y}%`,
        transform: 'translate(-50%, -50%)',
        fontSize: isSwimming ? '4em' : '3em',
        transition: 'font-size 0.3s',
        zIndex: 100,
        filter: isSwimming ? 'drop-shadow(0 0 20px rgba(30, 144, 255, 0.8))' : 'none'
      }}>
        🦌
      </div>

      {/* Seeds */}
      {seeds.map(seed => (
        <div key={seed.id} style={{
          position: 'fixed',
          left: `${seed.x}%`,
          top: `${seed.y}%`,
          fontSize: '1em',
          transition: 'all 0.1s',
          zIndex: 50
        }}>
          🌱
        </div>
      ))}

      {/* Plants */}
      {plants.map(plant => (
        <div key={plant.id} style={{
          position: 'fixed',
          left: `${plant.x}%`,
          top: `${plant.y}%`,
          fontSize: `${plant.size}px`,
          transition: 'font-size 0.1s',
          zIndex: 10
        }}>
          🌳
        </div>
      ))}

      {/* Story Sections */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Section
          y={100}
          title="सुबह की रोशनी"
          content="जंगल में पहली हुई सुबह की कोमल रोशनी। झाड़ियों के बीच से हिरण निकल कर बाहर आता है।"
          icon="🌅"
          bgColor="rgba(255, 248, 220, 0.9)"
        />

        <Section
          y={800}
          title="भोजन की तलाश"
          content="घास, पत्ते, फूल, और फल से अपना पेट भरता है। इस दौरान पौधों के बीज उसके शरीर से चिपक जाते हैं।"
          icon="🌿"
          bgColor="rgba(144, 238, 144, 0.9)"
        />

        <Section
          y={1500}
          title="बीजों का फैलाव"
          content="जब हिरण हरकत करता है तो वह बीज ज़मीन पर गिर जाते हैं। आगे चल कर यही बीज पौधे का रूप ले लेते हैं।"
          icon="🌱"
          bgColor="rgba(152, 251, 152, 0.9)"
        />

        <Section
          y={2200}
          title="तैराकी का हुनर"
          content="हिरण को तैराकी बहुत अच्छी तरह आती है (80 किमी/घंटा की रफ्तार)। जब वह पानी में तैर कर पार जाता है तो बीजों से न सिर्फ पौधे निकलते हैं बल्कि जंगल का क्षेत्र भी विस्तारित होता है।"
          icon="🏊‍♂️"
          bgColor="rgba(173, 216, 230, 0.9)"
        />
      </div>

      {/* Footer */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        width: '100%',
        textAlign: 'center',
        color: 'white',
        fontSize: '1.2em',
        padding: '20px',
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(5px)'
      }}>
        <p style={{ margin: 0 }}>🌍 हिरण पारिस्थितिकी तंत्र में महत्वपूर्ण भूमिका निभाते हैं</p>
        <p style={{ margin: '10px 0 0 0', fontSize: '0.8em' }}>Scroll करें और देखें कैसे हिरण जंगल को बढ़ाते हैं</p>
      </div>

      {/* Floating Info */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'rgba(255,255,255,0.9)',
        padding: '15px',
        borderRadius: '10px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        zIndex: 1000
      }}>
        <div style={{ fontSize: '0.9em', color: '#333' }}>
          <div><strong>बीज गिराए:</strong> {seeds.length}</div>
          <div><strong>पौधे उगे:</strong> {plants.length}</div>
          <div><strong>स्थिति:</strong> {isSwimming ? '🏊 तैर रहा है' : '🏃 दौड़ रहा है'}</div>
        </div>
      </div>
    </div>
  );
}

function Section({ y, title, content, icon, bgColor }) {
  return (
    <div style={{
      position: 'absolute',
      top: `${y}px`,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '80%',
      maxWidth: '700px',
      padding: '40px',
      background: bgColor,
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{ fontSize: '4em', textAlign: 'center', marginBottom: '20px' }}>
        {icon}
      </div>
      <h2 style={{
        color: '#2d5016',
        fontSize: '2em',
        margin: '0 0 15px 0',
        textAlign: 'center'
      }}>
        {title}
      </h2>
      <p style={{
        color: '#444',
        fontSize: '1.2em',
        lineHeight: '1.6',
        textAlign: 'center',
        margin: 0
      }}>
        {content}
      </p>
    </div>
  );
}
