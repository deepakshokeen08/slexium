'use client';

export default function InteractiveBox() {
  return (
    <div className="w-full h-full relative">
      <iframe
        src="https://my.spline.design/robotlesson-iKYAl3acx1nR7FuOkhZjqcZU/"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; fullscreen"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
          backgroundColor: 'transparent',
        }}
      />
      {/* Hide Spline watermark with full-width bottom stripe */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32 z-50"
        style={{
          background: 'linear-gradient(to top, #000000 30%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
