# Pesquisa, landing page pública para empresa fictícia de fogões

Data: 2026-05-04
Card: https://plane.okaminoryu.com/okami/projects/ca48c13c-184d-4f4d-9706-0c09107d2ff2/issues/cfcba6fa-4e6e-45b6-9d4e-72ce97e099df
Repo confirmado: https://github.com/fmatech/fogoes

## Objetivo da pesquisa
Definir um pacote inicial de referências e critérios para uma landing page pública simples, institucional e publicável em GitHub Pages para uma empresa fictícia de fogões.

## Fatos verificados
- O repositório `fmatech/fogoes` existe e responde com branch `main` via `git ls-remote` em 2026-05-04.
- O destino precisa ser público para uso com GitHub Pages, conforme contexto do grupo.

## Critérios de pesquisa
- Entrega rápida, baixa fricção de publicação.
- Estrutura institucional clara, com foco em confiança e catálogo-resumo.
- Visual compatível com eletrodomésticos, sem parecer template genérico demais.
- Stack simples o suficiente para execução rápida.

## Estrutura recomendada para a landing page
1. Hero com proposta de valor clara, CTA e imagem principal.
2. Bloco de diferenciais, por exemplo eficiência, durabilidade, assistência, design.
3. Linha de produtos em cards, mesmo sendo marca fictícia.
4. Bloco de confiança com números, garantia, cobertura ou depoimentos fictícios claramente apresentados como peça de marca.
5. Seção institucional curta sobre a empresa.
6. CTA final e rodapé com contatos e links.

## Recomendação de stack
### Opção recomendada
- HTML, CSS e JavaScript leves ou framework estático mínimo.
- Motivo: reduz atrito para publicar no GitHub Pages e acelera a primeira versão.

### Alternativa aceitável
- Astro com geração estática.
- Motivo: mantém simplicidade, melhora componentização e continua amigável para Pages.

### Evitar na primeira versão
- SPA pesada ou stack com build complexa sem necessidade.
- Motivo: aumenta tempo de setup e risco operacional para uma landing page simples.

## Referências visuais e de conteúdo
- Priorizar estética limpa, industrial e doméstica ao mesmo tempo.
- Paleta neutra com uma cor de destaque quente funciona melhor para fogões do que linguagem excessivamente fria.
- Imagens devem mostrar produto em contexto de cozinha real, não só packshot solto.
- Copy deve enfatizar confiança, praticidade, eficiência e durabilidade.

## Riscos e cuidados
- Marca fictícia pode soar genérica se faltar proposta de valor e linha visual coerente.
- Se usar depoimentos, selos ou números, manter consistência narrativa para não parecer mock desleixado.
- Se houver catálogo-resumo, evitar excesso de modelos; poucos itens bem apresentados parecem mais plausíveis.

## Handoff para execução
- Criar landing page estática first.
- Definir nome da marca, 3 a 4 modelos fictícios e 4 diferenciais principais antes do layout final.
- Validar cedo a estratégia de deploy no GitHub Pages.
- Se Astride entrar depois, vale refinar referências visuais e hierarquia de interface a partir desta base.
