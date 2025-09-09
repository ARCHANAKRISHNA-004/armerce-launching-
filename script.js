document.body.innerHTML = `
  <header class="navbar">
    <div class="logo">
      <img src="images/Armerce logo horizontal 1 1.png" alt="Armerce Logo">
    </div>
    <div class="initiative">
      <img src="images/venture-from-talrop-logo.png" alt="Talrop Logo">
    </div>
  </header>
  <div class="background-shapes">
    <div class="bg-glow glow1"></div>
    <img src="images/AR Shopping 3D Model (2) 1 1.png" alt="floating" class="shape shape1">
    <div class="bg-glow glow2"></div>
    <img src="images/AR Shopping 3D Model (1) 1@3x 1.png" alt="floating" class="shape shape2">
    <div class="bg-glow glow3"></div>
    <img src="images/Image Recognition 3D Model 1 1.png" alt="floating" class="shape shape3">
  </div>
  <div class="main-container">
    <main class="content">
      <img src="images/Armerce logo horizontal 1 1.png" alt="Armerce Logo" class="main-logo">
      <p class="description">
        Enhances online shopping with AR-powered product visualisation, immersive experiences,
        and seamless integration, boosting customer engagement and satisfaction.
      </p>
      <h2 class="launching">LAUNCHING SOON!</h2>
    </main>
  </div>
`;

const style = document.createElement('style');
style.innerHTML = `
@keyframes float1 {
  0% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-20px) scale(1.05); }
  100% { transform: translateY(0) scale(1); }
}
@keyframes float2 {
  0% { transform: translateX(0) scale(1); }
  50% { transform: translateX(20px) scale(1.08); }
  100% { transform: translateX(0) scale(1); }
}
@keyframes float3 {
  0% { transform: translateY(0) scale(1); }
  50% { transform: translateY(18px) scale(0.97); }
  100% { transform: translateY(0) scale(1); }
}
.background-shapes {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  pointer-events: none;
  z-index: 0;
}
.shape1 { 
  position: absolute; top: 50px; left: -70px; width: 140px; opacity: 0.35; 
  animation: float1 4s ease-in-out infinite;
}
.glow1 { 
  position: absolute; top: -120px; left: -190px; width: 200px; height: 200px; 
  background: #4d20c8ff; border-radius: 50%; filter: blur(80px); opacity: 0.55; 
  animation: float1 5s ease-in-out infinite;
}
.shape2 { 
  position: absolute; top: 230px; right: -60px; width: 170px; opacity: 0.35; 
  animation: float2 6s ease-in-out infinite;
}
.glow2 { 
  position: absolute; top:380px; right: -110px; width: 200px; height: 200px; 
  background: #4d20c8ff; border-radius: 50%; filter: blur(80px); opacity: 0.55; 
  animation: float2 7s ease-in-out infinite;
}
.shape3 { 
  position: absolute; bottom: -70px; left: 180px; width: 150px; opacity: 0.35; 
  animation: float3 5s ease-in-out infinite;
}
.glow3 { 
  position: absolute; bottom: -280px; left: 150px; width: 200px; height: 400px; 
  background: #4d20c8ff; border-radius: 50%; filter: blur(80px); opacity: 0.55; 
  animation: float3 6s ease-in-out infinite;
}
`;
document.head.appendChild(style);


function setResponsiveLayout() {
  const desc = document.querySelector('.description');
  const launching = document.querySelector('.launching');
  const mainLogo = document.querySelector('.main-logo');
  const navbar = document.querySelector('.navbar');
  const initiativeImg = document.querySelector('.initiative img');

  const width = window.innerWidth;

  if (desc) desc.style.fontFamily = "'Figtree', Arial, sans-serif";
  if (launching) launching.style.fontFamily = "'Montserrat', Arial, sans-serif";

  // Desktop
  if (width > 1024) {
    if (desc) {
      desc.style.fontSize = '16px';
      desc.style.lineHeight = '1.3em';
      desc.style.color = '#33193dcc';
      desc.style.fontWeight = 'regular';
    }
    if (launching) {
      launching.style.fontSize = '44px';
      launching.style.fontWeight = 'bold';
      launching.style.color = '#2f196bff';
    }
    if (mainLogo) mainLogo.style.width = '310px';
    if (navbar) {
      navbar.style.height = '65px';
      navbar.style.padding = '12px 32px';
      navbar.style.borderRadius = '16px';
    }
    if (initiativeImg) initiativeImg.style.display = '';
  }
  // Tablet
  else if (width > 599 && width <= 1024) {
    if (desc) {
      desc.style.fontSize = '16px';
      desc.style.lineHeight = '1.3em';
      desc.style.color = '#33193dcc';
      desc.style.fontWeight = '400';
    }
    if (launching) {
      launching.style.fontSize = '52px';
      launching.style.fontWeight = 'bold';
      launching.style.color = '#2f196bff';
    }
    if (mainLogo) mainLogo.style.width = '340px';
    if (navbar) {
      navbar.style.height = '56px';
      navbar.style.padding = '10px 18px';
      navbar.style.borderRadius = '16px';
    }
  }
  // Mobile
  else {
    if (desc) {
      desc.style.fontSize = '16px';
      desc.style.lineHeight = '1.3em';
      desc.style.color = '#33193dcc';
      desc.style.fontWeight = '400';
      desc.style.margin = '0 54px 0 54px';
    }
    if (launching) {
      launching.style.fontSize = '30px';
      launching.style.fontWeight = 'bold';
      launching.style.color = '#2f196bff';
      launching.style.marginTop = '12px';
    }
    if (mainLogo) mainLogo.style.width = '245px';
    if (navbar) {
      navbar.style.height = '55px';
      navbar.style.padding = '8px 8px';
      navbar.style.borderRadius = '12px';
    }
    if (initiativeImg) initiativeImg.style.display = 'none';
  }
}

// Initial call
setResponsiveLayout();

// Update on resize
window.addEventListener('resize', setResponsiveLayout);