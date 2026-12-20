# Python Quest

Jogo educacional em português para aprender Python, com 10 mundos, 300 questões autorais, história com NPCs, desafios de código, XP, moedas, conquistas e salvamento local.

## Executar como PWA

Sirva a pasta por HTTPS (ou localhost para desenvolvimento). Exemplo:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000`. Para instalar no Android via navegador, publique em HTTPS e use Chrome > menu > **Adicionar à tela inicial**.

## Python real

O interpretador Pyodide 0.27.7 é baixado durante a compilação Android e incluído em `android/app/src/main/assets/www/pyodide/`. O APK executa Python real totalmente offline, sem CDN. No PWA, quando a pasta `pyodide/` está presente, o runtime também é local; caso contrário, é carregado do CDN e os arquivos são armazenados pelo Service Worker para uso offline nas próximas aberturas.

Os chefes usam testes de comportamento em Python executado no Pyodide. Assim, soluções diferentes podem passar quando cumprem os requisitos observáveis. A execução ocorre no dispositivo; não envie código privado a um servidor.

## Android nativo (projeto WebView)

O diretório `android/` contém o projeto Android Studio que empacota os arquivos web em um aplicativo instalável. O armazenamento local fica no WebView e não exige login.

Para compilar localmente, abra `android/` no Android Studio com JDK 17 e Android SDK 35 e execute **Build > Build APK(s)**. O APK debug será gerado em:

`android/app/build/outputs/apk/debug/app-debug.apk`

Também há um workflow GitHub Actions em `.github/workflows/android-apk.yml`. Ao enviar o projeto ao GitHub, execute **Actions > Build Android APK > Run workflow**. O arquivo `app-debug.apk` será disponibilizado como artefato do workflow.

## Conteúdo

- 10 mundos do básico até orientação a objetos.
- 30 questões por mundo (300 no banco), com alternância de enigma e explicação.
- 10 desafios de programação com testes automáticos de comportamento.
- Diálogos de personagens para contextualizar a jornada.
- Progresso local, rascunhos, XP, moedas, conquistas e exportação/importação.

## Limitações conhecidas

- O APK incorpora o runtime Pyodide 0.27.7 e não depende de rede para executar Python. A compilação inicial precisa de internet para baixar os arquivos oficiais. No PWA, a primeira carga via CDN exige internet se a pasta `pyodide/` não for distribuída junto.
- O APK do workflow é de depuração, não assinado para publicação na Play Store.
- Os testes validam os requisitos pedagógicos definidos por mundo; não são um sistema geral de avaliação de qualquer programa Python.


### Runtime offline

- Runtime fixado: Pyodide `0.27.7` (mesma versão para JS, WASM, stdlib e lockfile).
- Arquivos: `pyodide.js`, `pyodide.asm.js`, `pyodide.asm.wasm`, `python_stdlib.zip` e `pyodide-lock.json`.
- Android: `preBuild` executa `downloadPyodide` e incorpora os arquivos ao APK em `assets/www/pyodide/`.
- PWA: a tarefa também copia os arquivos para `./pyodide/`; o Service Worker mantém os arquivos CDN em cache para visitas futuras se o PWA for publicado sem a pasta local.
- Nenhum código escrito pelo aluno é enviado para um backend. A execução ocorre no WebAssembly do próprio aparelho.
- A primeira compilação Android precisa de internet para obter o runtime oficial; o APK resultante não precisa de internet para executar Python.
