# UE5-peli: siirretty tilanne

Koottu 25.12.2026 aiemman työistunnon yhteenvedosta ja lopusta sekä tilannesivulta (24.12. klo 22.06). Pelin tiedostoja ei ole nähty tästä istunnosta, koska ne ovat vain omistajan Macilla. Ajantasainen totuus on siellä: `JATKO.md`, `PROJECT_NOTES.md`, `TEHTAVAT.md`.

## Tila 30.12. klo 11.50 (uusin, ohittaa alla olevat vanhemmat kohdat)

- Pelissä klo 11.43 alkaen: ralliauton ensimmäinen versio vanhan auton tilalla. Mitattu Macilla: 60 kuvaa sekunnissa, 0–100 km/h 4,7 s, huippu 214 km/h. Pakki, käsijarru, valot, peilit, tallennus ja autonvaihto on kokeiltu.
- Ralliautosta puuttuu: viimeistelty malli (tulee samoilla osien ja pintojen nimillä), oma moottoriääni sekä kulumisen ja korjaamisen kokeilu.
- Omistaja hylkäsi moottoriäänen ensimmäisen version ("liikaa koneelta kuulostaa"). Uudesta tehdään kolme näytettä, ja omistaja valitsee.
- Valmiina työkansiossa, ei vielä pelissä: 95 tietokoneella tehtyä sijaisääntä (ovet, pussi, työkalut ja muut puuttuvat).
- Macilla kesken testiversiossa: risteysten kummut, vanhan ajan kyläkauppa, 80 ääntä, puusauna ja ostospussi.
- Pilvessä kesken: ralliauton viimeistely ja äänet, puusaunan sisus, vanhan ajan tienvarsi, metsän puut ja aluskasvit.

### Lisäys 1.1.2027 klo 11.42: linja-auto pelissä, omistajan ajelutauko
- Linja-auto on pelissä: seisoo huoltoasemalla, ja sillä voi ajaa (vaiheet A ja B). Matkustajat ja työt (vaihe C) puuttuvat. Macin raskaat työt ovat seis, kunnes omistaja on lopettanut ajelun.
- Mitattu (Viileä): ohjaamosta 60,0 kuvaa/s sillalla, rantatiellä ja kylässä, ulkoa 59,8-60,0. 0-60 km/h 9,4 s, jarrutus 60:stä 33 m, peruutus 8 km/h. Rekka 59,3, ralliauto 59,9.
- Macin korjaukset pakettiin: valon yksikkö asetetaan kutsulla set_intensity_units, neljän peililasin kuvakohdat ja asento laskettu uudelleen, peilikuva joka 4. ruutu, bussin ajo ei enää kuluta moottorikelkkaa.
- Puutteet: ei huoltoa eikä vikoja, sade kuuluu sisällä kuin ulkona, avoimella ovella ei ole törmäystä, mittaritaulu on päivällä tumma ilman valoja, mökkitien jyrkin mutka on ahdas. Äänten voimakkuutta ei ole kuunneltu. Huoltoaseman lähellä leijuu kaksi valkoista pylvästä (oli jo ennen bussia).

### Lisäys 1.1.2027 klo 10.52: linja-auto jonon kärkeen
- Omistaja pyysi linja-auton peliin mahdollisimman pian ja sen jälkeen tauon, jotta pääsee ajamaan sillä. Mac kokeilee vaiheet A (seisoo) ja B (ajo) nykyisestä pelistä tehdyssä testiversiossa ja vie ne peliin. Matkustajat ja työt (vaihe C) tulevat vasta pelihetken jälkeen.
- Kun bussi on pelissä, Macin raskaat työt ovat seis, kunnes omistaja on lopettanut.
- Odottavat: maan pinta (KG_1, lähes valmis testiversiossa), Niemen rantapala, heinät, kaukometsä, nurmikkotyö, uudet työt ja pihat, asemat, pinnat, pilvet, yötaivas, tien reuna.
- Ralliauto 10 minuuttia kylän kautta: nykyinen peli 59,5 ja KG_1:n kanssa 59,9 kuvaa/s.

### Lisäys 1.1.2027 klo 7.50: kaukometsä valmis
- KG_2 kaukometsä on valmis ja viety Macille (työkansio 4). Se täyttää paljaat rinteet: kevyessä vaihtoehdossa arviolta 23 300 metsikköä, 1 materiaali, ei varjoja eikä läpinäkyvyyttä. Pelin omat puut eivät muutu.
- Asennus vasta KG_1:n, Niemen rantapalan ja KG_3:n jälkeen, ensin testiversioon. Raja 0,25 ms sillalla rekan ohjaamosta.
- Ajettu vain Unrealin jäljitelmällä. Katsottava pelissä: hinta, välkkyminen ajossa, tarkkuuden vaihto 90 ja 250 metrissä, sävy yöllä ja latausaika.
- Niemen rantapala (mökkitien vieressä oleva reuna) on myös Macilla odottamassa.

