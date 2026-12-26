# EdgeLetter no App Store Connect: as respostas

App `blog.edgeletter`, pasta `mobile`. Tirado do código (`mobile/`, `src/` e a política em `src/pages/x-platform/privacy.astro`) e do `store/play-console.md`, para as duas lojas dizerem a mesma coisa. Rótulo em inglês com o rótulo em português entre parênteses (a Apple muda rótulos às vezes: na dúvida, vá pela posição).

## "Unable to Add for Review": o que resolver, onde

Marque na ordem. Cada linha leva à seção com o texto pronto.

| ✓ | Erro (literal) | Onde clicar | O que pôr |
|---|---|---|---|
| ☐ | "You must respond to the required age ratings questions" | **General → App Information** (Informações do app) → **Age Rating** → *Set Up Age Rating* / *Edit* | tabela da seção 2.3 → **Save** |
| ☐ | "You must set up Content Rights Information in App Information" | **App Information** → **Content Rights** (Direitos de conteúdo) → *Set Up Content Rights Information* | "Does your app contain, show, or access third-party content?" → **No** → Done → **Save** |
| ☐ | "Before you can submit this app for review, an Admin must provide information about the app's privacy practices in the App Privacy section" | **Trust & Safety → App Privacy** (Privacidade do app) → *Get Started* (Admin ou Account Holder) | coleta **Yes**; os 6 tipos da seção 3, todos **App Functionality**, **linked = Yes**, **tracking = No** → **Publish** (salvar não basta) |
| ☐ | "You must select a primary category" | **App Information** → **Category** (Categoria) | Primary **Productivity (Produtividade)**, Secondary **News (Notícias)** → **Save** |
| ☐ | "You must enter a Privacy Policy URL in App Privacy" | **App Privacy** → **Privacy Policy** → *Edit* | `https://edgeletter.blog/privacy` (Inglês (EUA)); `https://edgeletter.blog/privacy` (Português (Brasil)) → Save |
| ☐ | Description / Keywords / Support URL obrigatórios | **iOS App → 1.0 Prepare for Submission** (Preparar para envio); renomeie a versão para **1.3.0**, a do build; uma vez por idioma (seletor no alto da página) | textos da seção 5.1; Copyright `2026 RUBRION TECH LTDA` → **Save** |
| ☐ | (aviso) "Security Assessment Required for China Mainland Distribution" e "AIGC Services Declaration Required for China Mainland Distribution" | **Pricing and Availability** (Preço e disponibilidade) → **Availability** → *Edit* | tirar **China mainland**. Sem ela, os avisos de **App Compliance** são só informação. Não preencha |
| ☐ | (fora da lista, mas exigido) Build | versão → **Build** → **+** (Add Build) | o build do Codemagic/TestFlight `1.3.0 (N)`; export compliance já respondido pelo Info.plist |
| ☐ | (fora da lista) Screenshots | versão → **Previews and Screenshots**, uma aba por tamanho | `store/ios/`: iPhone 6.3", iPhone 6.9" e iPad 13" (seção 5.1), na ordem dos números; repetir em cada idioma |
| ☐ | (fora da lista) App Review Information | versão, rolar até **App Review Information** | seção 5.2 |
| ☐ | (fora da lista) Version Release | versão, fim da página → **App Store Version Release** | **Automatically release this version** |
| ☐ | (fora da lista) Price | **Pricing and Availability** → **Price Schedule** → *Add Pricing* | **Free** (0,00) |
| ☐ | Enviar | versão → **Save** → **Add for Review** → painel **Review Submission** → **Submit for Review** | "Add for Review" só junta a versão num rascunho; nada vai para a Apple até o **Submit for Review** |

## 0. Situação

