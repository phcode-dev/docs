# Phoenix Code API module overviews

## JSUtils/Preferences

Control which files Phoenix Code analyzes for JavaScript hints. Set file size and count limits and exclude folders or filenames with `Preferences`.

## JSUtils/ScopeManager

Request JavaScript hints, parameter help or a jump to a definition. Follow how `ScopeManager` passes editor changes and queries to Tern.

## JSUtils/Session

Use a JavaScript hinting session to read the token at the cursor, find the current function call and get hints that match the typed text.

## NodeConnector

Call Node.js functions from a Phoenix Code extension with `execPeer` and send events with `triggerPeer`. Check when the other side is ready to respond.

## command/CommandManager

Register a command in Phoenix Code, give it a name and run it from a menu or shortcut. Change its enabled or checked state as the editor changes.

## command/Commands

Find the command IDs Phoenix Code assigns to actions like opening a folder, saving a file and creating a project. Use these IDs in your extension.

## command/KeyBindingManager

Bind a keyboard shortcut to a Phoenix Code command. Check the active keymap, remove a binding or register a custom set of shortcuts.

## command/KeyboardOverlayMode

Use the keyboard overlay to navigate editor panes. See how the arrow keys move between panes, Enter selects one and Escape closes the overlay.

## command/Keys

Handle keyboard events in a Phoenix Code extension. Use the `KEY` constants to recognize Enter, Escape, Tab, Space and Backspace in your event handler.

## command/Menus

Add a command to a Phoenix Code menu or context menu. Group related items with dividers and submenus, and control when the context menu opens.

## document/Document

Read and edit the contents of an open document. Use `replaceRange()` to change part of the text and `isDirty` to check for unsaved changes.

## document/DocumentManager

Find an open document by its path, load one from disk or create an untitled document. Listen for edits, file renames and changes to the saved state.

## document/TextRange

Track a range of lines as a document changes. Read the updated start and end lines and call `dispose()` when your extension no longer needs the range.

## editor/CodeHintManager

Add code completions for a language with `registerHintProvider()`. Find out when Phoenix Code asks for hints and how a provider inserts a selection.

## editor/Editor

Use the Phoenix Code editor API to read or move the cursor, work with selections and add an inline widget to a specific line of a document.

## editor/EditorManager

Find the focused editor, open a document or create an inline editor. See how Phoenix Code distinguishes the main editor from an inline one.

## features/BeautificationManager

Add a formatter for a language with `registerBeautificationProvider()`. Format a document in the editor or return formatted text to another extension.

## features/NewFileContentManager

Start new files with a template. Register a content provider for a language and return the text Phoenix Code should insert when it creates a file.

## features/PriorityBasedRegistration

See how Phoenix Code chooses a provider for a language. It checks higher priorities first and skips providers that the user disabled in preferences.

## features/QuickViewManager

Show a preview when the pointer hovers over code. Register a Quick View provider for a language and decide which tokens should trigger the popup.

## features/SelectionViewManager

Show a custom preview when someone selects text in the editor. Register a Selection View provider and position its popup beside the selection.

## features/TaskManager

Show a long-running task in the Phoenix Code status bar with `addNewTask()`. Update its progress and message, then mark the task as complete or failed.

## file/FileUtils

Read and write text files with `FileUtils`, detect line endings and convert paths between formats. Extract a filename or extension from a path.

## filesystem/Directory

List the files in a directory, create a folder or check whether it is empty. Compare the callback and asynchronous methods for directory operations.

## filesystem/File

Get a `File` object with `FileSystem.getFileForPath()` in a Phoenix Code extension. Read or write text, choose an encoding and handle errors in the callback.

## filesystem/FileIndex

See how the file system caches entries by path. Follow a file through the index when it’s added, renamed or removed, or visit every cached entry.

## filesystem/FileSystem

Listen for file system changes in Phoenix Code with `on()` and `off()`. Register a protocol adapter to handle files that use a different URL scheme.

## filesystem/FileSystemEntry

Check whether a file or folder exists and read its details with `stat()`. Compare renaming an entry, deleting it and moving it to the trash.

## filesystem/FileSystemError

Look up the error strings returned by Phoenix Code file and directory operations. Learn which callback values mean the operation succeeded.

## filesystem/FileSystemStats

Read a file system entry’s size, modification time and real path. Check `isFile` and `isDirectory` to tell files and folders apart.

## filesystem/RemoteFile

Check whether a remote file exists, read its contents and save changes. Use the `RemoteFile` methods to rename the file or move it to the trash.

## filesystem/WatchedRoot

See which file or directory Phoenix Code is watching, how filters limit the entries it tracks and when a file system watch becomes active.

## language/CSSUtils

Find CSS selectors at the cursor and match them to rules across a project. Use `CSSUtils` to inspect a property or add a rule to a stylesheet.

## language/CodeInspection

Find the linters registered for a file or language in Phoenix Code. Run an inspection, distinguish errors from warnings and jump to a problem.

## language/HTMLDOMDiff

