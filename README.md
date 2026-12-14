# Verso Hub

Site complementar ao Verso Studio 2.4.5. Os usuários podem criar e revisar letras sincronizadas, montar playlists ZIP e baixar packs publicados. A página não inclui gravações de terceiros. Os exemplos instrumentais são gerados no navegador.

## Teste local

Sirva a pasta do site via HTTP, por exemplo com `python -m http.server 8080`. Acesse http://localhost:8080. Abrir index.html diretamente permite montar packs, mas o worker da IA requer localhost ou HTTPS. A primeira transcrição baixa o modelo Whisper Small ou Base do Hugging Face e o runtime Transformers.js. O áudio é processado localmente. Um computador com pouca memória pode precisar do modelo Base. Revise palavras, entradas e silêncios antes de compartilhar.

## Publicação

No GitHub Pages, selecione a raiz da branch main como origem. Os arquivos estáticos funcionam sem compilação e sem chaves. Sem o serviço de autenticação e armazenamento, o site abre em modo local. O áudio em edição permanece na memória da aba. Baixe o ZIP antes de recarregar.

## Ativar a comunidade

1. Use um projeto Supabase dedicado. Execute supabase.sql uma vez no editor SQL. O script cria a tabela packs e o bucket privado verso-packs com regras de acesso por usuário. As publicações são acessíveis sem login. Apenas o proprietário pode excluir seus envios pelo site.
2. Em Authentication, configure a URL final do site, incluindo a pasta do repositório e a barra final, como Site URL e URL permitida para retorno. Ative Google como provedor. Configure o cliente OAuth Web no Google Cloud com o endereço de retorno fornecido pelo Supabase. Coloque o segredo do Google somente no painel do Supabase.
3. Em config.js preencha url e key com a URL do projeto e a chave pública publicável do Supabase. Nunca use uma chave service_role, senha ou segredo OAuth no repositório.
4. Confira o login e a exclusão de um pack de teste com duas contas antes de divulgar. Configure cotas, moderação de uploads, remoção de conteúdo e limites de armazenamento antes de abrir a publicação irrestrita. A versão atual não inclui verificação antivírus nem equipe de moderação.

## Packs

Use MP3, M4A ou WAV junto com letras LRC de mesmo nome na raiz do ZIP. O site aceita também .esverso, .lrc.json, .verso e capas JPG ou PNG. Até 100 músicas. Leitura web limitada a 120 MB compactados e 200 MB descompactados. A publicação limita cada ZIP a 50 MB. Use o botão Importar ZIP do Verso no Windows para ouvir. Os arquivos de áudio e os textos devem ter autorização para distribuição.

As bibliotecas vendorizadas incluem fflate e supabase-js. As licenças acompanham o código em vendor.

## Biblioteca e salas

A busca por Enter envia a consulta à Apple Music. Só nomes de faixas e artistas entram nos resultados. A prévia usa seu próprio áudio. A publicação de uma letra exige confirmação e envia texto sincronizado e estilo. Para distinguir versões ao vivo ou remixes, inclua a versão no título. Quem abriu o catálogo antes da publicação pode atualizar a página ou buscar diretamente no editor. O catálogo inicial carrega as 500 últimas publicações e mostra até 100 resultados por busca.

Salve packs no IndexedDB com Salvar neste dispositivo. Remover dados do navegador pode apagar coleções. Mantenha uma cópia ZIP. Estilos são guardados em localStorage. A análise do vídeo roda em 24 quadros e classifica tipografia com o modelo local typography.json.

As salas usam PeerJS e WebRTC. O criador transmite o player e a linha visível a até seis convidados pelo link. Uma conexão direta pode expor o endereço IP e falhar em redes restritas. Encerre a sala antes de abrir uma música privada.

## Cadastro por e-mail

Execute supabase.sql em projeto novo. O cadastro usa senha sem confirmação por e-mail. Não confie no endereço para comprovar identidade. Não há recuperação automática de senha. O nome de usuário é de exibição. Use e-mail e senha para entrar. Configure google:true em versoConfig apenas quando o provedor estiver ativo. Nunca coloque credenciais privadas no site.

## Verso 2.4.6

Minha conta abre #conta e Músicas do Brasil abre #catalogo dentro do WebView2. A sessão é separada do navegador. O arquivo brasil.json contém títulos e artistas obtidos na seleção Top Brasil e em consultas temáticas do iTunes Search para a loja brasileira em 14/12/2026. Os filtros representam a busca de origem e podem incluir músicas internacionais. A busca online consulta o catálogo por demanda.

No Supabase, limite cadastros e entradas e verificações de token a 5 por IP por 5 minutos. Configure 12 caracteres para senhas novas, senha atual na alteração e códigos de 8 dígitos por 600 segundos. A verificação TOTP é opcional. As políticas do banco exigem AAL2 para publicar e excluir em contas com fator verificado. Use um remetente autorizado e teste a entrega do SMTP antes de ativar a confirmação por e-mail.

### Preparação do e-mail do Verso

O cadastro atual funciona por senha. O site e o Studio 2.4.6 mostram o pedido de código quando o servidor exige confirmação. Quem fechar a tela pode tentar entrar com a mesma senha para retomar um cadastro pendente.

1. Conclua a validação do telefone na Brevo. Insira a chave SMTP apenas no formulário privado de SMTP do Supabase. Confira remetente verificado, login SMTP, servidor smtp-relay.brevo.com e porta 587.
2. Após salvar a conexão, abra Authentication → Emails → Confirm sign up. Use o assunto “Confirme seu cadastro no Verso” e cole o HTML de emails/confirmar.html. Mantenha o campo de token intacto.
3. Teste a entrega em uma caixa autorizada antes de exigir confirmação para os visitantes. Mantenha 8 dígitos e validade de 600 segundos para coincidir com a tela e a mensagem.
4. Ative Confirm email em Authentication → Sign In / Providers e valide o fluxo com uma nova conta de teste. Se houver falha de entrega, pause a ativação e confira os registros do provedor. Não inclua credenciais no repositório.

## Verso 2.4.7

As capas são carregadas da Apple Music por URL com link para a música. Use Enter para pesquisar além da seleção e Mais resultados online para avançar nas páginas disponíveis. Para pesquisar no Spotify, use o atalho da faixa ou digite na página Spotify. Links de open.spotify.com para álbum, playlist ou faixa carregam o player oficial ao abrir. A seleção de dispositivo, a fila, a transmissão e a criação de letras operam sobre arquivos do Verso.

O perfil privado usa uma miniatura JPEG quadrada de 200 px, com até 64 KiB já codificada. O banco aplica acesso por conta. O Hub aceita até 100 músicas na fila da sessão e pode compartilhar a saída via sala. A transmissão por link permite que qualquer pessoa que o receba escute a sala. A fila nativa do Studio é separada.

## Busca automática e audição pública

No Hub e no catálogo do Studio 2.4.7, a busca consulta Apple Music e a função Supabase verso-catalogo (Deezer) após uma pausa na digitação. Em Preferências é possível desligar a busca automática e apagar os recentes. As últimas 40 músicas abertas ficam no navegador ou no perfil local do WebView2, separadas por conta. O histórico não é uma publicação pública. Mais resultados online busca a próxima página disponível.

Ouvir abre o player oficial e permite ler uma letra já publicada sem enviar áudio. A duração liberada depende do provedor. A letra é apresentada separadamente com horários opcionais. O áudio externo permanece com o provedor. Para transcrever com IA, escolha uma gravação local. Na Comunidade, Ouvir pack carrega as faixas e letras do ZIP em memória na fila da sessão.