### Lisäys 1.1.2027 klo 7.22: aamun versio pelattavissa
- Pelissä aamulla: valo 5.11, asfaltti ja sora 5.25, järvivesi 6.18, aloitussivu 6.46 ja rantahiekan korjaus 6.55.
- Pitkä ajo (Viileä, 1920x1200, rekalla rengastietä 12,4 min levänneellä koneella): 59,9-60,0 kuvaa/s koko ajan, p99 16,8-16,9 ms, ei lämpörajoitusta. Lyhyt koe: ralliauton kiihdytys, kauppa ja uinti 60,0. Tallennus ennallaan.
- Alun pysähdykset: levänneellä koneella vain ensimmäisen 0,5 sekunnin aikana (29, 20 ja 64 ms). Ne liittyvät luultavasti koneen muuhun kuormaan. Ei tutkita enempää, ellei omistaja huomaa nykimistä.
- Kokeilematta: pitkä ajo ralliautolla, oikea koko ruudun tila. Lämpimällä koneella ralliauto kävi kylällä 55:ssä.
- Pelihetken jälkeen testiversioon: maan pinta (KG_1) ja Niemen rantapala, sitten heinät (KG_3) ja kaukometsä (KG_2).

### Lisäys 1.1.2027 klo 6.46: uusi aloitussivu pelissä
- Pelissä klo 6.46: uusi aloitussivu. Valikko 60 kuvaa/s ensimmäisestä sekunnista, Jatka-painalluksesta peliin 1,6-2,1 s (ennen noin 5 s). Koko kulku kokeiltu pelin omista tiedostoista. `UUSI_PELI` on yhä False.
- Korjattu samalla: veneeseen lopetettu peli jatkuu veneestä, turvakopioista viimeinen ehjä säilyy, Asetuksissa on Takaisin-rivi.
- Latauskuva peittää pysähdykset osittain: ensimmäisessä peruutuksessa pisin kuva on yhä 46 ms ja ajossa 36 ms. Seuraavaksi tutkitaan muistin käyttö.
- Tekeillä Macilla: märän hiekan pinta, Niemi-mallin reunan mittaus, maan pinta (KG_1) testiversioon.

### Lisäys 1.1.2027 klo 6.22: uusi järvivesi pelissä
- Pelissä klo 6.18: uusi järvivesi ja rantakasvit (pinnat M_GrVesi2 ja M_GrVesi2K). Lämpimällä koneella kylä 57,4-60,0, rantatie 59,9-60,0 ja vene 60,0 kuvaa/s. Hinta +0,07-0,19 ms, suurimman ruovikon kohdalla kasvien kanssa +0,49 ms.
- Puutteet: sadepisaran renkaat vain Kauniissa, märkä hiekka hehkuu klo 21 liian keltaisena, Niemi-mallissa on avoin pystyreuna mökkitien vieressä (tehdään oma rantapala).
- Aloitussivu viimeisissä korjauksissa, maan pinta (KG_1) asennuksessa testiversioon. Uuden soran nimi on M_GrMokkiMaa33.
- Latauksen jälkeen tulee noin 30 ms:n pysähdyksiä noin 2,2, 4,8, 7,6 ja joskus 10,4 sekunnin kohdalla. Syy ei ole peileissä eikä Pythonin muistin siivouksessa. Noin 10 sekunnin jälkeen peli on tasan 60,0.

### Lisäys 1.1.2027 klo 5.36: uusi valo ja asfaltti pelissä
- Pelissä klo 5.11: uusi päivänvalo ja sininen taivas. Kylä lämpimällä koneella 56,0-60,0 kuvaa/s, vanhalla valolla 54,5-60,0. Hinta enintään +0,1 ms.
- Pelissä klo 5.25: uusi asfaltti ja sora (pinnat Tie4). Hinta +0,04 ms (Viileä) ja -0,18 ms (Sujuva). Pito ennallaan. Lammikon karheus pidetään vähintään 0,30:ssä, koska sitä sileämpään pintaan tulee mustia pisteitä.
- Vesi ja aloitussivu ovat korjausvaiheessa.
- Auki: ensimmäisessä peruutuksessa 7-15 kuvaa yli 20 ms (oli jo ennen näitä), illan pilvet hieman liloja, asfaltti auton varjossa liian tumma. Levänneen ja pitkän ajon luvut mitataan, kun vesi ja aloitussivu ovat pelissä.