| Item | Situação |
|---|---|
| Conta de revisão | ✓ o código entra em produção (testado em 26/12/2026); publicação *Field Notes* com posts, inscritos e estatísticas |
| Deploy do web | ☐ **antes da revisão**: editor em uma coluna no iPad (hoje o texto fica espremido), página de suporte, política citando os dois apps |
| Excluir conta no app | ✓ menu → Account → Delete my account |
| Política de privacidade | ✓ `https://edgeletter.blog/privacy` (200) |
| Suporte | `https://edgeletter.blog/support`: 200 só depois do deploy |
| Capturas iOS | ✓ `store/ios/`: iPhone 6.3", 6.9" e iPad 13", RGB. Da conta de revisão; as do editor no iPad já mostram o layout que o deploy traz |
| Info.plist | ✓ câmera, fotos, microfone; `ITSAppUsesNonExemptEncryption = false`; iPhone + iPad |
| Test Information | ☐ seção 6, antes do primeiro build |

## 1. New App (Novo app): Apps → +

O bundle id aparece na lista depois que o `store-secrets apply` (repo `rubrion/.github`) o registra na conta da Apple. À mão: developer.apple.com → Certificates, Identifiers & Profiles → Identifiers → **+** → App IDs → App → *Explicit* `blog.edgeletter`, sem capabilities.

| Campo | Resposta | O que é |
|---|---|---|
| Platforms (Plataformas) | iOS | vale para iPhone e iPad |
| Name (Nome) | `EdgeLetter` (10/30) | nome na loja, único na App Store inteira. Se já existir, a Apple recusa: use `EdgeLetter: newsletters` (23/30) |
| Primary Language (Idioma principal) | English (U.S.) | vale nos países sem tradução própria |
| Bundle ID (ID do pacote) | `blog.edgeletter` | não muda depois do primeiro build |
| SKU | `edgeletter-ios` | código interno, só você vê; não muda depois |
| User Access (Acesso de usuário) | Full Access (Acesso total) | todos os usuários da conta da Apple veem o app; *Limited* serve para esconder de alguém |

Na tela do celular o nome é `EdgeLetter` (`CFBundleDisplayName`).

## 2. App Information (Informações do app)

### 2.1 Localizable Information

Idioma principal Inglês (EUA). Para o outro: seletor de idioma no alto da página → *Add Language* → Português (Brasil).

| Idioma | Campo | Resposta | Limite |
|---|---|---|---|
| Inglês (EUA) | Name (Nome) | `EdgeLetter` | 10/30 |
| Inglês (EUA) | Subtitle (Subtítulo) | `Write and send newsletters` | 26/30 |
| Português (Brasil) | Name (Nome) | `EdgeLetter` | 10/30 |
| Português (Brasil) | Subtitle (Subtítulo) | `Escreva e envie newsletters` | 27/30 |

### 2.2 General Information

| Campo | Resposta |
|---|---|
| Category → Primary (Categoria principal) | **Productivity (Produtividade)** |
| Category → Secondary (Secundária) | **News (Notícias)** |
| Content Rights (Direitos de conteúdo) | "Does your app contain, show, or access third-party content?" **No**. O app mostra só o que a própria pessoa escreve e os inscritos dela |
| License Agreement (Contrato de licença) | Apple's Standard License Agreement (não mexer) |
| Digital Services Act (UE) | para distribuir na União Europeia é preciso declarar. A RUBRION TECH LTDA é empresa, então **trader**: endereço, telefone e e-mail ficam públicos nas lojas da UE. **Você decide**: declarar, ou deixar a UE fora da disponibilidade por enquanto |

### 2.3 Age Rating (Classificação etária): questionário atual

App Information → Age Rating → *Edit*. Responder tudo e **Save**.

