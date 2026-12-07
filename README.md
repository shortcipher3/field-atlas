# Field Atlas

A static atlas for geography practice and personal travel maps. Open `index.html` directly or serve this directory with `python -m http.server 8000` and visit http://localhost:8000/. No build, sign-in, analytics, API key, or runtime network dependencies.

## Publish on GitHub Pages

1. Extract this project into its own folder. Keep personal JSON backups and original maps outside it.
2. Create a new empty public repository named `field-atlas` at https://github.com/new. Choose **uploading an existing file**, then drag in the extracted files. Check that `index.html` is at the repository root and commit.
3. Under **Settings → Pages → Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save. Once the deployment finishes, use **Visit site**. The usual address is https://YOUR-USERNAME.github.io/field-atlas/.
4. Open **My data → Import JSON backup** on the published site to restore your own visits locally. Check the site in a fresh browser profile to see what new visitors see.

Alternatively, from the extracted directory with Git and GitHub CLI installed, run the following instead of step 2. Run `gh auth login` first if necessary. Then complete steps 3 and 4.

```sh
git init -b main
git add index.html atlas.css atlas.js places.js shapes.js flags.js collections.js heritage.js README.md .gitignore .nojekyll
git commit -m "Add Field Atlas"
gh repo create field-atlas --public --source=. --remote=origin --push
```

