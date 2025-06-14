"""
Create an interactive map of UK and Ireland battles from CSV data.

Libraries used:
- pandas: Data manipulation and CSV reading
- folium: Interactive map generation (uses Leaflet.js)
"""

import pandas as pd
import folium


def parse_coordinate(coord_str):
    """
    Parse coordinate string and convert to float.

    Args:
        coord_str: String like "50.9072°" or "-1.4340°"

    Returns:
        Float value of coordinate
    """
    return float(coord_str.replace('°', ''))



def create_battle_map(input_csv, output_file='battle_map.html'):
    """
    Create an interactive map with battle locations.

    Args:
        input_csv: Path to CSV file with battle data
        output_file: Output HTML file path (default: battle_map.html)

    Key functions:
    - folium.Map(): Initialize map centered on UK
    - folium.Marker(): Add location markers
    - folium.Popup(): Create popup with battle info
    - map.save(): Save map as HTML file
    """
    # Read CSV file (pandas function)
    df = pd.read_csv(input_csv)

    # Create base map centered on UK (folium function)
    # Coordinates: approximate center of UK
    battle_map = folium.Map(
        location=[54.5, -3.5],  # Center on UK
        zoom_start=6,
        tiles='OpenStreetMap'
    )

    # Add markers for each battle
    for _, row in df.iterrows():
        # Parse coordinates
        lat = parse_coordinate(row['Latitude (N)'])
        lon = parse_coordinate(row['Longitude (E/W)'])

        # Create popup HTML with battle information
        popup_html = f"""
        <div style="width: 300px;">
            <h4>{row['Battle']}</h4>
            <p><b>Location:</b> {row['Location']}</p>
            <p><b>Description:</b> {row['Brief Description']}</p>
        </div>
        """

        color = row.get('Color', 'red')

        # Add marker to map (folium.Marker)
        folium.Marker(
            location=[lat, lon],
            popup=folium.Popup(popup_html, max_width=300),
            tooltip=row['Battle'],  # Shows on hover
            icon=folium.Icon(color=color, icon='info-sign')
        ).add_to(battle_map)

    # Save map to HTML file (folium map.save())
    battle_map.save(output_file)
    print(f"[OK] Map created successfully: {output_file}")
    print(f"[OK] Total battles plotted: {len(df)}")


if __name__ == '__main__':
    # Run the script
    CSV_FILE = 'Battles_UK_Ireland_Formatted.csv'
    OUTPUT_FILE = 'battle_map.html'

    print(f"Creating battle map from {CSV_FILE}...")
    create_battle_map(CSV_FILE, OUTPUT_FILE)
    print(f"\nOpen {OUTPUT_FILE} in your browser to view the interactive map.")
