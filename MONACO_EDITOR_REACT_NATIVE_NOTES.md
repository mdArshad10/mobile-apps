# Monaco Editor In React Native Notes

## Context

This project originally used Monaco Editor inside a `react-native-webview` for the code editor on the create-snippet screen.

That approach works well on web because Monaco is a browser-based editor. In a native Expo app, however, Monaco runs inside a WebView instead of directly inside React Native.

The current project uses Expo SDK 55, React Native 0.83, and `react-native-webview`.

## Initial Approach

The first implementation used:

- `assets/monaco/index.html` to load Monaco from CDN.
- `src/components/monacoEditor.tsx` to render that HTML inside a `WebView`.
- A message bridge between React Native and the WebView:
  - React Native sent commands like `set-value`, `set-language`, `set-theme`, and `insert-text`.
  - Monaco sent messages like `editor-ready`, `content-change`, and `current-value`.

This gave the app Monaco features such as syntax highlighting and editor styling, but it introduced a serious native mobile issue.

## Error Faced

On Android, tapping inside Monaco did not reliably open the keyboard.

The editor looked visible, but the user could not type code. Regular React Native `TextInput` fields worked, so the issue was isolated to Monaco inside the WebView.

The reason is that Monaco does not type directly into the visible editor. Internally, it uses a hidden DOM textarea named `.inputarea`.

On Android, the native keyboard usually opens only when a real editable element receives focus during a real user gesture. React Native cannot directly force the Android keyboard to open for a DOM textarea inside a WebView.

## Attempted Fix

We tried improving the WebView and Monaco focus behavior:

- Kept `nestedScrollEnabled={true}` so the parent `ScrollView` would not steal editor gestures.
- Kept `scrollEnabled={false}` so WebView scrolling would not fight the page scroll.
- Kept `focusable={true}` on the WebView.
- Added a DOM focus helper in `assets/monaco/index.html`.
- Called `editor.focus()` and focused Monaco's hidden `.inputarea`.
- Attached the focus helper to real gesture events:
  - `touchstart`
  - `touchend`
  - `pointerdown`
  - `mousedown`
  - `click`

This was the correct direction for a WebView-based editor, but it was still not reliable enough on Android. Android WebView keyboard behavior can vary, and Monaco's hidden input does not behave like a normal React Native input.

## Final Solution

The reliable fix was to stop using WebView Monaco on native platforms.

The editor now uses:

- Real React Native `TextInput` on Android and iOS.
- Monaco/WebView only on web.
- A custom syntax-highlight layer behind the native `TextInput`.

In `src/components/monacoEditor.tsx`, the platform decision is:

```ts
const useNativeTextEditor = Platform.OS !== 'web';
```

When `useNativeTextEditor` is true, the component renders a multiline `TextInput`. This guarantees that tapping the editor opens the native keyboard.

To preserve syntax highlighting, the component renders a non-interactive highlighted `<Text>` layer behind the input. The actual `TextInput` text is almost transparent, so the user sees the highlighted layer while still typing into a real native input.

## Native Highlighting Approach

The native highlighter is intentionally lightweight.

It tokenizes code using a regex and assigns each token a type:

- `comment`
- `keyword`
- `string`
- `number`
- `tag`
- `property`
- `operator`
- `plain`

It supports common highlighting for:

- JavaScript
- TypeScript
- Python
- Rust
- Go
- Bash
- HTML/XML
- CSS
- JSON
- YAML

The language comes from the editor's `language` prop, so changing the file type updates the highlighting.

## Why This Solution Works

This solves both requirements:

- Typing works because Android/iOS use a real native `TextInput`.
- Syntax highlighting exists because a styled text layer is rendered behind the input.

This avoids depending on Android WebView focus behavior, which was the root cause of the keyboard issue.

## Tradeoffs

The native highlighter is not full Monaco.

It does not provide:

- Full AST parsing.
- Autocomplete.
- Monaco command palette behavior.
- Advanced diagnostics.
- Rich selection rendering.

It does provide:

- Reliable native keyboard behavior.
- Basic syntax colors.
- Fast local rendering.
- No extra dependency.
- A consistent editing surface on Android and iOS.

## Files Involved

- `src/components/monacoEditor.tsx`
  - Contains the platform switch.
  - Uses native `TextInput` on mobile.
  - Keeps Monaco WebView on web.
  - Implements the native tokenizer and syntax styles.

- `assets/monaco/index.html`
  - Contains the WebView Monaco implementation.
  - Still used for web-oriented Monaco behavior.
  - Includes focus-bridge logic from the earlier attempt.

## Recommended Rule For This Project

Use Monaco only where a browser editor is actually reliable.

For native Android/iOS editing, prefer a real React Native `TextInput` with a lightweight highlight overlay. It is less powerful than Monaco, but it matches the most important mobile requirement: the user must be able to tap and type every time.