### Lisäys 1.1.2027 klo 3.49: linja-auto ja uusi maan pinta odottavat Macilla
- Työkansio 4:ssä uutta: maan pinta (KG_1), yötaivas ja pilvien toinen versio sekä koko linja-auto (mallit, kuvat, äänet, ajo, työt ja kytkentä). Bussin osat kootaan komennolla `bash Bussi/kokoa.sh`.
- Bussi on jonon viimeinen. Se kokeillaan kolmessa vaiheessa: seisoo huoltoasemalla, ajo, matkustajat ja työt. Testit menevät läpi jäljitelmässä, mutta Unrealissa bussia ei ole kokeiltu.
- Maan pinta otetaan valon jälkeen ja mitataan ennen asennusta. `rengas.py` ja `keskusta.py` lukevat vanhoja maan pintojen nimiä, joten uudet nimet lisätään myös niihin.
- Macin testiversioissa klo 3.25: vesi, päivänvalo, asfaltti ja aloitussivu.
- Mitattu Macilla: kylä levänneellä koneella tasan 60,0 kuvaa/s, lämpimänä 55-60. Jokainen vienti mitataan levänneenä ja pitkän ajon jälkeen.
- Tienvarren heinät (KG_3) valmistuivat klo 4.00 ja odottavat Macilla. Ne asennetaan maan pinnan ja aloitussivun jälkeen, oletuksena kevyt tiheys.
- Kaukana näkyvä metsä aloitetaan pilvessä vasta viikkorajan nollauduttua 1.1. klo 7.

### Lisäys 1.1.2027 klo 2.52: aloitussivu ja työt koko kartalle Macilla
- Työkansio 2 on täynnä. Uudet paketit ovat yksityisessä artifactissa "Pohjolan reitit: työkansio 4".
- Siellä odottavat: uusi aloitussivu (muuttaa vain `valikko.py`:tä), rekan työt koko kartalle ja uusi `paikat.json` (rakentamattomia paikkoja ei tarjota) sekä tien reunan koepätkä.
- Työkansio 2:ssa odottavat myös asemat, kymmenen pihaa ja bussin matkustajat.
- Järjestys Macille: valo ja kuivat soratiet, vesi, aloitussivu, asfaltti, nurmikkotyö A, työt ja pihat P1 ja P9, asemat, pinnat, pilvet, tien reuna, bussi.
- Bussin sisätila on valmis pilvessä. Ulkokuori, ajokytkentä, yötaivas ja uusi maan pinta ovat tekeillä.
- Mitään näistä ei ole kokeiltu Unrealissa ennen Macin koetta.

### Lisäys 1.1.2027 klo 2.06: nykäys poistettu, uusia paketteja Macilla
- Pelissä 1.1. klo 2.04: puulista luetaan osissa latausruudun aikana, pisin kuva 130 ms -> 17 ms. Sääntö: puiden muutosten jälkeen kutsutaan `puut.uusi(s)`, ei `s.puut=None`.
- Mitattu: kylä 58–60 kuvaa/s, rengastie ja soratie rekalla 60,0, Kaunis uudella metsällä tasan 30.
- Kulutuksen tallennuskoe meni läpi klo 1.50.
- Työkansio 2:ssa odottavat: valon arvot ja pilvet, tiepinta (nykyisille tiemalleille), pinnat (ikkunat, varjot, lika), nurmikkotyö. Vesi, valo ja tiepinta ovat Macin testiversioissa. Uudet tiemallit (ojat, liittymät) kokeillaan myöhemmin yhdellä pätkällä.
- UCX-törmäyslaatikot eivät tule Macin glTF-tuonnissa: paketteihin laatikot numeroina.
- Bussityöt valmiit laskennallisesti. Ulkokuori, sisätila ja matkustajat kesken, sitten kokoaminen.

### Lisäys 1.1.2027 klo 1.50: rekan kulutus ja hinnat pelissä
- Pelissä 1.1. klo 1.46 (Macin tieto): aito kulutus, polttoaine 1 €/l, uudet palkat. Kylällä mitattu 59,9–60 kuvaa/s. Tallennuskoe oli vielä ajossa.
- Mac korjasi palkkojen aukon: kaivon maksettu osuus muistetaan (`d['talous']['kaivot']`), joten kaivosta maksetaan enintään tarjouksen verran. Uudet työt tehdään pelin nykyisen `rekkatyot.py`:n päälle.
- Tiedossa: kaivon imu toimii moottori sammuksissa, ja kelkan ja veneen tankkaus voi mennä velaksi.
- Pilvestä työkansio 2:ssa: järvivesi (asennus testiversioon käynnissä), leikkurin malli ja äänet (odottaa nurmikkotyötä). Bussin äänet valmiit, odottavat bussia.
- Kylän nykäykset: kaksi pitkää kuvaa 13 mittauksessa, toinen muistin siivouksesta, toinen ensimmäisestä peruutuksesta. Mac selvittää.

### Lisäys 1.1.2027 klo 1.37: työ jatkuu
- Omistaja kirjoitti pilveen ja Maciin klo 1.32: "Tee peli valamiiksi". Tauko on ohi. Yön 30.12. lupa asennuksiin ja linja-auton lupa ovat voimassa, varmuuskopio ennen jokaista.
- Mac korjaa kaivopalkan aukon, vie kulutuksen ja hinnat peliin ja selvittää kylän nykäykset. Pilven keskeytyneet tekijät jatkavat siitä, mihin jäivät.
- Asennusjärjestys: valon arvot, vesi, tiepinta ja reuna, pihat ja asemat uusien töiden kanssa, leikkuri ja nurmikkotyö, aloitussivu, linja-auto.
- Aloitussivuksi valittiin ehdotus A (mökkiranta, auto ja valikko). Karttakirja (C) on varalla.

