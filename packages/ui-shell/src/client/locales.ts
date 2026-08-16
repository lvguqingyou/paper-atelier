/** `shell` namespace dictionaries: frame controls (brand row, panel toggles). */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'frame.brand': 'DeepSeek',
  'frame.new-session': '新对话',
  'frame.new-session.label': '新建对话',
  'toggle.open': '展开侧边栏',
  'toggle.collapse': '收起侧边栏',
} satisfies Record<string, string>

/** The shell namespace key union. */
export type ShellKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'frame.brand': 'DeepSeek',
  'frame.new-session': 'New Chat',
  'frame.new-session.label': 'New chat',
  'toggle.open': 'Expand sidebar',
  'toggle.collapse': 'Collapse sidebar',
} satisfies Record<ShellKey, string>
