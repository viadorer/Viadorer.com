import { useState, useEffect } from 'react';
import '../Admin.css';

const API_URL = 'http://localhost:3001/api';

function Admin() {
  const [activeTab, setActiveTab] = useState('places');
  const [places, setPlaces] = useState([]);
  const [curators, setCurators] = useState([]);
  const [cities, setCities] = useState([]);
  const [vibeTags, setVibeTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPlace, setEditingPlace] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [placesRes, curatorsRes, citiesRes, tagsRes] = await Promise.all([
        fetch(`${API_URL}/places?limit=100`),
        fetch(`${API_URL}/curators`),
        fetch(`${API_URL}/cities`),
        fetch(`${API_URL}/vibe-tags`),
      ]);
      
      setPlaces(await placesRes.json());
      setCurators(await curatorsRes.json());
      setCities(await citiesRes.json());
      setVibeTags(await tagsRes.json());
    } catch (error) {
      console.error('Failed to load data:', error);
    }
    setLoading(false);
  };

  const handleDeletePlace = async (id) => {
    if (!confirm('Opravdu smazat toto místo?')) return;
    
    try {
      await fetch(`${API_URL}/places/${id}`, { method: 'DELETE' });
      setPlaces(places.filter(p => p.id !== id));
    } catch (error) {
      console.error('Failed to delete place:', error);
    }
  };

  const handleEditPlace = (place) => {
    setEditingPlace(place);
    setShowForm(true);
  };

  const handleNewPlace = () => {
    setEditingPlace(null);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Načítám data...</p>
      </div>
    );
  }

  return (
    <div className="admin">
      <header className="admin-header">
        <h1>Viadorer Admin</h1>
        <nav className="admin-nav">
          <button 
            className={activeTab === 'places' ? 'active' : ''} 
            onClick={() => setActiveTab('places')}
          >
            Místa ({places.length})
          </button>
          <button 
            className={activeTab === 'curators' ? 'active' : ''} 
            onClick={() => setActiveTab('curators')}
          >
            Kurátoři ({curators.length})
          </button>
          <button 
            className={activeTab === 'cities' ? 'active' : ''} 
            onClick={() => setActiveTab('cities')}
          >
            Města ({cities.length})
          </button>
        </nav>
      </header>

      <main className="admin-main">
        {activeTab === 'places' && (
          <PlacesTab 
            places={places}
            curators={curators}
            cities={cities}
            vibeTags={vibeTags}
            onEdit={handleEditPlace}
            onDelete={handleDeletePlace}
            onNew={handleNewPlace}
            showForm={showForm}
            setShowForm={setShowForm}
            editingPlace={editingPlace}
            onSave={loadData}
          />
        )}
        
        {activeTab === 'curators' && (
          <CuratorsTab curators={curators} />
        )}
        
        {activeTab === 'cities' && (
          <CitiesTab cities={cities} />
        )}
      </main>
    </div>
  );
}

// ============================================
// PLACES TAB
// ============================================