### Lisäys 31.12. klo 0.32: TAUOLLA omistajan pyynnöstä
- Omistaja: "Laita nyt pauselle. Sanon ku jatkat". Mitään ei aloiteta eikä viedä peliin ennen kuin omistaja sanoo. Myös Mac sai taukopyynnön.
- Pelissä klo 0.19 alkaen: uusi kevyt metsä. Rekan ajossa 60,0 kuvaa Sujuva-tilassa, Kaunis mittaamatta. Avoinna: kylässä satunnaisia nykäyksiä (52–60 kuvaa) sekä vanhalla että uudella metsällä.
- Mac pysähtyi klo 0.32, peli on ehjä ja kiinni. Kulutus ja hinnat ovat vain testiversiossa: 24,2 l/100 km tyhjänä ja 27,9 täytenä tasaisella 80 km/h. Korjattava ennen vientiä: samasta kaivosta saa liikaa rahaa, jos työn siirtää tai peruu kesken imun. Ajon tarkistus jäi kesken.
- Pilven työt pysäytettiin kesken. Tehty mutta ei vielä tarkistettu loppuun: pihat ja talot, asemat, nurmikkotyö, tien pinta, järvivesi, valo, kasvit ja bussin ajo. Kesken: leikkurin malli, tien reuna, uusien työpaikkojen kytkentä, autojen ja talojen pinnat, aloitussivun kolme ehdotusta sekä bussin ulkokuori, sisätila, matkustajat, tehtävät ja äänet.
- Keskeneräisten töiden koodit, mallit, äänet ja tekijöiden tulokset ovat yksityisessä artifactissa "Pohjolan reitit: työkansio 3".

### Lisäys 30.12. klo 23.43
- Pelissä klo 23.35 alkaen: vuorokausi (omistajan toive klo 23.02). Päivä klo 6–22 kestää 30 oikeaa minuuttia ja yö kymmenen. Aurinko laskee 21.30 ja nousee 4.30, yöllä valaisee kuu. Uuden valopaketin pitää lukea auringon korkeus pelin kellosta, eikä se saa toimia alle -3 asteessa.
- Pelissä klo 23.47 alkaen: rekan avautuvat ovet, takaluukku, työkalu- ja letkukaappi (E). Kytkin rekka_auki.PAALLA.
- Omistaja vahvisti linja-auton Macin keskustelussa klo 22.56: sen saa viedä peliin, kun se on kokeiltu.
- Rekan kulutus, litran hinta 1 € ja palkat on lähetetty Macille (työkansio 2). Peliin vasta kokeen jälkeen. Kulutus noin 32 l/100 km tyhjänä ja 46 täytenä, palkat noin kolmasosaan tai puoleen. Avoin kysymys omistajalle: riittääkö aito kulutus vai pitääkö tankkaamisen tuntua enemmän (talous.json, kerroin).

### Lisäys 30.12. klo 22.55
- Pelissä klo 22.50 alkaen: vedessä ei voi enää ajaa. Moottori sammuu (ralliauto noin 0,5 m, rekka noin 1 m), T hinaa tielle 60 eurolla, ja koko järvessä voi uida.
- Omistaja antoi Macille klo 22.45 luvan hakea ja viedä yöllä kokeen jälkeen: tiet, vesi, pihat ja talot, tankkaus ja tyhjennyspaikat, leikkuri, uudet työt, kulutus ja hinnat, grafiikka ja uusi aloitussivu. Varmuuskopio ennen jokaista.
- Uusi toive klo 22.51: linja-auto (valkoinen Volvo 9700), viimeistelty sisältä ja ulkoa, ja tehtävä, jossa haetaan ihmisiä eri paikoista ja viedään kotiin. Tekeillä pilvessä. Viedään peliin vasta, kun omistaja vahvistaa sen Macin keskustelussa.
- 12 vertailukuvaa nykyisestä pelistä ja mittaukset ovat artifactissa "Pohjolan reitit: pelin tiedot". Suurimmat puutteet: tumma ja violetti päivätaivas, tyhjä kaukomaisema ja puiden mallit. Varaa on soratiellä ja ohjaamossa noin 1 ms, muualla 2–5 ms.