| Seção | Pergunta | Resposta |
|---|---|---|
| In-App Controls | Parental Controls | **No** |
|  | Age Assurance | **No** |
| Capabilities | Unrestricted Web Access | **No**: só `app.edgeletter.blog` abre no app (`allowNavigation`); outros links vão para o Safari. ("Yes" leva a 16+) |
|  | User-Generated Content | **Yes**: os posts ficam públicos no site de cada publicação, que tem link de denúncia no rodapé. No app a pessoa só vê o próprio conteúdo |
|  | Social Media | **No** |
|  | Messaging and Chat | **No** |
|  | Shared Location | **No** |
|  | Advertising | **No** |
| Mature Themes | Profanity or Crude Humor | **None** |
|  | Horror/Fear Themes | **None** |
|  | Alcohol, Tobacco, or Drug Use or References | **None** |
|  | Dating and Relationships (inclui companheiro virtual) | **None** / **No** |
| Medical or Wellness | Medical or Treatment Information | **None** |
|  | Health or Wellness Topics | **No** |
| Sexuality or Nudity | Mature or Suggestive Themes | **None** |
|  | Sexual Content or Nudity | **None** |
|  | Graphic Sexual Content and Nudity | **None** |
| Violence | Cartoon or Fantasy Violence | **None** |
|  | Realistic Violence | **None** |
|  | Prolonged Graphic or Sadistic Realistic Violence | **None** |
|  | Guns or Other Weapons | **None** |
| Chance-Based Activities | Simulated Gambling | **None** |
|  | Gambling | **No** |
|  | Contests | **None** |
|  | Loot Boxes | **No** |
| Additional | Age Rating Override | não usar |
| | Age Suitability URL | vazio |
| | Made for Kids | **No** |

O questionário não tem pergunta própria sobre IA: ela só entra em "Dating and Relationships" (companheiro virtual) e "Messaging and Chat". A nota final é calculada pela Apple ao salvar (no Brasil aparece a equivalente).

## 3. App Privacy (Privacidade do app)

Trust & Safety → App Privacy. Só Admin ou Account Holder publica.

### 3.1 Privacy Policy

| Campo | Resposta |
|---|---|
| Privacy Policy URL (Inglês (EUA)) | `https://edgeletter.blog/privacy` |
| Privacy Policy URL (Português (Brasil)) | `https://edgeletter.blog/privacy` |
| User Privacy Choices URL (Inglês (EUA)) (opcional) | `https://app.edgeletter.blog/delete-account` |
| User Privacy Choices URL (Português (Brasil)) (opcional) | `https://app.edgeletter.blog/delete-account` |

### 3.2 Data Collection → Get Started

"Do you or your third-party partners collect data from this app?" **Yes, we collect data from this app**. A Apple não tem a exceção de "prestador de serviço" da Play: hospedagem, e-mail e IA contam como coleta sua.

Marque estes tipos e **Save**:

| Tipo (grupo → tipo) | Por quê |
|---|---|
| Contact Info → **Name** | opcional: só de quem criou a conta com o Google no site |
| Contact Info → **Email Address** | login e avisos; e os e-mails dos inscritos que a pessoa importa |
| User Content → **Photos or Videos** | imagens dos posts e da capa |
| User Content → **Other User Content** | posts, publicações, lista de inscritos |
| Identifiers → **User ID** | id da conta |
| Diagnostics → **Other Diagnostic Data** | registros de acesso (IP e navegador), por poucos dias |

Não marcar: Phone Number, Location, Contacts (a agenda do aparelho não é lida; a lista de inscritos é um arquivo que a pessoa envia), Audio Data, Search/Browsing History, Device ID, Purchases (o plano Pro é só no site), Financial Info, Health, Sensitive Info, Usage Data, Crash Data. Sem SDK de análise, anúncios ou falhas.

Depois, para **cada** tipo (*Set Up*):

| Pergunta | Resposta |
|---|---|
| How is this data used? (purposes) | só **App Functionality** |
| Is this data linked to the user's identity? | **Yes** |
| Do you or your third-party partners use this data for tracking? | **No** |

Por fim **Publish** (canto superior direito). Na loja aparece "Data Linked to You"; nada em "Data Used to Track You". Sem App Tracking Transparency.

## 4. Pricing and Availability (Preço e disponibilidade)

| Campo | Resposta |
|---|---|
| Price Schedule → Base Country | United States |
| Price | **Free** (0,00) |
| Availability (Disponibilidade) | todos os países, **menos China mainland** (e menos a União Europeia, se você não quiser declarar *trader*, seção 2.2) |
| Pre-Orders | No |
| App Distribution Methods | Public |
| iPhone and iPad Apps on Apple Silicon Macs | **desmarcar** (no Mac, o site) |
| Apple Vision Pro | **desmarcar** (nunca testado) |
| Tax Category | padrão |

