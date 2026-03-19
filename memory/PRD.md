# PRD - VICON Engenharia de Impermeabilização

## Problema Original
Atue como Engenheiro de Software Full-stack e Arquiteto de Informação especialista em construção civil. Objective: Criar um site institucional de alta fidelidade para a VICON Engenharia de Impermeabilização. O site deve transmitir autoridade técnica, conformidade normativa e robustez. Content Source: Utilize estritamente os dados abaixo, extraídos do material oficial da empresa.

1. Estrutura de Navegação e Hero Section
Headline: Soluções em Impermeabilização de Estruturas de Concreto Armado.
Certificações (Badge): Empresa Certificada pelo Instituto Brasileiro de Impermeabilização | Registros no CREA-RS e CREA-SP.

2. Seção Institucional: Quem Somos
Definição: A VICON é uma empresa brasileira especializada no segmento de impermeabilização. Não somos apenas uma prestadora de serviços, somos uma empresa de soluções.
Missão: Utilizar recursos tecnológicos e econômicos para oferecer ao cliente a verdadeira solução para o problema, superando expectativas com eficiência e durabilidade.
Equipe: Funcionários tecnicamente capacitados e experientes para garantir tranquilidade, confiança e segurança na obra.

3. Seção Técnica: A Importância do Projeto (Why Vicon?)
Compliance: Todos os projetos seguem rigorosamente as normas da ABNT NBR 9575/10 (Impermeabilização - Seleção e Projeto).
Justificativas: A NBR 9575/2003 exige o projeto para garantir a durabilidade da edificação; falhas patológicas ocorrem por falhas de projeto; evita retrabalhos; facilita execução e fiscalização; melhora interface com outros sistemas; garante escolha do sistema apropriado.

4. Catálogo de Soluções e Tecnologias
Sistemas Flexíveis (argamassas, mantas, outros), Sistemas Rígidos e Aplicações Específicas e Acessórios.

5. Portfólio e Prova Social
Título: Quem Confia. Lista de clientes: Canopus, ABF Developments, EMCCAMP Residencial, Morana, MRV Engenharia, Melnick, Direcional, Gafisa, Construtora Sousa Araujo, McDonald's, Multiplan, Colégio Farroupilha, Encorp, Weatherford, Tenda, Auxiliadora Predial, Econ, Renner, Multitek Engenharia, Roque Chies Empreendimentos.

6. Diferenciais Competitivos
Realização e acompanhamento técnico de projetos. Equipe treinada e qualificada. Garantia integral de serviços e materiais. Cumprimento rigoroso dos prazos de entrega. Atendimento pleno às normas e legislações.

7. Rodapé e Contatos
Website: www.vicon.eng.br. Unidade Rio Grande do Sul: Rua Ernesto Alves, 137 - Floresta, Porto Alegre/RS - CEP 90220-190. Tel: (51) 3110.5688 / (51) 99762.1091. Unidade São Paulo: Av. Água Fria, 415 - Sala 168 - Santana, São Paulo/SP. Tel: (11) 4119.4898.

## Decisões de Arquitetura
- Frontend em React com React Router para múltiplas páginas (site institucional).
- Estilização com Tailwind CSS + classes customizadas para tipografia e identidade visual.
- Conteúdo estático sem dependência de backend (FastAPI e MongoDB não utilizados).
- Fontes: Barlow Condensed (títulos) e Manrope (corpo) conforme diretrizes.

## Implementado
- Navegação completa com rotas: Início, Quem Somos, Importância do Projeto, Sistemas e Aplicações, Quem Confia, Contato.
- Hero com headline e badges de certificação.
- Página Quem Somos com definição, missão e equipe.
- Página técnica com compliance ABNT NBR 9575/10 e bullets obrigatórios.
- Catálogo de Sistemas e Aplicações em 3 categorias.
- Portfólio “Quem Confia” com grid de clientes.
- Rodapé com diferenciais competitivos e contatos completos.
- Rebranding aplicado com logo oficial e paleta azul corporativa (primária e secundária).
- Seção Quem Confia com logotipos oficiais armazenados localmente e fallback em texto.
- Imagem institucional de Quem Somos atualizada com foto oficial da empresa.
- Seção Sistemas e Aplicações redesenhada com cards clean, ícones e micro-interações.
- Hero atualizado com background institucional e overlay em azul marinho para contraste.
- Nova página "Obras Realizadas" com portfólio por regiões (SP/RS) e cards com placeholders.
- CTA de conversão para projetos com modal de contato e envio simulado.
- Texto institucional de Quem Somos atualizado com histórico, localização e compliance.
- Hero de Obras Realizadas com gradiente institucional e textura hídrica sutil.
- Comportamento de scroll resetado ao trocar de rota (ScrollToTop).
- Logotipo atualizado e alinhado no header com novo asset.
- Header refatorado com estrutura flex e tipografia padronizada nos links.
- Header reconfigurado com gaiola fixa para logo e menu com space-x-8.
- Menu do header com gap-8 e links sem quebra (whitespace-nowrap).
- Atributos data-testid em todos os elementos críticos e interativos.

## Backlog Prioritário
- P0: Nenhum.
- P1: Substituir cards de clientes por logotipos oficiais (se/when disponíveis).
- P2: Adicionar mapa incorporado das unidades (se necessário).

## Próximas Tarefas
- Validar conteúdo com a equipe da VICON.
- Coletar assets oficiais (logos de clientes e fotos institucionais).