### Lisäys 30.12. klo 22.45
- Pelissä klo 22.40 alkaen: peilit ruudulle peruuttaessa, näkökulman säätö (+, –, rulla ja Esc-valikko), moottorin kuumeneminen ja hajoaminen, nurmella sama kiihtyvyys kuin tiellä, siistimpi ruutu ja kulutus rekan kojelaudassa. Mitattu 60 kuvaa sekunnissa, ralliautolla kyläkaupan pihalla 58.
- Avoinna: rekan kulutus on liian suuri (80 km/h tyhjänä noin 48 l/100 km). Uusi laskenta on tekeillä pilvessä.
- Macilla kokeissa: vedessä ajon esto (vesi jarruttaa, moottori sammuu, T hinaa tielle).
- Omistajan uudet toiveet: grafiikka kohti GTA V:n tasoa niin, että peliä voi pelata koko ajan (kevyempi versio vain, jos taso ei onnistu), ja kunnollinen uusi aloitussivu vanhan tilalle.
- Yötyö Macilla on sallittu. Uutta ei viedä klo 7.15 jälkeen, ja aamulla kokeillaan koko peli läpi. Pilvessä tehtyjen uusien pakettien hakuun Mac pyytää omistajan luvan omassa keskustelussaan.
- Omistajan tallennettu kuvanlaatu on Viileä, joka on tiloista kevyin.

### Lisäys 30.12. klo 22.25
- Omistajan toiveet klo 21.51–22.22: peilit ruudulle peruuttaessa, näkökulman säätö (napit + ja – sekä valikko), moottori hajoaa ilman jäähdytysnestettä, nurmella sama kiihtyvyys kuin tiellä, rekan kulutus aidoksi ja kojelautaan, ruudun tekstit pienemmiksi ja turhat pois, tehtäviä, taloja, tankkaus ja lietteen tyhjennys koko kartalle, naapurin nurmikko päältäajettavalla, vedessä ei saa voida ajaa, aidompi vesi, tie vuoden 2026 rallipelien tasolle, polttoaine 1 €/l ja palkat sen mukaan.
- Macilla pelikokeissa klo 22.19 alkaen: peilit, näkökulma, kuumeneminen, nurmi. Koodin vastatarkastus on valmis (työkansio 2, tarkistus/). Vedessä ajon esto samaan vientiin, jos ehtii.
- Pilvessä tekeillä: pihat ja talot, kylmäasema ja lietteen vastaanotto, leikkuri ja nurmityö, tien pinnat ja reunat, järven vesi, töiden paikat koko kartalle, kulutus ja talous. Kartan tiedot ovat yksityisessä artifactissa "Pohjolan reitit: pelin tiedot".

### Lisäys 30.12. klo 21.50
- Omistajan palaute rekasta klo 21.35: ratti väärässä kohdassa, ratin pitää kääntyä 900 astetta, ja manuaalin pitää olla päällä. Kaikki kolme ovat pelissä klo 21.47 alkaen.
- Ratti 285,3 -62 209,2 (Pitch -50), silmä 243 -62 262, katse -17. Ratti ±450 astetta. Manuaali on oletus rekassa ja ralliautossa, 7 vaihtaa automaatin, ja valinta tallentuu. Rekassa nuoli alas laittaa ykköseltä pakin.
- Rekka seisoo kyläkaupan takana keräyspaikalla. Isossa kartassa (M) sitä ei näy, ja merkintä odottaa omistajan vastausta.
- Seuraavaksi rekan avautuvat osat. Kokeet vasta, kun omistaja ei pelaa.

### Lisäys 30.12. klo 19.10
- Pelissä tänään klo 17.09 alkaen: uusi puusauna, johon kävellään sisään. 17.36 rekan töiden esineet, 18.25 rekan V8-ääni (omistaja hyväksyi), 18.43 uusi rekka, 18.55 askelten äänet, 19.06 jääkaappi, ruokahylly ja autossa näkyvät ostoskassit.
- Jonossa Macilla: rekan avautuvat ovet ja luukut (työkansio 2), kevyt metsä (viedään vain, jos 60 kuvaa sekunnissa pysyy), rekan loput 12 työtä, risteysten kummut.
- Avoinna: kyläkaupan luona noin 50 kuvaa sekunnissa, sekä uudella että vanhalla rekalla. Kukaan ei ole vielä kuunnellut ääniä pelissä.

### Lisäys 30.12. klo 17.10
- Pelissä klo 15.19 alkaen: tienvarren esineet. Klo 15.59 alkaen: rekan tehtävät, joista 5 on tarjolla (puhelin X, Rekan työt). Klo 16.51 alkaen: rekan työäänet (noin 43). Kukaan ei ole vielä kuunnellut ääniä pelissä.
- Macilla kokeissa järjestyksessä: puusaunan uusi malli, rekan töiden esineet, uusi rekka. Loput 12 työtä tulevat peliin kokeiden jälkeen.
- V8:n moottoriääni on testiversiossa. Avoinna: omistajan mielipide ja yksittäiset hitaat kuvat (vuorottelukokeessa 59,0 ja vanhalla 58,8 kuvaa sekunnissa).
- Valmiina ja tarkistettuna Macille, Unrealissa kokeilematta: askeleet ja kehon äänet (130), kevyt metsä, mökin jääkaappi ja autossa näkyvät ostoskassit. Mac pyytää omistajan luvan askelille, jääkaapille ja kasseille.
- Ensimmäinen työkansio on täynnä (256 Mt). Uudet paketit ovat kansiossa "Pohjolan reitit: työkansio 2".
- Pilvessä kesken: rekan avautuvat ovet ja luukut.

