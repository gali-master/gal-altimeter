# GAL Altimeter

**Magasság, sebesség, emelkedés és térkép internet nélkül - repülőn, autóban, gyalog és horgászáskor.**

Katonai műszerfal stílusú magasságmérő Androidra és iPhone-ra. Ingyenes, reklám és regisztráció nélkül.

**[Letöltés](#letöltés)** · **[Támogatás](https://github.com/sponsors/gali-master)**

*Offline GPS altimeter with maps for Android and iPhone. Hungarian user interface.*

![A GAL Altimeter Androidon](android.jpg)

![A GAL Altimeter iPhone-on](iphone.jpg)

*A képek az appból készültek, szimulált helyzettel.*

## Letöltés

| Telefon | Link |
|---|---|
| **Android** 10 vagy újabb | **[Altimeter.apk letöltése](https://github.com/gali-master/gal-altimeter/raw/main/Altimeter.apk)** |
| **iPhone** | **[Megnyitás Safariban](https://gali-master.github.io/gal-altimeter/)** |

## Mit tud?

- **Repülő:** magasság, sebesség, irány, emelkedés, és az úti célig hátralévő távolság és idő
- **Autó:** sebesség, magasság és a megtett út magassági profilja
- **Gyalog:** megtett út, lépésszám, összes emelkedés, és irány vissza a kiindulóponthoz
- **Mentett utak:** hossz, lépésszám és idő a listában és a térképen is
- **Horgász:** a horgászhely és az etetés helyének mentése iránnyal és távolsággal, napkelte, napnyugta, holdfázis, vörös éjszakai mód
- **Külső hőmérséklet:** a magasságból számolt becslés, nem mérés
- **Világtérkép** beépítve, országokkal, városokkal és domborzattal

### Android és iPhone: mi a különbség?

| | Android | iPhone |
|---|---|---|
| Formája | telepíthető app | weboldal, ikonnal a főképernyőn |
| Működik internet nélkül | igen | igen, az első megnyitás után |
| Részletes térkép | egész országok | kijelölt környék, egyszerre 20 x 20 vagy 40 x 40 km |
| Szintvonalak | igen | igen |
| Út rögzítése | kikapcsolt kijelzővel is | csak bekapcsolt kijelzővel |
| Lépésszám | a telefon lépésszámlálójából, ha van és engedélyezed, különben becslés | becslés a megtett útból |
| Mentés GPX-be | igen | igen |
| Frissítés | szól, ha van új verzió, és egy gombbal letölti | magától, internetes megnyitáskor |
| Légnyomásmérő | igen, ha van a telefonban | nem |
| Pontos idő | GPS-ből | a telefon órájából |
| GPS-jel | műholdak száma | pontosság méterben |

## Telepítés Androidra

1. Töltsd le az [Altimeter.apk](https://github.com/gali-master/gal-altimeter/raw/main/Altimeter.apk) fájlt, és nyisd meg.
2. Ha a telefon kéri, engedélyezd a telepítést ebből a forrásból. Figyelmeztethet, mert az app nem a Play Áruházból jön.
3. Indítsd el, és engedélyezd a **pontos** helyzetet.

Az 1.4-es verziótól az app naponta egyszer megnézi a GitHubon, van-e újabb. Ha van, az **ÚJ VERZIÓ: LETÖLTÉS** gombbal letöltheted, a telepítést neked kell jóváhagynod. Régebbi verzióról az újat telepítsd a régire. Ha előbb törlöd a régit, a letöltött térképek és a mentett pontok is elvesznek.

## Telepítés iPhone-ra

1. Nyisd meg **Safariban**: https://gali-master.github.io/gal-altimeter/
2. Nyomd meg a **Megosztás** ikont (négyzet, felfelé mutató nyíllal). Ha nem látod, előbb a három pontot.
3. Görgess lejjebb: **Főképernyőhöz adás**, majd jobbra fent **Hozzáadás**.
4. Zárd be a Safarit, és indítsd az új ikonról.
5. Engedélyezd a helyzetet, koppints egyet a képernyőre, és engedélyezd a mozgásérzékelőt is.

<details>
<summary><b>Lépések képekkel</b></summary>

![Útmutató iPhone-hoz](GAL%20Altimeter%20iPhone%20utmutato.jpg)

</details>

## Indulás előtt

- **Töltsd le a részletes térképet** otthon, Wi-Fi-n: Menü > Térképek letöltése.
- **Repülőn** ülj ablak mellé, és még felszállás előtt indítsd el. A GPS repülő módban is működhet, de a vétel nem biztos.
- **Hosszú úton** legyen nálad töltő.

## Fontos

Az app tájékoztató műszer. Navigációra, repülésvezetésre és életvédelmi célra nem használható.

A helyzeted, a mentett pontjaid és az útjaid a telefonodon maradnak. A részletes térkép letöltésekor a térképszolgáltatók látják, melyik országot vagy környéket kéred. Frissítés keresésekor a GitHub annyit lát, mint egy weboldal megnyitásakor.

## Források és licencek

- Részletes térkép: © [OpenStreetMap](https://www.openstreetmap.org/copyright) közreműködők, ODbL. Androidon a [Mapsforge](https://github.com/mapsforge/mapsforge), iPhone-on az [OpenFreeMap](https://openfreemap.org) © [OpenMapTiles](https://www.openmaptiles.org/) szolgáltatja.
- Térképolvasó az Android appban: Mapsforge, GNU LGPL v3
- Világtérkép: [Natural Earth](https://www.naturalearthdata.com), közkincs
- Domborzat: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen, AWS Open Data). A részletes forráslista az app Névjegy lapján van.
- Betűtípus: Saira, SIL Open Font License 1.1

## Támogatás

Az app ingyenes. Ha tetszik, a [GitHub Sponsors](https://github.com/sponsors/gali-master) oldalon támogathatod a fejlesztését. Köszönöm!

## Felhasználás

Copyright (c) 2026 gali-master. **Minden jog fenntartva.**

Az appot ingyen letöltheted és használhatod. A saját kód, a megjelenés és a képek másolása, módosítása, továbbterjesztése vagy más projektben való felhasználása csak a szerző előzetes engedélyével lehetséges. Ez nem érinti a fent felsorolt, más licencű részeket: azokra a saját feltételeik érvényesek.

A Mapsforge forrása és az LGPL szerinti újraépítéshez szükséges fájlok: [mapsforge-lgpl.zip](mapsforge-lgpl.zip).

Készítette: gali-master, a Claude segítségével.
