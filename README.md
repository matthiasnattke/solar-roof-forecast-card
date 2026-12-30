<p align="center">
  <img src="https://raw.githubusercontent.com/matthiasnattke/solar-roof-forecast-card/main/images/icon.png" alt="" width="96" height="96">
</p>

# Solar Roof Forecast Card

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=matthiasnattke&repository=solar-roof-forecast-card&category=plugin"><img src="https://img.shields.io/badge/Home%20Assistant-Marketplace-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white" alt="Home Assistant Marketplace"></a>
  <a href="https://github.com/matthiasnattke/solar-roof-forecast-card/releases/latest"><img src="https://img.shields.io/github/v/release/matthiasnattke/solar-roof-forecast-card?style=for-the-badge&label=Release" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/matthiasnattke/solar-roof-forecast-card?style=for-the-badge" alt="License"></a>
  <a href="https://buymeacoffee.com/couch"><img src="https://img.shields.io/badge/Buy%20me%20a-coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>
</p>

Your **solar roof with the forecast for today and tomorrow**: hour by hour, with the best time for big appliances.

![Preview](images/preview.png)

- **A roof with sun and modules** that light up with the expected or measured power.
- **Forecast by the hour** for today and tomorrow; tap an hour to read its value.
- **Most sun:** the two best hours in a row, for the washing machine or the dishwasher.
- **Sun, peak and comparison** with tomorrow in one line, plus the forecasts of the last days.
- **Finds everything by itself** and adds up several roof areas.
- Texts in **all languages of Home Assistant**, following the user's language.

Made for Forecast.Solar and for every other integration that provides a solar forecast for the energy dashboard, such as Solcast.

## Installation

### 1. Home Assistant Marketplace (recommended)

1. Click the button below, or open **Settings > Marketplace** and search for **Solar Roof Forecast Card**.
2. Click **Download** and confirm.
3. Reload the browser (in the app: pull down to refresh).
4. Edit a dashboard → **Add card** → search for **Solar Roof Forecast Card**. It starts with an example config.

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=matthiasnattke&repository=solar-roof-forecast-card&category=plugin"><img src="https://my.home-assistant.io/badges/marketplace_repository.svg" alt="Open your Home Assistant instance and open this repository in the Marketplace."></a>

> [!TIP]
> Updates then appear under **Settings > Updates**, next to the Home Assistant updates.

If the search does not find the card yet, add it once as a custom repository: ⋮ → *Custom repositories* → `https://github.com/matthiasnattke/solar-roof-forecast-card`, type *Dashboard*.

### 2. Manual installation

1. Download [`solar-roof-forecast-card.js`](https://github.com/matthiasnattke/solar-roof-forecast-card/raw/main/solar-roof-forecast-card.js) and, for languages other than English and German, [`solar-roof-forecast-card-lang.js`](https://github.com/matthiasnattke/solar-roof-forecast-card/raw/main/solar-roof-forecast-card-lang.js).
2. Copy both to the same folder, `<config>/www/`. Only the first one is added as a resource.
3. **Settings > Dashboards** → ⋮ → **Resources** → add `/local/solar-roof-forecast-card.js` as *JavaScript module*.
4. Reload the browser.

## Options

The card works without any option. All of them can be set in the **visual editor**. From Home Assistant 2026.6 on, the card is also **suggested** when you add a card *by entity* and pick a sensor of your solar forecast.

| Option | Description |
|---|---|
| `title` | Card title (`''` hides it) |
| `power` | Sensor with the power your system really delivers; without it, the card shows the forecast |
| `kwp` | Installed power, so the modules light up fully only at full power |
| `now`, `next_hour`, `today`, `remaining`, `tomorrow`, `peak_today`, `peak_tomorrow` | Forecast sensors, only if the card does not find them by itself |

```yaml
type: custom:solar-roof-forecast-card
kwp: 9.8
```

> [!NOTE]
> The hourly curve needs a solar forecast in the energy dashboard (*Settings → Dashboards → Energy → Solar panels → Forecast*). A forecast is an estimate: weather and snow can change a lot.

## Deutsch

Das Solardach mit der Prognose für heute und morgen: Stunde für Stunde, mit den besten Stunden für Waschmaschine oder Spülmaschine, Sonnenuntergang und den Prognosen der letzten Tage. Mehrere Dachflächen werden zusammengezählt. Die Karte braucht keine Einstellungen, wenn eine Solarprognose eingerichtet ist. Mit `power` zeigt sie die gemessene Leistung.

## Accessibility and languages

- Everything that can be tapped also works with the keyboard (Tab, Enter, Space) and shows a visible focus.
- Drawings and fields have names for screen readers.
- Animations stop when the system asks for reduced motion.
- Text contrast is checked in the light and dark default theme (WCAG AA).
- Roof, hourly curve and past days have texts for screen readers with all values.
- Texts are available in all 65 languages and variants Home Assistant offers. English and German are maintained by the author; the others were translated by an AI (Claude) and still need a native speaker's eye. **Something sounds odd? [Improving a translation](TRANSLATING.md) takes two minutes and no programming.**

![The card in Polish, Japanese, Hebrew and Greek](images/languages.png)

## ☕ Support this project

I build these cards in my free time. If one of them makes your dashboard nicer, you are welcome to buy me a coffee – completely voluntary, and thank you!

<a href="https://buymeacoffee.com/couch"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

## License

MIT – see [LICENSE](LICENSE).