### Lisäys 30.12. klo 15.15
- Pelissä klo 13.17–13.32 alkaen: Audin moottoriääni 2, vaihteet nuolinäppäimillä (7 = automaatti, ajo W:llä ja S:llä) ja lyhyen nykäyksen korjaus.
- Pelissä klo 13.45 alkaen: puulla lämpenevä sauna, klapit ja ostoskassi. Saunan sisätila puuttuu vielä.
- Pelissä klo 14.09 alkaen: viimeistelty Audi, pyyhkijät ja sadepisarat. Klo 15.04 alkaen: vanha kyläkauppa.
- Macilla kokeissa: tienvarren esineet ja rekan 17 työtä (16 tarjolla heti, kentän kastelu odottaa kenttää). Rekan äänet (55 + 43) kytketään testiversioon. V8:n moottoriääni viedään peliin vasta, kun omistaja on kuunnellut sen.
- Pilvessä kesken: kootun rekan tarkistus, rekan töiden esineiden tarkistus ja metsästä kevyempi versio.
- Uusi metsä ei mennyt peliin: metsäpolku 18,9 ms, vanhalla metsällä 17,3 ms (raja 16,7 ms).
- Opittua: Nanite maksaa Macilla aina noin 2–3 ms, joten pienet rakennukset tehdään ilman sitä.

### Lisäys 30.12. klo 13.05
- Pelissä klo 12.33 alkaen: rallituntuma (0–100 noin 3 s, perä lähtee kaasulla, paremmin kääntyvä kovassa vauhdissa).
- Pelissä sen jälkeen: oikeista äänitteistä tehdyt äänet ja siistimpi maisema, sekä klo 13.02 renkaiden savu, sorapöly ja pieniä korjauksia (uinti ja kauppa jatkuvat samasta paikasta).
- Valmiina työkansiossa, ei vielä pelissä: viimeistelty Audi varaosineen, konetila osina korjaamista varten, moottoriääni 2, puusaunan sisus ja ulkokuori, 58 tienvarren esinettä, uusi metsä. Mitään näistä ei ole avattu Unrealissa.
- Metsä viedään peliin vain, jos 60 kuvaa sekunnissa pysyy.
- Pilvessä kesken: uusi rekka (osat viimeistelyssä, kokoaminen seuraavaksi) ja rekan tehtävät (logiikka tehty, tarkistus kesken).

### Lisäys 30.12. klo 12.20
- Audin moottoriääni: omistaja valitsi version 2 (tehty oikeista äänitteistä). Paketti on työkansiossa, Macin istunto vie sen peliin. Muut versiot ovat tallessa.
- Uusi rekka on nokaton V8 vuosimallia 2010, loka-autona. Malli on teossa. Macin antamat mitat ja vaatimukset ovat tekijöillä.
- Vaihteet nuolinäppäimillä (ylös = isompi, alas = pienempi) Audiin ja rekkaan: pelissä on jo käsivaihteet, joten Macin istunto lisää näppäimet.
- Rekan tehtävät: vähintään 12 erilaista, logiikka ja testit teossa.
- Tavoite: testattu versio pelissä tänään klo 21.

## Tila 30.12. klo 10.50

- Pelissä klo 10.20 alkaen: rengastie järven ympäri, silta, kolme metsäpolkua ja uusi kartta. Rovaniemi on piilossa mutta tallessa. Koko kierrosta ei ole ajettu yhteen menoon.
- Pelissä klo 10.42 alkaen: toimiva pakki, peli jatkuu siitä mihin jäi, ja reitti näkyy vain pikkukartassa. Klo 9.57:n peruutuskorjaus ei toiminut omistajalla.
- Macilla kesken testiversiossa: kahdeksan risteyksen kummut, vanhan ajan kyläkauppa ja 80 ääntä.
- Pilvessä kesken: ralliauton kokoaminen sekä sen moottorin, turbon ja paukkeen äänet, jotka tehdään tietokoneella.
- Valmiina omistajan yksityisessä työkansiossa, ei vielä pelissä: puusaunan, ostospussin ja ralliauton kulumisen toiminnot (85 testiä läpi, ei kokeiltu Unrealissa).
- Omistaja vaihtoi isompaan Claude-pakettiin 30.12. Viikkorajan 85 %:n sääntö on yhä voimassa.

## Tila 30.12. klo 10.05

- Pelissä klo 9.57 alkaen: uusi ulkoasu, ajo kodista mökille samalla kartalla, peruutuksen ensimmäinen korjaus (ei riittänyt) ja vain kesä. Talvi on tallessa mutta piilotettu valikosta (omistajan toive), joten kelkka on pihassa.
- Macilla kesken: rengastie järven ympäri, 300 metrin silta ja metsäpolut omana karttana.
- Pilvessä valmiina, ei vielä pelissä: vanhan ajan kyläkauppa (ulkokuori, sisus, tuotteet, klapit ja paperikassit) ja 80 ääntä. Ne ovat omistajan yksityisessä työkansiossa.
- Pilvessä kesken: yksi ajettava ralliauto (Audi quattro A2, kuluu ja pitää korjata) sekä puusaunan, ostospussin ja auton korjauksen toiminnot.
- Auton käynnistyksen, ovien, pussin ja työkalujen äänet lataa omistaja itse, koska äänisivusto kieltää tekoälyn haut.
- Omistajan uudet toiveet 30.12.: vanha kyläkauppa, yksi ralliauto, oikeat äänet, puilla lämmitettävä sauna (4–5 klapia syliin), ostokset pussiin.