[GitHub Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Using the atlas

- The atlas opens in Travel log. Practice opens in Explore & reveal for studying World, United States, Utah or China. Choose Travel log and use the Map menu to choose a collection. Pick a region or layer above the map. Scroll over the map or use + and − to zoom. Drag to pan. Fit restores the whole map.
- Practice rounds sample up to ten distinct locations. Choose a capital, identify a world flag or highlighted shape, find a named place, or explore at your own pace. Explore also has a lookup menu. Small locations use enlarged dots. Name labels are selectively omitted where space is tight.
- Select places on the travel map or in its searchable list to toggle visits. Choose **Travel log → Map → U.S. national parks** or **U.S. state high points**. These are also available through the United States layer menu and legend. Dark teal marks visited areas. Red squares show visited national parks and purple triangles show completed state high points. State views also show visited parks and summits. State, park, summit and country selections are independent. Use the expanded U.S. list for D.C. and five territories. Use Territories & other areas for additional world outlines.
- Export SVG saves the full extent of the active map and projection, with current colors and visible labels. Keep personal exports private. SVGs are standalone vector images. JSON is the editable backup.
- My data manages your family profiles. Quiz progress is temporary.

## Profiles and backups

Rename the initial profile in **My data**, then use **Add a blank profile** and **Rename** for each additional traveler. Switch profiles in Travel log. Names below a place indicate who has marked it. Each click updates only the active profile. Clear visits and Delete profile apply to the selected profile. Profiles are local and have no passwords.

- **Back up active profile** exports just that profile. **Back up all profiles** includes everyone. Protect these files as personal data.
- Importing a version 2 backup adds its profiles, numbering duplicate names. It never deletes existing profiles. To restore onto a fresh device, remove the unused initial profile after checking the import.
- A version 1 backup merges into the active profile. Create a blank profile before importing a different person's history. Original SVG files are not JSON backups. Existing version 1 local data loads automatically when the URL is unchanged.
- The family shares one browser storage entry. Avoid editing in multiple tabs simultaneously. SVG exports omit profile names but show the active traveler’s selections.

## New collections

Use the crosshair beside a list item to center a marker without changing its status. Zoom or use the checklist for closely spaced sites. Auto labels reduce overlap, especially in dense areas. The full-map SVG is a visual snapshot. A JSON backup preserves every selection.

| Collection | Scope and sources |
|---|---|
| China | English, simplified Chinese or both. 22 mainland-administered provinces, 5 autonomous regions, 4 municipalities and 2 special administrative regions. Municipalities and special regions use their own city names. Taiwan is separately available in the world travel map. Adapted paths and renamed labels from [MapSVG](https://mapsvg.com/maps/china) via [@svg-maps/china](https://www.npmjs.com/package/@svg-maps/china), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). |
| World flags | Locally bundled [flag-icons](https://github.com/lipis/flag-icons) SVGs in 4:3 format, MIT notice in index.html. The flag quiz uses the 195-country study set. |
| Utah state parks | 46 park and recreation destinations plus a separate filter for four other state sites. [Utah State Parks directory](https://stateparks.utah.gov/parks/) and [location data](https://www.arcgis.com/home/item.html?id=45847ee7b6a04361b9dae4ee5340a4f1). Golf course duplicates excluded. |
| Utah county high points | 26 marker locations across 29 counties. Eccentric Benchmark, Delano Peak and Thurston Peak each count for two counties. Based on the [Rich County list](https://www.richcounty.gov/wp-content/uploads/Peaks-in-All-Utah-Counties.pdf) and [Peakbagger](https://www.peakbagger.com/list.aspx?lid=13209). Names, boundary and summit interpretations can vary. Some points are approximate and may fall across a simplified boundary. |
| Colorado 14ers | 53 ranked and 5 additional named summits per the [14ers.com convention](https://www.14ers.com/info_peak.php). Six broad range filters. Elevations are rounded reference values and can differ between surveys. [Wikipedia contributors, List of Colorado fourteeners](https://en.wikipedia.org/wiki/List_of_Colorado_fourteeners), adapted with additional peaks and range groupings under CC BY-SA 4.0. |
| U.S. national monuments | 138 federal designations across agencies. Offshore markers that fall outside the projection are in a separate key. Some properties have multiple units. [Wikipedia contributors, List of national monuments of the United States](https://en.wikipedia.org/wiki/List_of_national_monuments_of_the_United_States), adapted names and locations under CC BY-SA 4.0. |
| UNESCO World Heritage | 1,273 properties from the [UNESCO World Heritage Centre, WHC001](https://data.unesco.org/explore/dataset/whc001/), December 2026. Adapted names, states, year, category and projected coordinates under CC BY-SA 4.0. Each property gets one marker, using the first available component for serial properties. IDs 868 and 1567 use approximate reference locations because their coordinates were missing. Search country names or site names. |

[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) applies to the credited adapted datasets. Retain credits and share adaptations of those data on the same terms. County and state reference outlines use Census Bureau data via us-atlas. Markers do not indicate public access, trail routes, opening status or precise summit coordinates.

## Privacy

New browser profiles start empty. Travel selections stay in localStorage under a path-specific key. The app sends no travel data to the host. The hosting service still receives page requests. Anyone using the same browser profile can see the selections. Other scripts on the same origin can access localStorage, including other project sites under the same github.io hostname. Use a dedicated origin for stronger separation. No cross-device sync. Private browsing, clearing data, moving the site, or opening a local file can affect persistence. Back up regularly. The ignore file helps prevent accidental Git commits of backups and SVGs, but does not protect web uploads.

## Utah counties

Choose Utah and Explore & reveal, then Reveal all to see each county seat marked by a numbered dot and paired with its county in the side key. Export SVG makes a printable reference. Hide all for a blank worksheet. Regional practice groups use approximate latitude bands based on the county seat. The Utah travel log is independent of the U.S. state selection.

Utah county outlines are projected from the [Census Bureau](https://www.census.gov/geographies/mapping-files/time-series/geo/carto-boundary-file.html) 2017 cartographic boundaries via [us-atlas](https://github.com/topojson/us-atlas) 3.0.1. Seat dots approximate city centers. See the [state directory](https://www.utah.gov/government/cityCounty.html). The us-atlas license notice is included in index.html.

## Sources and conventions

World geometry comes from the supplied Natural Earth 1:50m Admin 0 SVG, with Natural Earth, Equal Earth and equirectangular projections. [Natural Earth](https://www.naturalearthdata.com/) data is public domain. Antarctica is omitted. Some overseas areas share geometry and IDs. Boundaries reflect the source, not a recognition policy. The practice set has 193 UN members plus Palestine and Vatican City. Other areas are available in travel mode. Each country belongs to one study region. Capital answers use common educational conventions. Some countries have multiple seats, disputed claims or ongoing transitions. Review [capital references](https://worldcapitals.com/capitals/) when updating.

U.S. outlines adapted from the supplied map based on [Heitordp's blank map with territories](https://commons.wikimedia.org/wiki/File:Blank_map_of_the_U.S._with_territories.svg) (CC0). Alaska, Hawaii and territory insets have different scales. The supplied markers cover 64 national parks and 50 state high points. Locations are approximate. Use the list for overlapping markers. These maps are for learning and recording visits, not navigation.

## Maintenance

Additional point collections and China paths are in `collections.js`, flag assets in `flags.js`, and the UNESCO snapshot in `heritage.js`. Edit names, capitals, study regions and marker coordinates in `places.js`. Keep IDs stable for backup compatibility. Path data lives in `shapes.js`, interaction and storage in `atlas.js`, and layout in `index.html` and `atlas.css`. Test edits in a fresh browser profile. Check a quiz, a map toggle, refresh, JSON round trip, canceled import and an SVG export before publishing.
