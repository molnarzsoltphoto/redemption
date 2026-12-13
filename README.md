# Redemption

Böngészős noir nyomozós játék egy Budapest-szerű városban. Főhős: Mátrai Dénes, a gyilkossági osztály alkoholista főhadnagya.

**Játék:** https://molnarzsoltphoto.github.io/redemption/

## Ügyek
1. **A Révész** – november
2. **Fehér hidak** – december
3. **Jégzajlás** – január
4. **Áradás** – március
5. **Apadás** – július
6. **Násznép** – október
7. **Köd** – november
8. **Hamu** – január
9. **Gyónás** – március
10. **Túlpart** – május (befejezés)

Mind a tíz ügynek négy változata van: indításkor véletlenszerűen dől el, ki a tettes, és a bizonyítékok, alibik, tanúvallomások is ehhez igazodnak. Minden változatnak saját befejezése van, és a későbbi ügyek szövegei követik, melyik változat történt korábban (pl. ki ül börtönben, ki él még). Újrajátszva más lehet a megoldás.

A személyes döntések (lányod, apád, Nóra, a stáb lojalitása) átkerülnek a következő ügybe. A mentés a böngészőben tárolódik.

**Telefon:** a jobb felső telefon ikonnal SMS-t írhatsz Lilinek, apádnak, Dettinek, Nórának, Lacinak, a főnöködnek és a stábnak, és ők is írnak neked. A válaszaid alakítják a kapcsolataidat, a stáb lojalitását és a főnök türelmét; a stáb, Laci és Detti tippet is adhat. Részegen írni kockázatos. A kapcsolatok átkerülnek a következő ügybe.

**Két évvel később:** a 10. ügy után egy összefoglaló mutatja meg, hogyan telt Dénes következő két éve, a játék egészében hozott döntéseid alapján. Négy befejezés lehetséges: Túlpart, Híd, Sodrás, Mélység.

## Forrás
A `src/` mappában: `engine.js` (motor), `case1.js`, `case2.js`, `case3.js`, `case4.js`, `case5.js`, `case6.js`, `case7.js`, `case8.js`, `case9.js`, `case10.js` (ügyek), `shell.html` (váz és stílus). A `build.py` ezekből állítja össze az `index.html`-t.
