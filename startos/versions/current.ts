import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.2.0:1',
  releaseNotes: {
    en_US: `Automatically reload cookie when bitcoind refresh it`,
    es_ES: `La cookie se recarga automáticamente cuando bitcoind la renueva.`,
    de_DE: `Das Cookie wird automatisch neu geladen, sobald bitcoind es erneuert.`,
    pl_PL: `Plik cookie jest automatycznie wczytywany ponownie, gdy bitcoind go odświeży.`,
    fr_FR: `Le cookie est automatiquement rechargé lorsque bitcoind le renouvelle.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
