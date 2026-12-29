# @ares/datasource-cli

Command Line Interface per lo scaffolding di componenti per i DataSource. Consente la generazione rapida di template base per i settings di `DataSource` e `DataSourceQuery`.

## Modalità d'uso

La CLI può essere eseguita in due modalità:
1. **Interattiva**: Lanciando il comando senza argomenti, un wizard richiederà tutti i parametri necessari.
2. **Non-interattiva**: Passando gli argomenti direttamente da riga di comando (utile per script CI/CD o automazioni).

### Esecuzione

All'interno del workspace monorepo:
```bash
yarn workspace @ares/datasource-cli start
# oppure direttamente tramite node
node data/datasourceCli/bin/ares-datasource.js
```

## Opzioni CLI

| Opzione | Descrizione | Contesto |
|---------|-------------|----------|
| `--type <tipo>` | Tipo di file da generare (`datasource` o `query`). | Entrambi |
| `--name <nome>` | Nome identificativo del datasource o della query. | Entrambi |
| `--outDir <dir>` | Directory di output per il file generato. | Entrambi |
| `--driver <driver>` | Nome del driver (es. `mysql`, `postgres`, `file`). | Solo `datasource` |
| `--connection <conn>` | Stringa o identificativo di configurazione della connessione. | Solo `query` |
| `--help` | Mostra il menu di aiuto. | Globale |

## Esempi

La directory `examples` contiene script pronti all'uso in formato Bash (`.sh`) e Batch (`.bat`) che illustrano l'invocazione della CLI in modalità non interattiva.
