import watchesData from '../watches.json';

function extractImageUrl(text = '') {
  if (typeof text !== 'string') return null;
  // Match Markdown images ![alt](url) or raw URLs ending in image extensions
  const mdMatch = text.match(/!\[.*?\]\((.*?)\)/);
  if (mdMatch) return mdMatch[1];
  
  const urlMatch = text.match(/(https?:\/\/[^\s]+?\.(?:png|jpg|jpeg|gif|webp))/i);
  return urlMatch ? urlMatch[1] : null;
}

export default function Home() {
  // Normalize JSON into an array of objects
  let rawCards = [];
  
  if (Array.isArray(watchesData)) {
    rawCards = watchesData;
  } else if (watchesData && typeof watchesData === 'object') {
    if (Array.isArray(watchesData.cards)) {
      rawCards = watchesData.cards;
    } else if (watchesData.cards && typeof watchesData.cards === 'object') {
      rawCards = Object.values(watchesData.cards);
    } else {
      rawCards = Object.values(watchesData);
    }
  }

  // Filter out meta/collection cards
  const watches = rawCards.filter((card) => {
    if (!card || typeof card !== 'object') return false;
    const title = (card.name || card.title || card.name_plain || '').toLowerCase();
    return title !== 'collection' && title !== 'watch collection';
  });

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
          // Check all possible title fields used by Supernotes JSON exports
          const title = watch.name || watch.title || watch.name_plain || watch.caption || `Watch #${index + 1}`;
          
          // Check all possible content/body fields
          const content = watch.markup || watch.content || watch.description || watch.body || watch.html || '';
          
          const imageUrl = extractImageUrl(content) || watch.image || watch.cover;
          const cleanDescription = typeof content === 'string' 
            ? content.replace(/!\[.*?\]\((.*?)\)/g, '').trim() 
            : '';

          return (
            <div 
              key={watch.id || watch.pk || index} 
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
