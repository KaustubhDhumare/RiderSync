// src/components/LocationInput.jsx
import { useState, useEffect } from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import axios from 'axios';

const LocationInput = ({ label, placeholder, onLocationSelect, externalValue }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Force the internal input state to match the parent's injected GPS value
  useEffect(() => {
    if (externalValue) {
      setQuery(externalValue);
      setShowDropdown(false);
    }
  }, [externalValue]);

  // Debounce the search so we don't spam the free API
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.length > 2 && showDropdown) {
        setIsSearching(true);
        try {
          const res = await axios.get('https://nominatim.openstreetmap.org/search', {
            params: {
              format: 'json',
              q: query,
              limit: 5
            }
          });

          setSuggestions(res.data);
        } catch (error) {
          console.error("Geocoding error:", error);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSuggestions([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query, showDropdown]);

  const handleSelect = (place) => {
    const shortName = place.display_name.split(',').slice(0, 3).join(',');

    setQuery(shortName);
    setShowDropdown(false);

    onLocationSelect({
      name: shortName,
      coords: {
        lat: parseFloat(place.lat),
        lng: parseFloat(place.lon)
      }
    });
  };

  return (
    <div className="relative">
      {label && <label className="block text-sm font-medium text-textMuted mb-2">{label}</label>}

      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <MapPin className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          placeholder={placeholder}
          className="block w-full pl-10 pr-10 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain placeholder:text-textMuted/50 focus:ring-2 focus:ring-primary/40 focus:border-primary/60 focus:outline-none transition-all text-sm"
        />
        {isSearching && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center">
            <Loader2 className="h-4 w-4 text-primary animate-spin" />
          </div>
        )}
      </div>

      {/* Autocomplete Dropdown */}
      {showDropdown && suggestions.length > 0 && (
        <ul className="absolute z-50 w-full mt-2 bg-surface/95 backdrop-blur-xl border border-white/[0.1] rounded-xl shadow-2xl max-h-60 overflow-y-auto animate-scale-in">
          {suggestions.map((place, idx) => (
            <li
              key={idx}
              onClick={() => handleSelect(place)}
              className="px-4 py-3 hover:bg-primary/15 hover:text-primary cursor-pointer text-sm text-textMain border-b border-white/[0.06] last:border-0 transition-colors flex items-start gap-2.5"
            >
              <MapPin className="h-4 w-4 text-primary/70 shrink-0 mt-0.5" />
              <span className="line-clamp-2">{place.display_name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LocationInput;
