/**
 * Session-cookie-name card: shows the effective cookie name, its deployment
 * default (dsh_auth_<listenPort>) and the panel override editor.
 *
 * Browsers scope cookies by host, not port, so two gateways on one hostname
 * (e.g. as:3080 and as:3081) would otherwise overwrite each other's session
 * cookie. A distinct name per instance isolates them. The container owns the
 * request (POST /login-api/cookie-name); this file is presentational only.
 */

import { Button, Icon, Pill } from './ui.jsx'
import { CARD, CARD_HEAD, CARD_TITLE, DESC, INPUT, T, focusProps } from './styles.js'

export function CookieNameCard({
  t, name, defaultName, source, draft, saving, hint,
  onDraftChange, onSave, onReset,
}) {
  const trimmed = draft.trim()
  return (
    <div style={CARD}>
      <div style={CARD_HEAD}>
        <Icon name="lock" size={16} color={T.textSecondary} />
        <span style={CARD_TITLE}>{t('cookieName.title')}</span>
        <Pill tone={source === 'panel' ? 'success' : 'neutral'}>
          {source === 'panel' ? t('cookieName.pill.panel') : t('cookieName.pill.default')}
        </Pill>
      </div>
      <p style={DESC}>{t('cookieName.desc')}</p>
      <p style={{ margin: '0 0 10px', fontSize: '12px', lineHeight: '18px', color: T.textTertiary }}>
        {t('cookieName.current', { name })}
        {' · '}
        {t('cookieName.default', { name: defaultName })}
        {' · '}
        {source === 'panel' ? t('cookieName.source.panel') : t('cookieName.source.deployment')}
      </p>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        <input
          type="text"
          aria-label={t('cookieName.title')}
          placeholder={t('cookieName.placeholder', { name: defaultName })}
          value={draft}
          disabled={saving}
          onChange={(e) => onDraftChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !saving && trimmed !== '' && trimmed !== name) onSave()
          }}
          style={{ ...INPUT, flex: '1 1 180px', maxWidth: '260px', fontFamily: T.fontCode, fontSize: '13px' }}
          {...focusProps}
        />
        <Button variant="primary" onClick={onSave} disabled={
          saving || trimmed === '' || trimmed === name
        }>
          {saving ? t('cookieName.edit.saving') : t('cookieName.edit.save')}
        </Button>
        {source === 'panel' && (
          <Button variant="outline" onClick={onReset} disabled={saving}>
            {t('cookieName.edit.reset')}
          </Button>
        )}
        {hint !== null && (
          <span style={{ fontSize: '12px', lineHeight: '18px',
            color: hint.tone === 'warn' ? T.danger : T.textSecondary }}>
            {hint.text}
          </span>
        )}
      </div>
    </div>
  )
}