Compare HTML node trees with `domdiff()`. Get a list of edits for inserted, moved or deleted elements and changes to text and attributes.

## language/HTMLSimpleDOM

Build a simple DOM tree from HTML. Use `SimpleNode` to distinguish text from elements and track changes to a node’s attributes.

## language/HTMLUtils

Read the HTML tag and attributes at the cursor, distinguish opening and closing tags and find embedded style blocks with `HTMLUtils`.

## language/JSONUtils

Find out whether the cursor is on a JSON key or value. Use `getContextInfo()` to inspect nearby tokens and `stripQuotes()` to read a string.

## language/JSUtils

Find JavaScript functions by name in one block of source text or across a set of files. Compare the two search methods in `JSUtils`.

## language/LanguageManager

Identify a file’s language by path or extension. Look up the editor mode, recognized filenames and comment syntax for a language in Phoenix Code.

## language/XMLUtils

Use `getTagInfo()` to inspect the XML tag at the cursor. Distinguish tags, attributes and values, and extract the query text for a value.

## preferences/PreferencesManager

Access preferences for a Phoenix Code extension. Compare project and global settings, find the user preferences file and save or restore view state.

## preferences/StateManager

Create a state manager for your extension with `createExtensionStateManager()`. Choose whether a value applies to one project or across projects.

## project/FileSyncManager

Check open files for changes made outside Phoenix Code. `syncOpenDocuments()` reloads saved files and prompts the user about files with unsaved edits.

## project/FileTreeView

Add icons or CSS classes to entries in the Phoenix Code file tree. See how the sidebar displays project files and handles drag operations.

## project/FileTreeViewModel

See how the file tree stores project entries and signals changes. Use `isFile()` to tell whether an entry in the tree represents a file.

## project/FileViewController

Open a file from the project tree, add it to Working Files or launch it in an external application. Check which view has the selection.

## project/ProjectManager

Get the current project folder and turn a full path into a project-relative path. Listen for projects opening, closing and refreshing in Phoenix Code.

## project/ProjectModel

Check filenames and paths before creating a project entry. Follow rename events and see which files the project model displays or indexes.

## project/SidebarView

Show or hide the Phoenix Code sidebar from an extension. Use `isVisible()` to check its state, read its current width and resize it.

## project/WorkingSetSort

Define a sort order for Working Files with a comparison function. Register it as a command and choose when the list should sort automatically.

## project/WorkingSetView

Refresh the Working Files list for an editor pane, keep the selection in sync and add custom icons or CSS classes to file entries.

## search/FileFilters

Choose which files Find in Files should search. Create an include or exclude filter, test individual paths and apply the filter to a file list.

## search/FindBar

Open a Find or Replace bar for one file or a project. Read the query and replacement text, display the match count and control result navigation.

## search/FindInFiles

Search across files in Phoenix Code. Choose which files to search, read matches one page at a time and apply replacements to the results.

## search/FindUtils

Parse a search query and replace matching text. See how `parseDollars()` turns dollar expressions in the replacement into text from captured groups.

## search/QuickOpen

Add a search provider to Quick Open in Phoenix Code. Register a `QuickOpenPlugin`, start a search and highlight the matching text in each result.

## search/QuickOpenHelper

Decide which queries a Quick Open plugin should handle. Preview the matching location as a result gains focus and navigate there on selection.

## search/QuickSearchField

Add a search results dropdown to an existing input field. Update its text, refresh results when data arrives and remove the field’s search behavior.

## search/SearchModel

Keep a search query and its results together. Learn when to call `fireChange()` so listeners know that the set of matches has changed.

## search/SearchResultsView

Listen for actions in the Phoenix Code search results panel. The panel sends `replaceBatch` when someone clicks Replace and `close` when it closes.

## utils/AppInit

Choose when to run your extension’s startup code. Compare `htmlReady()`, `appReady()` and `extensionsLoaded()` to see what’s available at each stage.

## utils/Async

Run asynchronous operations in sequence or in parallel. Queue tasks with `PromiseQueue`, limit how long an operation can take or retry it after a failure.

## utils/ColorUtils

Add a color swatch to a code hint with `formatColorHint()`. See which CSS color names and formats Phoenix Code recognizes in the editor.

## utils/DeprecationWarning

Warn developers when an extension uses an outdated API. Log a deprecation warning with a call stack or flag an event or constant for replacement.

## utils/DragAndDrop

Check whether a drag contains items Phoenix Code can open. Attach drop handlers and see how the order of dropped files determines the active file.

## utils/DropdownEventHandler

Handle mouse and keyboard input in a dropdown list. Supply callbacks for selection, closing and key presses, then open or close the list from code.

## utils/EventDispatcher

Add events to a JavaScript object with `makeEventDispatcher()`. Register a listener, run it once, remove it or trigger an event with arguments.

## utils/EventManager

Share events between Phoenix Code extensions. Register a named event handler, check whether it exists and send it an event with `triggerEvent()`.

## utils/ExtensionInterface

