import React, { 
  useRef, 
  useCallback, 
  forwardRef, 
  useImperativeHandle, 
  useState, 
  useEffect,
  useMemo,
} from 'react';
import { 
  Platform,
  View, 
  Text,
  StyleSheet, 
  ViewStyle, 
  StyleProp,
  TextInput,
  type TextInputSelectionChangeEventData,
  type NativeSyntheticEvent,
  type TextInputScrollEventData,
} from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { Asset } from 'expo-asset';

// ─── Message Types (WebView ↔ React Native) ───────────────────────────

type WebViewMessage = 
  | { type: 'editor-ready' }
  | { type: 'content-change'; value: string }
  | { type: 'current-value'; value: string };

type ReactNativeMessage =
  | { type: 'set-value'; value: string }
  | { type: 'get-value' }
  | { type: 'set-language'; language: string }
  | { type: 'set-theme'; theme: string }
  | { type: 'insert-text'; text: string };

type NativeTokenType =
  | 'comment'
  | 'keyword'
  | 'string'
  | 'number'
  | 'tag'
  | 'property'
  | 'operator'
  | 'plain';

type NativeToken = {
  value: string;
  type: NativeTokenType;
};

const NATIVE_TOKEN_PATTERN =
  /(\/\/.*|#.*|\/\*[\s\S]*?\*\/|"(?:\\"|[^"])*"|'(?:\\'|[^'])*'|`(?:\\`|[^`])*`|\b\d+(?:\.\d+)?\b|<\/?[A-Za-z][\w:-]*|[A-Za-z_$][\w$-]*(?=\s*:)|\b[A-Za-z_$][\w$]*\b|\s+|[^\s\w])/g;

const LANGUAGE_KEYWORDS: Record<string, Set<string>> = {
  javascript: new Set([
    'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
    'default', 'do', 'else', 'export', 'extends', 'false', 'finally', 'for',
    'from', 'function', 'if', 'import', 'in', 'let', 'new', 'null', 'return',
    'super', 'switch', 'this', 'throw', 'true', 'try', 'typeof', 'undefined',
    'var', 'void', 'while',
  ]),
  typescript: new Set([
    'abstract', 'any', 'as', 'async', 'await', 'boolean', 'break', 'case',
    'catch', 'class', 'const', 'continue', 'default', 'do', 'else', 'enum',
    'export', 'extends', 'false', 'finally', 'for', 'from', 'function', 'if',
    'implements', 'import', 'in', 'interface', 'keyof', 'let', 'namespace',
    'never', 'new', 'null', 'number', 'private', 'protected', 'public',
    'readonly', 'return', 'string', 'super', 'switch', 'this', 'throw', 'true',
    'try', 'type', 'typeof', 'undefined', 'unknown', 'var', 'void', 'while',
  ]),
  python: new Set([
    'and', 'as', 'async', 'await', 'break', 'class', 'continue', 'def', 'elif',
    'else', 'except', 'False', 'finally', 'for', 'from', 'if', 'import', 'in',
    'is', 'lambda', 'None', 'not', 'or', 'pass', 'raise', 'return', 'True',
    'try', 'while', 'with', 'yield',
  ]),
  rust: new Set([
    'as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'else',
    'enum', 'extern', 'false', 'fn', 'for', 'if', 'impl', 'in', 'let', 'loop',
    'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return', 'Self', 'self',
    'static', 'struct', 'super', 'trait', 'true', 'type', 'unsafe', 'use',
    'where', 'while',
  ]),
  go: new Set([
    'break', 'case', 'chan', 'const', 'continue', 'default', 'defer', 'else',
    'fallthrough', 'for', 'func', 'go', 'goto', 'if', 'import', 'interface',
    'map', 'package', 'range', 'return', 'select', 'struct', 'switch', 'type',
    'var',
  ]),
  bash: new Set([
    'case', 'do', 'done', 'elif', 'else', 'esac', 'fi', 'for', 'function',
    'if', 'in', 'local', 'then', 'until', 'while',
  ]),
  css: new Set([
    'important', 'inherit', 'initial', 'unset', 'from', 'to',
  ]),
};

const LANGUAGE_ALIASES: Record<string, string> = {
  js: 'javascript',
  jsx: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  py: 'python',
  rs: 'rust',
  golang: 'go',
  sh: 'bash',
  shell: 'bash',
  html: 'html',
  xml: 'html',
  json: 'json',
  yaml: 'yaml',
  yml: 'yaml',
};

const normalizeLanguage = (language: string): string => {
  const normalized = language.trim().toLowerCase();
  return LANGUAGE_ALIASES[normalized] ?? normalized;
};

const getTokenType = (token: string, language: string): NativeTokenType => {
  if (/^\s+$/.test(token)) return 'plain';
  if (/^(\/\/|#|\/\*)/.test(token)) return 'comment';
  if (/^(['"`])[\s\S]*\1$/.test(token)) return 'string';
  if (/^\d+(?:\.\d+)?$/.test(token)) return 'number';
  if (/^<\/?[A-Za-z][\w:-]*/.test(token)) return 'tag';
  if (/^[A-Za-z_$][\w$-]*(?=\s*:)/.test(token)) return 'property';
  if (/^[{}()[\].,;:+\-*/%=!<>|&?]+$/.test(token)) return 'operator';

  if (language === 'html' && /^[A-Za-z][\w:-]*$/.test(token)) return 'property';
  if ((language === 'json' || language === 'yaml') && /^[A-Za-z_$][\w$-]*$/.test(token)) {
    return 'property';
  }

  if (LANGUAGE_KEYWORDS[language]?.has(token)) return 'keyword';

  return 'plain';
};

const tokenizeNativeCode = (value: string, language: string): NativeToken[] => {
  const normalizedLanguage = normalizeLanguage(language);
  const matches = value.match(NATIVE_TOKEN_PATTERN) ?? [value || ''];

  return matches.map((token) => ({
    value: token,
    type: getTokenType(token, normalizedLanguage),
  }));
};

// ─── Component Props ───────────────────────────────────────────────────

interface MonacoEditorProps {
  /** Initial code content */
  initialValue?: string;
  /** Programming language for syntax highlighting */
  language?: string;
  /** Editor theme: 'vs', 'vs-dark', 'hc-black' */
  theme?: string;
  /** Callback when content changes */
  onChange?: (value: string) => void;
  /** Callback when editor is fully initialized */
  onReady?: () => void;
  /** Custom styles for the container */
  style?: StyleProp<ViewStyle>;
  /** Additional Monaco editor options */
  options?: Record<string, unknown>;
}

// ─── Imperative Handle (exposed via ref) ───────────────────────────────

export interface MonacoEditorRef {
  /** Set editor content programmatically */
  setValue: (value: string) => void;
  /** Request current value (response comes via internal handler) */
  getValue: () => void;
  /** Change syntax highlighting language */
  setLanguage: (language: string) => void;
  /** Change editor theme */
  setTheme: (theme: string) => void;
  /** Insert text at cursor position */
  insertText: (text: string) => void;
}

// ─── Component ─────────────────────────────────────────────────────────

const MonacoEditor = forwardRef<MonacoEditorRef, MonacoEditorProps>((
{
  initialValue = '',
  language = 'javascript',
  theme = 'vs-dark',
  onChange,
  onReady,
  style,
  options = {}
}, ref) => {
  const webViewRef = useRef<WebView>(null);
  const textInputRef = useRef<TextInput>(null);
  const isReadyRef = useRef<boolean>(false);
  const [source, setSource] = useState<{ uri: string } | null>(null);
  const [nativeValue, setNativeValue] = useState(initialValue);
  const [nativeSelection, setNativeSelection] = useState({ start: 0, end: 0 });
  const [nativeScrollY, setNativeScrollY] = useState(0);
  const useNativeTextEditor = Platform.OS !== 'web';
  const nativeTokens = useMemo(
    () => tokenizeNativeCode(nativeValue, language),
    [language, nativeValue],
  );

  const updateNativeValue = useCallback((value: string): void => {
    setNativeValue(value);
    onChange?.(value);
  }, [onChange]);

  // Get the local HTML file URI
  const getHtmlUri = async (): Promise<string> => {
    const asset = Asset.fromModule(require('../../assets/monaco/index.html'));
    await asset.downloadAsync();
    
    if (!asset.localUri) {
      throw new Error('Failed to load Monaco editor HTML asset');
    }
    
    return asset.localUri;
  };

  // Send message to WebView
  const sendMessage = useCallback(<T extends ReactNativeMessage>(message: T): void => {
    if (webViewRef.current && isReadyRef.current) {
      const serialized = JSON.stringify(message);
      webViewRef.current.injectJavaScript(`
        window.postMessage(${JSON.stringify(serialized)}, '*');
        true;
      `);
    }
  }, []);

  // Expose imperative methods via ref
  useImperativeHandle(ref, () => ({
    setValue: (value: string) => {
      if (useNativeTextEditor) {
        updateNativeValue(value);
        return;
      }

      sendMessage({ type: 'set-value', value });
    },
    getValue: () => {
      if (useNativeTextEditor) {
        console.log('Current editor value:', nativeValue);
        return;
      }

      sendMessage({ type: 'get-value' });
    },
    setLanguage: (lang: string) => {
      if (!useNativeTextEditor) {
        sendMessage({ type: 'set-language', language: lang });
      }
    },
    setTheme: (newTheme: string) => {
      if (!useNativeTextEditor) {
        sendMessage({ type: 'set-theme', theme: newTheme });
      }
    },
    insertText: (text: string) => {
      if (useNativeTextEditor) {
        const before = nativeValue.slice(0, nativeSelection.start);
        const after = nativeValue.slice(nativeSelection.end);
        const nextValue = `${before}${text}${after}`;
        const cursor = nativeSelection.start + text.length;

        updateNativeValue(nextValue);
        setNativeSelection({ start: cursor, end: cursor });
        textInputRef.current?.focus();
        return;
      }

      sendMessage({ type: 'insert-text', text });
    },
  }), [
    nativeSelection.end,
    nativeSelection.start,
    nativeValue,
    sendMessage,
    updateNativeValue,
    useNativeTextEditor,
  ]);

  // Handle messages from WebView
  const handleMessage = useCallback((event: WebViewMessageEvent): void => {
    try {
      const message = JSON.parse(event.nativeEvent.data) as WebViewMessage;
      
      switch (message.type) {
        case 'editor-ready': {
          isReadyRef.current = true;
          
          // Apply initial configuration
          if (initialValue) {
            sendMessage({ type: 'set-value', value: initialValue });
          }
          if (language !== 'javascript') {
            sendMessage({ type: 'set-language', language });
          }
          if (theme !== 'vs-dark') {
            sendMessage({ type: 'set-theme', theme });
          }
          
          onReady?.();
          break;
        }
        
        case 'content-change': {
          onChange?.(message.value);
          break;
        }
        
        case 'current-value': {
          // Handle getValue response — expose via a callback prop if needed
          console.log('Current editor value:', message.value);
          break;
        }
      }
    } catch (error) {
      console.error('Error handling WebView message:', error);
    }
  }, [initialValue, language, theme, onChange, onReady, sendMessage]);

  // Load HTML source on mount
  useEffect(() => {
    if (useNativeTextEditor) {
      return;
    }

    getHtmlUri()
      .then(uri => setSource({ uri }))
      .catch(err => console.error('Failed to load Monaco HTML:', err));
  }, [useNativeTextEditor]);

  useEffect(() => {
    if (useNativeTextEditor) {
      setNativeValue(initialValue);
    }
  }, [initialValue, useNativeTextEditor]);

  useEffect(() => {
    if (useNativeTextEditor) {
      onReady?.();
    }
  }, [onReady, useNativeTextEditor]);

  if (useNativeTextEditor) {
    return (
      <View style={[styles.container, style]}>
        <View pointerEvents="none" style={styles.highlightViewport}>
          <Text
            style={[
              styles.highlightText,
              { transform: [{ translateY: -nativeScrollY }] },
            ]}
          >
            {nativeTokens.map((token, index) => (
              <Text key={`${index}-${token.type}`} style={syntaxStyles[token.type]}>
                {token.value}
              </Text>
            ))}
          </Text>
        </View>
        <TextInput
          ref={textInputRef}
          value={nativeValue}
          onChangeText={updateNativeValue}
          onSelectionChange={(
            event: NativeSyntheticEvent<TextInputSelectionChangeEventData>,
          ) => setNativeSelection(event.nativeEvent.selection)}
          onScroll={(
            event: NativeSyntheticEvent<TextInputScrollEventData>,
          ) => setNativeScrollY(event.nativeEvent.contentOffset.y)}
          style={styles.nativeInput}
          multiline
          scrollEnabled
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          keyboardType="default"
          textAlignVertical="top"
          selection={nativeSelection}
          selectionColor="#7C5CFF"
          cursorColor="#7C5CFF"
        />
      </View>
    );
  }

  if (!source) {
    return <View style={[styles.container, style]} />;
  }

  return (
    <View style={[styles.container, style]}>
      <WebView
        ref={webViewRef}
        source={source}
        onMessage={handleMessage}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowFileAccess={true}
        allowUniversalAccessFromFileURLs={true}
        mixedContentMode="always"
        style={styles.webview}
        // ─── FIX: Android touch interception ──────────────────────────
        // Without nestedScrollEnabled, the parent ScrollView grabs every
        // touch before the WebView sees it, so Monaco gets no pointer
        // events and the editor appears frozen / read-only.
        nestedScrollEnabled={true}
        // Prevent the WebView's internal scroll from fighting the touch
        // bridge we installed inside the HTML.
        scrollEnabled={false}
        // Mark this native view as a focus target so Android's IME
        // (on-screen keyboard) can attach when the user taps the editor.
        focusable={true}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.error('WebView error:', nativeEvent);
        }}
      />
    </View>
  );
});

MonacoEditor.displayName = 'MonacoEditor';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    overflow: 'hidden',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  highlightViewport: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  highlightText: {
    color: '#d4d4d4',
    fontFamily: Platform.select({
      ios: 'Menlo',
      android: 'monospace',
      default: 'monospace',
    }),
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  nativeInput: {
    flex: 1,
    color: 'rgba(212, 212, 212, 0.01)',
    backgroundColor: 'transparent',
    fontFamily: Platform.select({
      ios: 'Menlo',
      android: 'monospace',
      default: 'monospace',
    }),
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});

const syntaxStyles = StyleSheet.create<Record<NativeTokenType, { color: string }>>({
  comment: {
    color: '#6A9955',
  },
  keyword: {
    color: '#C586C0',
  },
  string: {
    color: '#CE9178',
  },
  number: {
    color: '#B5CEA8',
  },
  tag: {
    color: '#569CD6',
  },
  property: {
    color: '#9CDCFE',
  },
  operator: {
    color: '#D4D4D4',
  },
  plain: {
    color: '#D4D4D4',
  },
});

export default MonacoEditor;