## Tila 30.12. klo 9.10

- Omistaja avasi pelin teon uudelleen 30.12. klo 8.48. Mac tekee, pilvi auttaa. Grafiikka on tärkein: omistaja haluaa pelin ilmeen lähettämänsä kaivospelivideon tyyliin. 60 kuvaa sekunnissa pitää säilyä.
- Pelissä 28.–29.12. alkaen: kesämökki, polttomoottorit ja korjaus, rekka, puhelin, kyläkaupan kassa, uinti ja vene. Keikat, sakot ja sähköautot on poistettu.
- Macilla kesken testiversiossa: uusi ulkoasu (maa, puut, vuoret, talot, valo, ruudut), mökki samalle kartalle kodin kanssa ja kyläkaupan oikeat ikkunat.
- Pilven osa: kyläkaupan tuotteet (1 367 kpl, omat etiketit) ovat valmiina omistajan yksityisessä työkansiossa. Niitä ei ole vielä tuotu peliin eikä nopeutta mitattu.
- Uusi keskusta samalle kartalle on suunniteltu, ei aloitettu. Omistaja haluaa yhden kartan.
- Ei tehdä: Revontulikettu, MetaHuman, Rovaniemen laajennus.

## Tila 28.12. klo 19.20
- Pelissä: aloitusruutu ja Esc-valikko, kesä ja talvi, uusi koti, kelkka, uusi auto sisustoineen, driftaus ja aito ajotuntuma, latausruutu.
- Uusi keskusta oikean kartan mukaan (Esc, Uusi keskusta): navi, keikat, liikenne, valot, latausasemat, uudet tiet ja lumi. Vanha kaupunki on tallessa. Omistaja päättää, korvaako uusi sen.
- Grafiikkapäivitys 1.0, noin 30 %: uusi taivas, valo, värit ja valikon Kuvanlaatu (Sujuva 60, Kaunis 30 kuvaa sekunnissa). Puuttuu järven heijastus, metsät, märkä tie ja auton pinnat.
- Kesämökkialue 1.0, noin 35 %: mallit ja pinnat valmiit omistajan yksityisessä työkansiossa. Ei vielä pelissä.
- Omistajan ohje 28.12.: tee kesken olevat loppuun, älä aloita uusia. Macin aloittamat osat ovat valmiit ja testatut, ja pelin teko on siellä tauolla omistajan pyynnöstä. Mökkialueen vienti peliin ja grafiikan loput alkavat vasta, kun omistaja kirjoittaa Macin istunnolle itse.
- Odottaa: soutaminen, sähkölasku, naapurit, Revontulikettu, MetaHuman (omistaja lataa itse), Ounasvaara ja Napapiiri.
- Tunnetut puutteet: lumivalleista ajaa läpi, pilvet eivät tee varjoja, pitkää ajoa ja näkyvää ikkunaa ei ole testattu, uudessa keskustassa ei ole jalankulkijoita.
- Oikeat merkit ovat vain omistajan omaan käyttöön, irrallisina osina. Ne vaihdetaan, jos peli julkaistaan.
- Viikkoraja ei saa täyttyä viikon aikana: uutta osaa ei aloiteta, kun käyttö on 85 % tai yli.

## Mikä peli on
Talvinen Rovaniemi, sähköauto, oma koti ja keikat. Tavoitteena aito tunnelma ja tasainen 60 fps. Vain ilmaista sisältöä.

## Työnjako
- Paikallinen tekoäly ("Pelin tekijä") tekee pieniä lisäosia listalta.
- Claude neuvoo sitä ja tekee isot työt.
- `Bridge/LUKKO.txt` estää kahta tekijää muokkaamasta yhtä aikaa.

## Tila 24.12. klo 22.06
Lista 168 tehtävää: 47 tehty, 4 ei onnistunut (vanha versio palautettu), 117 tekemättä. Seuraavana Moottoritauko.
Ei onnistunut: Latauksen loppusumma, Sekuntikello, Säästötavoite, Vitsi radiosta.

Klo 21.43 korjattiin tarkistaja, joka hylkäsi oikein tehtyjä lisäosia, koska se ymmärsi sanan "kerran" väärin. 10 lisäosaa palautettiin listalle.