**App Compliance (China).** Os avisos pedem documentos chineses (avaliação de segurança e registro de serviço de IA generativa na CAC). Com a China fora da disponibilidade eles não bloqueiam o "Add for Review". Não preencha.

## 5. Versão 1.3.0 (iOS App → Prepare for Submission)

### 5.1 Textos e imagens

**Previews and Screenshots** (de `mobile/`), uma vez por idioma:

- iPhone with Dynamic Island (medium display), 6.3": `<idioma>-iphone-63-1-overview.png`, `…-2-editor`, `…-3-posts`, `…-4-stats` (1206×2622)
- iPhone 6.9" Display (large): `<idioma>-iphone-69-1-overview.png`, `…-2-editor`, `…-3-posts`, `…-4-stats` (1320×2868)
- iPad 13" Display: `<idioma>-ipad-13-1-overview.png`, `…-2-editor`, `…-3-posts`, `…-4-stats` (2064×2752)
- Creative assets (opcionais; aparecem do iOS 27 em diante): **Product page header** `<idioma>-cabecalho-3840x1646.png` e **Search results** `<idioma>-busca-3840x2560.png`. Dá para enviar pela **Asset Library**, sem versão nova; confira o corte no Preview
- `<idioma>` é `pt` ou `en`. Tamanhos menores herdam desses. Sem vídeo de prévia. As imagens 1080×1920 da Play não servem para a Apple.

#### Inglês (EUA)

**Promotional Text** (Texto promocional), 102/170. Muda a qualquer hora, sem nova versão:
```
Write an issue on your phone, publish it to your own site and email it to your subscribers in one tap.
```

**Description** (Descrição), 588/4000. Só muda com nova versão:
```
EdgeLetter is a quiet place to write a newsletter.

Write your posts, publish them to your own site and send them to your subscribers by email, all from your phone or tablet.

• A focused editor with images, headings and links
• Your own publication site at yourname.edgeletter.blog
• Email delivery to your subscribers when you publish
• Subscriber list with import and export
• Opens and clicks for every issue
• An AI review of your draft, when you ask for one
• Invite editors to write with you
• English and Portuguese

Sign in with the 6-digit code we email you. No password needed.
```

**Keywords** (Palavras-chave), 83 caracteres / 83 bytes (≤100). Sem as palavras do nome e do subtítulo, que a Apple já indexa:
```
blog,email,writer,publish,subscribers,editor,author,post,journal,essay,mailing,list
```

#### Português (Brasil)

**Promotional Text** (Texto promocional), 111/170. Muda a qualquer hora, sem nova versão:
```
Escreva uma edição no celular, publique no seu próprio site e envie por e-mail aos seus inscritos com um toque.
```

**Description** (Descrição), 593/4000. Só muda com nova versão:
```
EdgeLetter é um lugar tranquilo para escrever uma newsletter.

Escreva seus posts, publique no seu próprio site e envie por e-mail para seus inscritos, tudo pelo celular ou tablet.

• Editor focado, com imagens, títulos e links
• Seu site de publicação em seunome.edgeletter.blog
• Envio por e-mail para os inscritos ao publicar
• Lista de inscritos com importação e exportação
• Aberturas e cliques de cada edição
• Revisão do rascunho por IA, quando você pede
• Convide editores para escrever com você
• Português e inglês

Entre com o código de 6 dígitos que enviamos por e-mail. Sem senha.
```

**Keywords** (Palavras-chave), 93 caracteres / 98 bytes (≤100). Sem as palavras do nome e do subtítulo, que a Apple já indexa:
```
blog,email,escritor,publicar,inscritos,editor,autor,texto,post,crônica,boletim,edição,redação
```

| Campo | Resposta |
|---|---|
| Support URL (URL de suporte), Inglês (EUA) | `https://edgeletter.blog/support` |
| Support URL (URL de suporte), Português (Brasil) | `https://edgeletter.blog/support` |
| Marketing URL (URL de marketing), Inglês (EUA) | `https://edgeletter.blog` |
| Marketing URL (URL de marketing), Português (Brasil) | `https://edgeletter.blog` |
| Version (Versão) | `1.3.0`: igual ao `version` de `mobile/package.json`. Se a página veio como "1.0", troque, senão o build não aparece para escolher |
| Copyright (Direitos autorais) | `2026 RUBRION TECH LTDA` |
| Routing App Coverage File | — |
| What's New in This Version | não aparece na primeira versão |