function PlacesTab({ places, curators, cities, vibeTags, onEdit, onDelete, onNew, showForm, setShowForm, editingPlace, onSave }) {
  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>Místa</h2>
        <button className="btn-primary" onClick={onNew}>
          + Přidat místo
        </button>
      </div>

      {showForm && (
        <PlaceForm 
          place={editingPlace}
          curators={curators}
          cities={cities}
          vibeTags={vibeTags}
          onClose={() => setShowForm(false)}
          onSave={() => { setShowForm(false); onSave(); }}
        />
      )}

      <div className="places-grid">
        {places.map(place => (
          <div key={place.id} className="place-card-admin">
            <div className="place-card-header">
              <span className={`status-badge ${place.status.toLowerCase()}`}>
                {place.status}
              </span>
              <span className="score">{place.overallScore?.toFixed(1)}</span>
            </div>
            
            <h3>{place.cachedName || place.slug}</h3>
            <p className="place-location">{place.neighborhood}, {place.city?.name}</p>
            <p className="place-category">{formatCategory(place.category)}</p>
            
            <div className="place-tags">
              {place.vibeTags?.slice(0, 3).map(tag => (
                <span key={tag.id} className="tag-small">{tag.name}</span>
              ))}
            </div>
            
            <div className="place-curator">
              Kurátor: {place.curator?.name}
            </div>
            
            <div className="place-actions">
              <button onClick={() => onEdit(place)}>Upravit</button>
              <button className="danger" onClick={() => onDelete(place.id)}>Smazat</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// PLACE FORM
// ============================================

function PlaceForm({ place, curators, cities, vibeTags, onClose, onSave }) {
  const [formData, setFormData] = useState({
    googlePlaceId: place?.googlePlaceId || '',
    slug: place?.slug || '',
    cachedName: place?.cachedName || '',
    cachedAddress: place?.cachedAddress || '',
    cityId: place?.cityId || '',
    neighborhood: place?.neighborhood || '',
    category: place?.category || 'GASTRO_DAILY_WIN',
    priceLevel: place?.priceLevel || 'COMFORT',
    curatorId: place?.curatorId || '',
    whyItsHere: place?.whyItsHere || '',
    bestFor: place?.bestFor || '',
    notFor: place?.notFor || '',
    truthNote: place?.truthNote || '',
    bestTime: place?.bestTime || '',
    avoidTime: place?.avoidTime || '',
    seasonalNote: place?.seasonalNote || '',
    scoreMatch: place?.scoreMatch || 8.0,
    scoreVibe: place?.scoreVibe || 8.0,
    scoreValue: place?.scoreValue || 8.0,
    scoreReliability: place?.scoreReliability || 8.0,
    vibeTagIds: place?.vibeTags?.map(t => t.id) || [],
    status: place?.status || 'PENDING',
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleScoreChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: parseFloat(value) }));
  };

  const handleTagToggle = (tagId) => {
    setFormData(prev => ({
      ...prev,
      vibeTagIds: prev.vibeTagIds.includes(tagId)
        ? prev.vibeTagIds.filter(id => id !== tagId)
        : [...prev.vibeTagIds, tagId],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const url = place 
        ? `http://localhost:3001/api/places/${place.id}`
        : 'http://localhost:3001/api/places';
      
      const response = await fetch(url, {
        method: place ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        onSave();
      } else {
        alert('Chyba při ukládání');
      }
    } catch (error) {
      console.error('Save error:', error);
      alert('Chyba při ukládání');
    }
    
    setSaving(false);
  };

  const categories = [
    { value: 'ACCOMMODATION_ESSENTIAL', label: 'Ubytování - Essential' },
    { value: 'ACCOMMODATION_SIGNATURE', label: 'Ubytování - Signature' },
    { value: 'ACCOMMODATION_ICONIC', label: 'Ubytování - Iconic' },
    { value: 'GASTRO_DAILY_WIN', label: 'Gastro - Daily Win' },
    { value: 'GASTRO_SIGNATURE', label: 'Gastro - Signature' },
    { value: 'GASTRO_ONCE_IN_CITY', label: 'Gastro - Once in City' },
    { value: 'EXPERIENCE_LOCAL_RITUAL', label: 'Zážitek - Local Ritual' },
    { value: 'EXPERIENCE_CURATED', label: 'Zážitek - Curated' },
    { value: 'EXPERIENCE_PRIVATE', label: 'Zážitek - Private' },
  ];

  const priceLevels = [
    { value: 'SMART', label: 'Smart (Essential)' },
    { value: 'COMFORT', label: 'Comfort (Signature)' },
    { value: 'ICONIC', label: 'Iconic' },
  ];

  const statuses = [
    { value: 'PENDING', label: 'Čeká na schválení' },
    { value: 'TRIAL', label: 'Zkušební období' },
    { value: 'VERIFIED', label: 'Ověřené' },
    { value: 'SUSPENDED', label: 'Pozastavené' },
  ];

  return (
    <div className="form-overlay">
      <div className="form-modal">
        <div className="form-header">
          <h2>{place ? 'Upravit místo' : 'Nové místo'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-section">
              <h3>Základní info</h3>
              
              <label>
                Google Place ID
                <input 
                  type="text" 
                  name="googlePlaceId" 
                  value={formData.googlePlaceId}
                  onChange={handleChange}
                  placeholder="ChIJ..."
                  required
                />
              </label>
              
              <label>
                Slug (URL)
                <input 
                  type="text" 
                  name="slug" 
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="cafe-savoy-praha"
                  required
                />
              </label>
              
              <label>
                Název (cache)
                <input 
                  type="text" 
                  name="cachedName" 
                  value={formData.cachedName}
                  onChange={handleChange}
                  placeholder="Café Savoy"
                />
              </label>
              
              <label>
                Adresa (cache)
                <input 
                  type="text" 
                  name="cachedAddress" 
                  value={formData.cachedAddress}
                  onChange={handleChange}
                />
              </label>
              
              <label>
                Město
                <select name="cityId" value={formData.cityId} onChange={handleChange} required>
                  <option value="">Vyber město</option>
                  {cities.map(city => (
                    <option key={city.id} value={city.id}>{city.name}</option>
                  ))}
                </select>
              </label>
              
              <label>
                Čtvrť
                <input 
                  type="text" 
                  name="neighborhood" 
                  value={formData.neighborhood}
                  onChange={handleChange}
                  placeholder="Malá Strana"
                />
              </label>
              
              <label>
                Kategorie
                <select name="category" value={formData.category} onChange={handleChange}>
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </label>
              
              <label>
                Cenová úroveň
                <select name="priceLevel" value={formData.priceLevel} onChange={handleChange}>
                  {priceLevels.map(level => (
                    <option key={level.value} value={level.value}>{level.label}</option>
                  ))}
                </select>
              </label>
              
              <label>
                Kurátor
                <select name="curatorId" value={formData.curatorId} onChange={handleChange} required>
                  <option value="">Vyber kurátora</option>
                  {curators.map(curator => (
                    <option key={curator.id} value={curator.id}>{curator.name}</option>
                  ))}
                </select>
              </label>
              
              <label>
                Status
                <select name="status" value={formData.status} onChange={handleChange}>
                  {statuses.map(status => (
                    <option key={status.value} value={status.value}>{status.label}</option>
                  ))}
                </select>
              </label>
            </div>
            
            <div className="form-section">
              <h3>Kurátorský obsah</h3>
              
              <label>
                Proč je to tady
                <textarea 
                  name="whyItsHere" 
                  value={formData.whyItsHere}
                  onChange={handleChange}
                  rows={3}
                  required
                />
              </label>
              
              <label>
                Pro koho
                <textarea 
                  name="bestFor" 
                  value={formData.bestFor}
                  onChange={handleChange}
                  rows={2}
                  required
                />
              </label>
              
              <label>
                Pro koho NE
                <textarea 
                  name="notFor" 
                  value={formData.notFor}
                  onChange={handleChange}
                  rows={2}
                />
              </label>
              
              <label>
                Co čekat / nečekat
                <textarea 
                  name="truthNote" 
                  value={formData.truthNote}
                  onChange={handleChange}
                  rows={2}
                  required
                />
              </label>
              
              <label>
                Nejlepší čas
                <input 
                  type="text" 
                  name="bestTime" 
                  value={formData.bestTime}
                  onChange={handleChange}
                  placeholder="Všední den ráno 8-10"
                />
              </label>
              
              <label>
                Kdy se vyhnout
                <input 
                  type="text" 
                  name="avoidTime" 
                  value={formData.avoidTime}
                  onChange={handleChange}
                  placeholder="Neděle 10-12"
                />
              </label>
              
              <label>
                Sezónní poznámka
                <input 
                  type="text" 
                  name="seasonalNote" 
                  value={formData.seasonalNote}
                  onChange={handleChange}
                />
              </label>
            </div>
            
            <div className="form-section">
              <h3>Vibe tagy</h3>
              <div className="tags-grid">
                {vibeTags.map(tag => (
                  <label key={tag.id} className="tag-checkbox">
                    <input 
                      type="checkbox"
                      checked={formData.vibeTagIds.includes(tag.id)}
                      onChange={() => handleTagToggle(tag.id)}
                    />
                    {tag.name}
                  </label>
                ))}
              </div>
            </div>
            
            <div className="form-section">
              <h3>Skóre (1-10)</h3>
              
              <label>
                Match (sedí popisu): {formData.scoreMatch}
                <input 
                  type="range" 
                  name="scoreMatch" 
                  min="1" max="10" step="0.1"
                  value={formData.scoreMatch}
                  onChange={handleScoreChange}
                />
              </label>
              
              <label>
                Vibe (atmosféra): {formData.scoreVibe}
                <input 
                  type="range" 
                  name="scoreVibe" 
                  min="1" max="10" step="0.1"
                  value={formData.scoreVibe}
                  onChange={handleScoreChange}
                />
              </label>
              
              <label>
                Value (cena/zážitek): {formData.scoreValue}
                <input 
                  type="range" 
                  name="scoreValue" 
                  min="1" max="10" step="0.1"
                  value={formData.scoreValue}
                  onChange={handleScoreChange}
                />
              </label>
              
              <label>
                Reliability (spolehlivost): {formData.scoreReliability}
                <input 
                  type="range" 
                  name="scoreReliability" 
                  min="1" max="10" step="0.1"
                  value={formData.scoreReliability}
                  onChange={handleScoreChange}
                />
              </label>
              
              <div className="overall-score">
                Celkové skóre: <strong>
                  {(formData.scoreMatch * 0.3 + formData.scoreVibe * 0.3 + formData.scoreValue * 0.25 + formData.scoreReliability * 0.15).toFixed(1)}
                </strong>
              </div>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" onClick={onClose}>Zrušit</button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Ukládám...' : 'Uložit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================
// CURATORS TAB
// ============================================

function CuratorsTab({ curators }) {
  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>Kurátoři</h2>
        <button className="btn-primary">+ Přidat kurátora</button>
      </div>
      
      <div className="curators-grid">
        {curators.map(curator => (
          <div key={curator.id} className="curator-card">
            <div className="curator-avatar">
              {curator.avatarUrl ? (
                <img src={curator.avatarUrl} alt={curator.name} />
              ) : (
                <span>{curator.name.charAt(0)}</span>
              )}
            </div>
            <h3>{curator.name}</h3>
            <p className="curator-city">{curator.city?.name}</p>
            <p className="curator-bio">{curator.bio}</p>
            <div className="curator-stats">
              <span>{curator._count?.places || 0} míst</span>
              <span>{curator._count?.itineraries || 0} itinerářů</span>
            </div>
            <div className="curator-badges">
              {curator.isVerified && <span className="badge verified">Ověřený</span>}
              {curator.isActive && <span className="badge active">Aktivní</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// CITIES TAB
// ============================================

function CitiesTab({ cities }) {
  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>Města</h2>
        <button className="btn-primary">+ Přidat město</button>
      </div>
      
      <div className="cities-grid">
        {cities.map(city => (
          <div key={city.id} className="city-card">
            <h3>{city.name}</h3>
            <p>{city.country}</p>
            <div className="city-stats">
              <span>{city._count?.places || 0} míst</span>
              <span>Max: {city.maxPlaces}</span>
            </div>
            <div className="city-badges">
              {city.isActive && <span className="badge active">Aktivní</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// HELPERS
// ============================================

function formatCategory(category) {
  const labels = {
    ACCOMMODATION_ESSENTIAL: 'Ubytování - Essential',
    ACCOMMODATION_SIGNATURE: 'Ubytování - Signature',
    ACCOMMODATION_ICONIC: 'Ubytování - Iconic',
    GASTRO_DAILY_WIN: 'Gastro - Daily Win',
    GASTRO_SIGNATURE: 'Gastro - Signature',
    GASTRO_ONCE_IN_CITY: 'Gastro - Once in City',
    EXPERIENCE_LOCAL_RITUAL: 'Zážitek - Local Ritual',
    EXPERIENCE_CURATED: 'Zážitek - Curated',
    EXPERIENCE_PRIVATE: 'Zážitek - Private',
  };
  return labels[category] || category;
}

export default Admin;
