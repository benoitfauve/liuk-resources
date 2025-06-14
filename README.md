
# LIUK - Learning Resources

Resources and notes from preparing for the Life in the UK (LIUK) exam, using the [official learning materials](https://www.officiallifeintheuk.co.uk/) and some useful online tools.

## Free Quiz

- https://lifeintheuktestweb.co.uk/

Practicing the free online quizzes alone may be enough. The test is relatively straightforward, with only a handful of tricky questions. Make sure any information on recent events (population figures, post-Brexit implications) is current.

## Timeline Resource

British history covers a lot of ground. A useful way to get an overview is this timeline, built with Excalidraw, covering the key events from the official learning books:

- https://excalidraw.com/#json=LrZOFGmoO7pYRqocxdIzR,6ngyPkH8Us_otz73ZLSk0Q


### Visual Aid

To complement this excellent resource I geeked a bit and mapped key battles on an interactive map. This was also the occasion to try out **folium**, a Python library that wraps Leaflet.js to generate interactive HTML maps from data with minimal setup.

Steps:

1. Quick spreadsheet: `Battles_UK_Ireland.xlsx`
2. Used an LLM to generate coordinates and extra info: `Battles_UK_Ireland_Formatted.csv`
3. Python script to render the map: `create_battle_map.py`

```bash
pip install pandas folium
python create_battle_map.py
```

This generates `battle_map.html` - open it in a browser to view the interactive map with clickable markers grouped by era.

Folium generates an OpenStreetMap-based interactive map as a self-contained HTML file, with a minimal API (see [folium docs](https://python-visualization.github.io/folium/latest/getting_started.html)):
- `folium.Map()`: initialize map centered on a location
- `folium.Marker()`: add a pin at given coordinates
- `folium.Popup()`: attach a clickable HTML popup to a marker
- `map.save()`: export to a self-contained HTML file