A mesma página abre no idioma do navegador. ⚠ A de suporte é nova (`src/pages/x-platform/support.astro`): publique o site antes de preencher.

**Build** → **+** (Add Build) → o build do Codemagic (`1.3.0`, o maior número) que terminou o processamento no TestFlight. Se o "+" não aparece: ainda está processando, ou a versão da página não bate com a do build.

### 5.2 App Review Information (Informações para revisão do app)

| Campo | Resposta |
|---|---|
| Sign-in required (Credenciais necessárias) | ✓ |
| User name | a saída de `! infisical secrets get REVIEW_EMAIL --plain --env=prod --path=/worker --projectId=<id do projeto Edgeletter>` |
| Password | a saída de `! infisical secrets get REVIEW_CODE --plain --env=prod --path=/worker --projectId=<id do projeto Edgeletter>`. É um código fixo, que não expira (o mesmo da Play) |
| Contact: First name, Last name, Phone, Email | **você decide**: alguém que atende durante a revisão; telefone com +55; e-mail `hello@rubrion.ai` ou o seu |
| Notes (Notas) | texto abaixo (1505/4000) |
| Attachment (Anexo) | nenhum |

```
EdgeLetter is a writing tool for newsletter authors: they write posts, publish them to their own site, email them to their subscribers and see opens and clicks. The app is in English or Portuguese, following the device language.

Sign in: there are no passwords. Users get a one-time code by email; this demo account accepts a fixed code that never expires.
1. Type the user name above in the email field and tap "Email me a sign-in link".
2. On the next screen, type the password above in "Sign-in code" and tap "Sign in".

The account owns a demo publication, "Field Notes". Please try:
- The menu (top right): Overview, Posts, Stats, Subscribers.
- Posts > "On slow mornings": the editor; "New post" starts a draft; "Image / video" adds a photo from the library or camera.
- "Review with AI" gives feedback on the draft. It runs only when tapped, on models hosted by Cloudflare, our hosting provider (named in the privacy policy).
Demo subscribers use example.com addresses and are suppressed, so publishing sends no real email.

User content: posts are public on each author's site. Every site has a report link in its footer and we take down what breaks our rules. The app shows only the author's own content.

The app sells nothing: no plan, price or payment screen is shown in it. An author who subscribed elsewhere keeps those features after sign-in.

Account deletion: menu > Account > Delete my account. Please don't complete it on this shared demo account, since it erases the demo publication.
```

### 5.3 App Store Version Release (Lançamento da versão)

**Automatically release this version** (o mesmo `AFTER_APPROVAL` que o pipeline usa depois). Phased Release só a partir da segunda versão.

### 5.4 Enviar

**Save** → **Add for Review** → painel **Review Submission** → **Submit for Review**. Status *Waiting for Review* → *In Review* → *Ready for Distribution*; costuma levar de 1 a 2 dias.

## 6. TestFlight → Test Information (Informações de teste)

App → aba **TestFlight** → **Test Information**. Uma vez só, **antes do primeiro build** do Codemagic: sem isso o build só chega aos testadores internos ("App is missing required Beta App Information").

| Campo | Resposta |
|---|---|
| Beta App Description (Inglês (EUA)) | `EdgeLetter is a place to write a newsletter: write posts, publish them to your own site, email them to your subscribers and see opens and clicks.` |
| Beta App Description (Português (Brasil)) | `EdgeLetter é um lugar para escrever uma newsletter: escreva posts, publique no seu site, envie por e-mail aos inscritos e veja aberturas e cliques.` |
| Feedback Email | `hello@rubrion.ai` |
| Marketing URL | `https://edgeletter.blog` |
| Privacy Policy URL | `https://edgeletter.blog/privacy` |
| Beta App Review Information | o mesmo contato da 5.2 |
| Sign-in required + User Name / Password | os mesmos da 5.2 |
| Review Notes | as mesmas notas da 5.2 |
| License Agreement | vazio |

