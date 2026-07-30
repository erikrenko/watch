import watchesData from '../watches.json';

function extractImageUrl(text = '') {
  const match = text.match(/!\[.*?\]\((.*?)\)/);
  return match ? match[1] : null;
}

export default function Home() {
  const rawCards = Array.isArray(watchesData) 
    ? watchesData 
    : Object.values(watchesData.cards || watchesData);

  const watches = rawCards.filter(
    (card) => card.name?.toLowerCase() !== 'collection' && card.title?.toLowerCase() !== 'collection'
  );

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <header style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: '700', color: '#1a202c', margin: 0 }}>
          Watch Collection
        </h1>
        <p style={{ color: '#718096', marginTop: '0.5rem' }}>
          {watches.length} Timepieces
        </p>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem'
      }}>
        {watches.map((watch, index) => {
          const title = watch.name || watch.title || 'Untitled Watch';
          const content = watch.markup || watch.content || watch.description || '';
          
          const imageUrl = extractImageUrl(content);
          const cleanDescription = content.replace(/!\[.*?\]\((.*?)\)/g, '').trim();

          return (
            <div 
              key={watch.id || index} 
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '1.25rem',
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {imageUrl && (
                <div style={{ width: '100%', height: '240px', borderRadius: '10px', overflow: 'hidden', backgroundColor: '#f8fafc', marginBottom: '1rem' }}>
                  <img 
                    src={imageUrl} 
                    alt={title} 
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                  />
                </div>
              )}

              <h3 style={{ fontSize: '1.15rem', fontWeight: '600', margin: '0 0 0.5rem 0', color: '#1a202c' }}>
                {title}
              </h3>

              {cleanDescription && (
                <p style={{ fontSize: '0.9rem', color: '#4a5568', lineHeight: '1.5', whiteSpace: 'pre-line', margin: 0 }}>
                  {cleanDescription}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
