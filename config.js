// Rete dell'app: server pubblici e gratuiti (relay Nostr). Nessun account e nessun database da creare.
// Le partite viaggiano cifrate con CHIAVE: tutte le copie dell'app devono avere gli stessi GRUPPO e CHIAVE.
window.RETE = {
  rele: ["wss://nos.lol", "wss://relay.damus.io", "wss://relay.primal.net", "wss://nostr.mom", "wss://nostr.bitcoiner.social", "wss://relay.nostr.net"],
  gruppo: "8180fb3d4877f79d",
  chiave: "5072ae98859c796e6fddb54e8a07fe8b5a218732512cf478aa188d2ebcacf063"
};
// Indirizzo del sito dell'app, se c'e': entra negli inviti e tiene aggiornata l'app Android.
window.SITO = "";
// Codici di chi puo' togliere contenuti ed escludere giocatori (Info e account > Il mio codice).
window.AMMINISTRATORI = [];