## Tila 25.12. klo 00.45
Listasta käyty läpi 140/208 (listalle tuli yöllä lisää ideoita). Koeajo meni läpi 98 lisäosalla.
60 fps, osa 1 tehty: noin tuhannella kerrostalolla on kevyet kaukoversiot. Mallien piirto keveni 10,5 -> 7,9 ms, koko kuva vain 33,1 -> 31,7 ms (editorissa, luku heittelee). Oikean pelin nopeutta ei ole mitattu. Seuraavaksi liikenneautot ja maasto.
Mac ei ollut tavoitettavissa 25.12. klo 7-9, joten aamun ajot jäivät odottamaan.

## Isojen töiden järjestys
0. 60 fps
1. Kävely: tahmeus, käsien heilunta, vino takki
2. Kodin sisusta
3. Kaupat kartalle
4. Moottorikelkka
5. Aito lataus
6. Omakotitalot
7. Äänet
8. Ajotuntuma
9. Auto

Kohtia 0 ja 1 ei ollut vielä tehty 24.12. klo 21.42.

## 60 fps: saavutettu 25.12. klo 9.20
Omistaja pelasi oikeaa peliä noin kaksi minuuttia, ja pelin oma mittaus vahvisti tuloksen: keskiarvo 64, alin 57, autolla ajaessa 61. Olosuhteet: ilta, lumimyrsky, kuvan tarkkuus lähes koko ajan 100 %. Pitkää ajoa, päivää ja kaikkia alueita ei ole vielä mitattu.
Kävelyn korjaus (kohta 1) alkoi Macin omassa Claude-istunnossa klo 9.21.

## Tila 25.12. klo 12
- Kävely korjattu Macilla klo 9.38, koeajo läpi. Omistaja kokeili ja sanoi pelin olevan sama, joten Macin istunto tarkisti uuden kävelyn oikeassa pelissä (tulos Macin `JATKO.md`:ssä).
- Omistajan uudet pyynnöt järjestyksessä: aloitusruutu ja Esc-valikko (jatka, tallenna, äänenvoimakkuus, lopeta), kesä (talvi jää talteen), uusi auto.
- Uusi auto on mallinnettu: Enyaq-tyylinen sähkökatumaasturi, sisusta ja mittaristo, samat akselit ja renkaan säde kuin nykyisessä. Malli ja vientiohje ovat Macilla pelin kansiossa `Bridge/tuonti/Uusi_auto/`. Ei vielä pelissä. Omistaja pyysi oikean merkin omaan peliinsä; se on irrallinen osa ja vaihdetaan, jos peli julkaistaan.
- Sen jälkeen: nykimisen korjaus (peli putosi hetkittäin 20-43 kuvaan sekunnissa) ja MetaHuman-hahmo. Kirjautumiset, lisenssit ja asennukset jäävät omistajalle.
- Omistaja on poissa 29.12. asti ja pyysi tekemään peliä itsenäisesti. Macin istunto tekee listan peräkkäin.
- Omistaja haluaa patch notesit prosentteineen. Niitä varten on yksityinen seurantasivu "Pelin muutokset".
- Pilvi-istunto ei herää ajastuksella. Ajastettu iso työ kaatui klo 11.35 käyttörajaan; raja nollautui klo 12.

## Liikepaketti kävelyyn
25.12. koottiin omistajalle `Pohjolan_liikkeet.zip`: 35 liikettä (kävely, hölkkä, kantaminen, istuminen, ajoasento), lähde Quaternius Universal Animation Library 1 ja 2, CC0. Ohje on paketin tiedostossa `LUE_MINUT.md`. Ei vielä tuotu Unrealiin eikä testattu siellä.

## Oikeaksi ohjelmaksi
Päätetty 24.12. klo 22.08: tehdään vaiheittain lähiviikkoina. Suunnitelma on Macilla tiedostossa `OHJELMAKSI.md`.
- Nyt logiikka on Pythonia, joka toimii vain Unrealin editorissa. Se siirretään C++:aan (ydin noin 1 200 riviä, lisäosat noin 440).
- Ensin 60 fps ja kävely, sitten pakkauskoe, sitten auto, sää ja raha, koti ja kävely, kartta ja liikenne, lisäosat.
- Pakkauskoe alkaa, kun omistaja kirjoittaa "kokeile ohjelmaksi".

## Avoimet kysymykset
- Hyödyttääkö Unrealin oma MCP-liitännäinen tai muu avoin lähdekoodi? Omistajan viimeinen kysymys avoimesta lähdekoodista (klo 22.52) jäi vastaamatta.
- Rovaniemen karttapaketti UE5:tä varten (611 km teitä, 12 422 rakennusta, noin 480 000 puuta) oli tekeillä 24.12. klo 00.45, kun istunto katkesi. Ei tiedossa, päätyikö se Macille.
- Varmuuskopio Macin ulkopuolelle puuttui, sikäli kuin tiedetään.

## Rajat
- Ei ostoksia, lisenssien hyväksymistä, tilejä eikä asetusmuutoksia.
- Ei poistoja: tiedostot siirretään. Varmuuskopio ennen muutosta.
- Ohjelmia ei käynnistetä eikä suljeta Unrealin sillan kautta.