"What to Test" de cada build vem de `store/whatsnew/{pt-BR,en-US}.txt` (texto neutro, sem citar plataforma).

## 7. Pipeline: primeira vez à mão, depois pelo Codemagic

- **Antes do primeiro build:** env group `edgeletter` no Codemagic com `APP_STORE_CONNECT_ISSUER_ID`, `APP_STORE_CONNECT_KEY_IDENTIFIER`, `APP_STORE_CONNECT_PRIVATE_KEY` e `CERTIFICATE_PRIVATE_KEY`. O `store-secrets apply` do repo `rubrion/.github` preenche e registra o bundle id. O app precisa existir no App Store Connect (seção 1).
- **Agora (versão 1.3.0):** no Codemagic, rode *EdgeLetter · iOS · TestFlight (IPA)* (branch `main`): vai para o TestFlight. O envio para revisão é à mão, nesta página: pela API a Apple recusa enquanto as páginas acima estiverem incompletas.
- **Depois:** o mesmo workflow roda sozinho em cada tag `app-v*` (criada pelo motor de versões em `main`): manda ao TestFlight, cria a versão na App Store, liga o build, envia para revisão e lança quando a Apple aprovar. "What's New" vai de `store/whatsnew/` a partir da segunda versão.
- Build iniciado à mão, em qualquer branch: só TestFlight.
- **Cuidado:** com a 1.3.0 em revisão, não crie tag `app-v*`: o `--cancel-previous-submissions` cancela o envio em andamento.
- Listagem, App Privacy, classificação e capturas continuam à mão. Promotional Text muda a qualquer hora; descrição, keywords e capturas, só com versão nova.

## 8. Riscos de revisão

| Diretriz | O que o app faz |
|---|---|
| 4.2 Funcionalidade mínima | editor de texto com câmera e fotos, tela offline; o site público e as publicações abrem no Safari. É o ponto mais fraco: se a Apple insistir, rascunho offline ou aviso de "edição enviada" são os próximos passos |
| 3.1.1 / 3.1.3(b) Compras | `EdgeLetterApp` no user agent: sem plano, preço ou link de upgrade; `/billing` volta ao início e a API responde 403. Quem assinou o Pro no site usa tudo |
| 1.2 Conteúdo de usuários | denúncia no rodapé de cada publicação (`/report`), contato na página de suporte |
| 5.1.2(i) Dados e IA de terceiros | a revisão por IA só roda quando a pessoa toca; a política nomeia a Cloudflare |
| 4.8 Login de terceiros | o botão do Google some no app; só código por e-mail |
| 5.1.1(v) Exclusão de conta | menu → Account → Delete my account |
| 2.1 Completude | publicação de demonstração completa; layout conferido no iPad 13" |
| Export compliance | `ITSAppUsesNonExemptEncryption = false` (só HTTPS) |

## 9. Capturas e imagens

De uma pasta com o Playwright (por exemplo `~/rubrion/estudapo`), com a conta de revisão, só leitura:

```
export REVIEW_EMAIL="$(infisical secrets get REVIEW_EMAIL --plain --env=prod --path=/worker --projectId=<id do projeto Edgeletter>)"
export REVIEW_PASS="$(infisical secrets get REVIEW_CODE --plain --env=prod --path=/worker --projectId=<id do projeto Edgeletter>)"
LANGUAGE=pt_BR node ~/rubrion/edgeletter/mobile/scripts/store-shots-ios.mjs
```

Cabeçalho e busca (iOS 27+): `store-creative.mjs`, a partir das capturas; logo e frase dentro das áreas seguras da Apple (1646×661 em (1097, 493) e 2168×1030 em (836, 765)). Rode de uma pasta com o Playwright instalado:

```
node ~/rubrion/edgeletter/mobile/scripts/store-creative.mjs
```

Confira sempre: `file mobile/store/ios/*.png` tem de dizer os tamanhos acima e **RGB** (nunca RGBA). O ícone da loja vem do build (`ios/App/App/Assets.xcassets/AppIcon.appiconset`, 1024×1024 RGB): nada a subir.
