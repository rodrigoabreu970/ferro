# RA Fitness

App web de treino e nutrição, em português, que mostra cada exercício em 3D com os músculos trabalhados em destaque.

**[Abrir a app](https://rodrigoabreu970.github.io/ferro/)** (dá para experimentar sem conta)

![Biblioteca de exercícios da RA Fitness, com demonstrações em 3D](imagem.jpg)

## O problema

Quem treina sem acompanhamento nem sempre sabe se está a executar bem um movimento ou que músculo está a trabalhar. A RA Fitness mostra as duas coisas em 3D e junta no mesmo sítio o plano de treino, os registos e a alimentação.

## Funcionalidades

- **Biblioteca:** 128 exercícios animados em 3D, com técnica, erros a evitar e filtros por músculo e equipamento
- **Treino:** planos conforme o objetivo, os dias e o material disponível, com registo de séries e histórico
- **Nutrição:** metas diárias, tabela de alimentos, receitas, água e peso corporal
- **Texto livre:** escreves "150 g de arroz e uma maçã" e a app encontra os alimentos na tabela
- **Conta opcional:** dados na nuvem ou só no teu browser
- **Instalável:** depois da primeira visita, a app abre sem internet

## Desafios técnicos

| Desafio | Solução |
|---|---|
| Animar 128 exercícios sem gravar uma animação para cada um | Cada movimento é descrito pela posição inicial e final. A cinemática inversa calcula os braços e as pernas pelo meio. |
| Mostrar o músculo que trabalha | O modelo está dividido em grupos musculares, que mudam de cor conforme o exercício. |
| Guardar dados pessoais de várias pessoas | A base de dados tem regras por linha (Row Level Security): cada utilizador só acede aos seus registos. |
| Funcionar com má ligação no ginásio | Um service worker guarda os ficheiros da app no aparelho. |

## Tecnologias

HTML, CSS e JavaScript sem framework, Three.js, Supabase (PostgreSQL e autenticação) e Service Worker.

| Pasta | Conteúdo |
|---|---|
| `app/` | Ecrãs de treino, nutrição e conta |
| `3d/` | Modelo do corpo, equipamento e movimentos |
| `dados/` | Exercícios e alimentos |
| `site/` | Início de sessão e sincronização |
| `vendor/` | Bibliotecas externas |

## Funcionalidades de IA (Beta)

> A versão Beta inclui um treinador com IA, criação de planos a partir de texto e análise de refeições. Estas funcionalidades dependem de uma API externa que ainda não está ativa na versão pública. Tudo o que está descrito acima funciona sem elas.

## Créditos

- **Anatomia:** BodyParts3D, © The Database Center for Life Science, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), com alterações
- **Valores nutricionais:** USDA National Nutrient Database for Standard Reference, versão 28

As metas e estimativas não substituem um profissional de saúde.

## Direitos

Projeto de [Rodrigo Abreu](https://github.com/rodrigoabreu970). Código publicado para consulta. Todos os direitos reservados, exceto nos componentes de terceiros, que mantêm as suas licenças.