Let one extension call functions from another. Register a named interface, check that it exists or wait for it to become available.

## utils/ExtensionLoader

Find the user’s extension folder and see how Phoenix Code loads and tests extensions. Listen for successful loads, failures and disabled extensions.

## utils/ExtensionUtils

Load an extension’s files and stylesheets using paths relative to its module. Read extension metadata and add embedded or linked styles.

## utils/FeatureGate

Register a feature switch for a Phoenix Code extension. Check whether a feature is enabled, change its state or list the available switches.

## utils/KeyEvent

Match numeric keyboard event codes to named constants. Use `KeyEvent` to identify Tab, Escape and the arrow keys in older keyboard event handlers.

## utils/LocalizationUtils

Display a language name from its code, format a date and time for the user’s locale or show how long ago an event happened.

## utils/NativeApp

Open a Live Preview browser or launch a URL in the default browser. Find the application support folder and see how to close preview windows.

## utils/NodeUtils

Check whether Node.js is ready in Phoenix Code. Use `NodeUtils` to download a file, extract a ZIP archive or open the system terminal.

## utils/PerfUtils

Measure how long an operation takes in Phoenix Code. Mark the start, record measurements and retrieve the timing data with `PerfUtils`.

## utils/Resizer

Use `makeResizable()` to let users resize or collapse an element in Phoenix Code. Show, hide or toggle it and restore its size between sessions.

## utils/StringMatch

Match text with the Quick Open search algorithm. Sort results by several fields and see how Phoenix Code orders code hints.

## utils/StringUtils

Format text, escape a string for a regular expression or convert a character offset to a line number with the `StringUtils` module.

## utils/TokenUtils

Read the token at the cursor and move through nearby tokens in either direction. Skip whitespace and identify the language mode at a position.

## utils/ValidationUtils

Check whether a value is an integer or falls within a numeric range. Compare `isIntegerInRange()` and `isWithinRange()` when decimals are allowed.

## utils/ViewUtils

Scroll an item into view, measure how much of it is clipped and add scroll shadows. Distinguish files with identical names in different folders.

## utils/ZipUtils

Create a ZIP archive from a folder or extract one to a chosen location. Use `ZipUtils` to work with downloaded data or a URL.

## view/MainViewFactory

Register a view factory so Phoenix Code can display a file type. Find out how the editor picks a suitable factory for a given file path.

## view/MainViewManager

Find the active pane, switch focus and get the current file or editor. List open files or inspect the working set for a single pane.

## view/Pane

See how a view factory adds files and editors to a pane. Learn why extensions should avoid keeping a reference after the pane closes.

## view/PanelView

Manage the tabs in the bottom panel. Show a panel, give it focus and handle requests to close its tab or change its visibility.

## view/PluginPanelView

Control a plugin panel’s visibility in Phoenix Code. Register handlers to decide when the panel can open and respond to requests to close it.

## view/SidebarTabs

Add a tab to the Phoenix Code sidebar, place content inside it and make it active. Listen for tabs being added, removed or selected.

## view/ThemeManager

List installed themes, check which theme is active and switch themes in Phoenix Code. Listen for theme changes or check the system’s dark mode setting.

## view/VideoPlayer

Embed a video in a Phoenix Code view with `createPlayer()` or use `renderFullScreenPlayer()` to display it in a full-screen player.

## view/ViewCommandHandlers

Read or change the editor font family and size in Phoenix Code. Restore the font settings and listen for changes to the size.

## view/ViewStateManager

Save view state with a project and retrieve it when the view opens again. See which parts the view or its factory needs to restore.

## view/WorkspaceManager

Create a bottom panel or plugin panel, adjust its size and update the editor layout. Check whether a panel is visible or Design Mode is active.

## widgets/DefaultDialogs

Find the IDs for built-in Phoenix Code dialogs, including error messages, unsaved changes and files modified or deleted outside the editor.

## widgets/Dialogs

Show a confirmation, information or error dialog from an extension. Build a custom modal from a template and identify which button the user chose.

## widgets/DropdownButton

Create a dropdown button with a searchable list. Customize each item, mark the selected value and listen for the menu to open or close.

## widgets/ModalBar

Build a modal bar from a template in Phoenix Code. Get its root element, measure its height and control how the bar closes.

## widgets/NotificationUI

Show a notification next to an element or a toast inside a container. Build it from a template and check why the notification closed.

## widgets/PopUpManager

Let users dismiss a popup with Escape. Register a close handler, manage keyboard selection and remove the popup when it’s no longer needed.

## widgets/StatusBar

Add an indicator to the Phoenix Code status bar and update its tooltip or style. Show a busy indicator while a task runs and hide it when the task finishes.

## worker/IndexingWorker

Use the indexing worker’s project file cache to avoid heavy reads on the main thread. Add a worker script and track indexing progress.

## worker/WorkerComm

Connect a web worker to a Phoenix Code extension with `createWorkerComm()`. Set up both ends of the connection and listen for initialization.
