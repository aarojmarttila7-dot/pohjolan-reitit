# Verkkopeli: siirretty tilanne

Koottu 25.12.2026 aiemman työistunnon yhteenvedosta ja lopusta. Koko historiaa ei luettu.

**Tila:** tauolla 24.12.2026 klo 00.19 alkaen. Pelattavana on versio `03d67f6`:
https://aarojmarttila7-dot.github.io/pohjolan-reitit/

## Viimeksi valmistui
- Puhelimen nykiminen: laskenta 17 -> 8 ms ruutua kohti, yli 50 ms:n nykäykset 48 -> 3. Mitattu testikoneella, ei oikealla puhelimella.
- Iso sähkömaasturi uusittu.
- Rekat, kuljetuskeikat Suomeen, Ruotsiin ja Norjaan sekä peruutus terminaalin laituriin.
- Kartan tiet, talot ja asemat korjattu, talvisää, lumisade, auraautot ja latauksen johto.
- Rovaniemi-Oulu ajettiin testissä autolla ja rekalla ilman kolareita.

## Jono, kun jatketaan
1. Muut autot hienommiksi.
2. Tiet aidommiksi.
3. Kesä ja syksy: ruoho, kukat, ruska, märät tiet, alueiden erot.
4. Oikeat rakennukset oikeille paikoille.
5. Yö: katuvalojen valokeilat, muiden autojen valot.
6. Google Play -valmius: keksityt ketjujen nimet, toiminta ilman nettiä, tietosuojasivu, kaupan kuvat ja tekstit. Julkaisun tekee omistaja.
7. Bussit ja junat.

## Tärkeä puute: lähdekoodi
Repossa on vain koottu peli. Muokattava lähdekoodi (`src/`, `p_g.py`, `all.sh`, testit) ja karttatyökalut olivat vanhan istunnon koneella kansioissa `/home/claude/lento` ja `/home/claude/kartta`. Niitä ei ole siirretty, eikä ole varmistettu, ovatko ne enää tallessa. Pelin isompi jatkaminen vaatii ne.

## Karttojen lisenssit
Open Charge Map / NOBIL, Maanmittauslaitos 2025 (CC BY 4.0), Digiroad 2025, GSHHG / WDBII (LGPL), Natural Earth. Maininnat pidetään pelin karttaruudussa.

## Haarassa odottaa, ei julkaistu (25.12.2026)
Tehty suoraan koottuihin tiedostoihin, joten muutokset pitää siirtää myös lähdekoodiin, jos se löytyy.
- Toiminta ilman nettiä (`sw.js`). Testattu: valikko ja matkan aloitus toimivat palvelin sammutettuna, ja uusi versio korvaa vanhan. Kartan tarkat palat tallentuvat vasta, kun ne on kerran ladattu.
- Fontti omana tiedostona (`fontit/`), ei hakuja Googlelta.
- Keksityt nimet huoltoasemille ja osalle latausasemista.
- Tietosuojasivu ja Androidin kuvake.
- Avoin: testikoneella taivas näkyi mustana päivällä. Ei selvitetty, onko vika myös julkaistussa versiossa tai oikeilla laitteilla. Tarkista ennen julkaisua.
