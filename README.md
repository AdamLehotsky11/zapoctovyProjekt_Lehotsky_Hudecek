# Vyřízení objednávky počítačové sestavy

Školní projekt Ú6 vypracovali Adam Lehotský a Jan Hudeček. V aplikaci si můžete vyzkoušet zpracování objednávky od kontroly skladu přes montáž a expedici až po evidenci platby. Data se ukládají v prohlížeči. Komunikaci s dodavatelem, dopravcem a zákazníkem aplikace simuluje.

## Spuštění ve Windows

1. Nainstalujte [Node.js ve verzi LTS](https://nodejs.org/) včetně npm.
2. Na GitHubu vyberte **Code → Download ZIP** a archiv rozbalte.
3. V hlavní složce projektu vedle složky `app` dvakrát klikněte na **`Spustit_aplikaci.bat`**.
4. Skript spustí aplikaci a otevře ji v prohlížeči. Při prvním spuštění potřebuje internet ke stažení balíčků.

Pokud se prohlížeč neotevře, zadejte adresu uvedenou v okně u položky `Local` (obvykle [http://localhost:5173](http://localhost:5173)). Okno ponechte otevřené. Po skončení jej zavřete.

## Ruční spuštění bez skriptu

S nainstalovaným Node.js otevřete terminál v hlavní složce projektu a postupně spusťte tyto příkazy.

```bash
cd app
npm ci
npm run dev -- --open
```

Server ukončíte stisknutím `Ctrl+C`.
