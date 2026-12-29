---
title: Change the language of Phoenix Code menus
sidebar_label: Switch language
slug: /switch-language
description: Find Switch Language in Phoenix Code, choose a display language and switch back to English even if you can’t read the menus.
image: /tutorials/media/language-help.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import language from '@site/src/data/switch-language-video.json';

**Help → Switch Language…** changes the menus and messages in **Phoenix Pro** and **Community (free)**. Your code stays the same. If the menus are already in another language, [find the English words in parentheses](#switch-back).

## Choose a language {#change-language}

1. Save your work. The editor will reload.
2. Open **Help** at the top of the editor and choose **Switch Language…**. If the menu bar is folded into **☰**, open that menu first.
3. Click the list next to **Language**. Choose the name of your language, such as **Deutsch** for German. **System Default** follows your system’s language setting.
4. Click **Reload Phoenix Code**. When the project reopens, check the top row of menus. In German, **File** becomes **Datei** and **Help** becomes **Hilfe**.

<RecordedVideo video={language} showWatchLink />

[![Switch Language dialog with the list open. Deutsch, English (UK) and English (US) appear in the list.](/tutorials/media/language-list.png)](pathname:///tutorials/media/language-list.png)

## Switch back to English {#switch-back}

Look near the bottom of the **Help** menu for **(Switch Language)**. Choose **English (US)** or **English (UK)** in the list, then click the blue button at the bottom right.

[![The German Hilfe menu shows Sprache wechseln followed by Switch Language in parentheses.](/tutorials/media/language-help.png)](pathname:///tutorials/media/language-help.png)

| Menu language | Look for this command |
| --- | --- |
| Deutsch | Hilfe → Sprache wechseln… |
| Français | Aide → Changer de langue… |
| Italiano | Aiuto → Cambia lingua… |
| Русский | Помощь → Сменить язык… |
| 日本語 | ヘルプ → 言語を切り替え… |
| 繁體中文 | 說明 → 切換語言… |

## Follow an English guide with translated menus {#translated-menus}

You can keep your current language. These examples pair the wording you see in Phoenix Code with the corresponding guide.

- **Deutsch** — [Farben im CSS ändern](/docs/editing-colors) oder den [Einzug einstellen](/docs/editing-text#automatic-and-fixed-modes). Die Einstellung für den Einzug findest du unten rechts im Editor.
- **Français** — Pour afficher la [prévisualisation de la page](/docs/Features/Live%20Preview), sélectionnez **Fichier → Aperçu en direct**.
- **Italiano** — Se l’anteprima non si aggiorna, scegli **File → Ricarica anteprima live**. Per [aggiungere un elemento in Phoenix Pro](/docs/Pro%20Features/live-preview-edit#insert-element), usa **Inserisci elemento**.
- **Русский** — Запуск кода зависит от языка. Для [Python](/docs/tutorials/run-python) откройте терминал. Для [JavaScript на странице](/docs/tutorials/javascript-functions) откройте HTML-файл в **Live Preview**.

### 日本語でメニューを探す {#japanese}

- **拡張機能（かくちょうきのう）** を追加するには、**ファイル → 拡張機能マネージャー…** を開きます。[拡張機能のインストール手順](/docs/extensions)
- **文字の置き換え（おきかえ）** には、**検索 → 置換** を使います。[開いているファイルの文字を置き換える](/docs/tutorials/find-and-replace)
- **コンソールの表示（こんそーるのひょうじ）** — JavaScript の出力を見るには、ライブプレビューをブラウザーの新しいタブで開きます。そのタブで [Chrome のコンソールを開きます](/docs/Features/Live%20Preview#javascript-console)。

### 繁體中文 {#traditional-chinese}

若要切換介面語言，請開啟 **說明 → 切換語言…**，選擇語言後重新載入。若要變更程式碼的顏色，請參閱[語法醒目提示](/docs/Features/syntax-highlighting)。

## Did you mean the language of a file?

If an HTML file opens as **Text**, use the [file type menu in the status bar](/docs/file-management#file-type-associations). If you see garbled letters, check the [file encoding](/docs/file-management#file-encoding).
