# Iron Frontier 64

A single-player real-time strategy game in **64,084 bytes zipped**. Build a base, scout the enemy and command an army in a ten-mission campaign, a custom skirmish or an endless last stand.

**[Download v1.0.2 (ZIP)](https://github.com/EdwardAThomson/iron-frontier-64/raw/refs/heads/main/Iron-Frontier-64-v1.0.2.zip)** · [Browse the source](index.html) · [Controls](#controls)

![Iron Frontier 64 title screen with a tank and helicopters at sunset](screenshots/title.png)

## Start playing

1. Download and extract the [game ZIP](Iron-Frontier-64-v1.0.2.zip).
2. Open `index.html` in a desktop browser. You can play offline with a mouse and keyboard.
3. Choose **Campaign → First Landing** to learn base building, crystal harvesting and infantry production.

Saves, medals and personal bests stay in your browser. Use the same browser profile and game location to resume a battle.

## Choose a front

The **Iron Coalition** gets 18% extra health on vehicles and armed defences at standard prices. The **Crimson Directorate** moves combat units 18% faster and pays 10% less for standard combat units. Training times are identical. You can take either faction through the campaign.

![First Landing briefing with the ten campaign missions, Saffron Basin map and faction selector](screenshots/campaign.png)

- **Campaign** spans ten operations, from escorting a convoy across a river to knocking out a shield network before the final assault. Each mission has a bonus medal.
- **Skirmish** pits you against an AI commander on Saffron Basin, Verdant Divide, Frostline or Ember Rift. Destroy the enemy HQ, or enable Relay Control and hold a majority of relays for three uninterrupted minutes.
- **Last Stand** sends increasingly powerful waves against your HQ. Watch the red brackets on the tactical map and keep army slots free for reinforcements every fifth wave.

![Wave four on Frostline, with Coalition armour defending the base against a Crimson attack from the east](screenshots/frostline.png)

**Try the battle pictured above.** Open Skirmish, paste `IF20022211-2468` into **Match code** and press Enter. This sets up Last Stand on Frostline with the Iron Coalition, Easy difficulty, reinforced troops, 1,600 crystals, dynamic weather and superweapons disabled. Bring Rocketeers for the third wave.

## Controls

| Action | Input |
| --- | --- |
| Select troops | Click or drag a box. Shift-click to toggle a unit |
| Move, attack or harvest | Right-click the destination or target |
| Attack-move | A, then click |
| Queue orders | Hold Shift while issuing orders |
| Save or recall a group | Ctrl + number to save, number to recall, double-tap to centre |
| Select all combat units / cycle idle fighters | F / I |
| Patrol / guard / hold / stop | P / G / D / S |
| Change formation / stance | C / V |
| Pan / zoom | Battlefield edges (up to 128 px), arrow keys or middle-drag / mouse wheel |
| Jump to HQ / latest alert | H / X |
| Research / faction ability | Z / J |
| Quick save / load | U / press L twice |
| Pause and manage saves | Space |
| Sound and motion settings | K |

The in-game **Field manual** covers unit counters, rally points, power, research and strategic weapons.

## The 64 KB challenge

The complete game lives in [one HTML file](index.html). Canvas draws the battlefield and units. Web Audio generates the adaptive soundtrack and effects during play. There are no external assets to fetch or packages to install.

| v1.0.2 size check | Bytes |
| --- | ---: |
| Budget | 65,536 |
| Game ZIP including archive overhead | 64,084 |
| Remaining | 1,452 |

The size limit applies to the playable ZIP linked above. GitHub’s **Code → Download ZIP** also includes this README and its screenshots.

To verify the published archive against the source, run this from the repository root with Python 3.

```sh
python3 - <<'PY'
from pathlib import Path
from zipfile import ZipFile

archive = Path("Iron-Frontier-64-v1.0.2.zip")
with ZipFile(archive) as game:
    assert game.namelist() == ["index.html"]
    assert game.read("index.html") == Path("index.html").read_bytes()
size = archive.stat().st_size
assert size <= 65536
print(f"{size:,} bytes used, {65536 - size:,} bytes free")
PY
```
