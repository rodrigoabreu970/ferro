# Ferro

App web de treino e nutrição, em português. Mostra cada exercício em 3D, com os músculos trabalhados em destaque.

**[Abrir a app](https://rodrigoabreu970.github.io/ferro/)** (dá para experimentar sem conta)

![Biblioteca de exercícios da Ferro, com demonstrações em 3D](imagem.jpg)

## O que faz

- **Biblioteca:** 128 exercícios em 3D, com filtros por músculo, técnica e erros a evitar
- **Treino:** planos à medida do objetivo e do material disponível, registo de treinos e histórico
- **Nutrição:** metas diárias, tabela de alimentos, receitas, água e peso corporal
- **Conta:** os dados ficam na nuvem ou, sem conta, só no teu browser

## Como foi feito

| Parte | Tecnologia |
|---|---|
| Interface | HTML, CSS e JavaScript, sem framework |
| Demonstrações 3D | Three.js |
| Contas e base de dados | Supabase (PostgreSQL), com regras para cada utilizador só aceder aos seus dados |

### Organização do código

| Pasta | Conteúdo |
|---|---|
| `app/` | Ecrãs de treino, nutrição e conta |
| `3d/` | Modelo do corpo, equipamento e movimentos |
| `dados/` | Exercícios e alimentos |
| `site/` | Início de sessão e sincronização |
| `vendor/` | Bibliotecas externas |

Desenvolvido por [Rodrigo Abreu](https://github.com/rodrigoabreu970) com apoio de IA (Claude).

## Créditos

- **Anatomia:** BodyParts3D, © The Database Center for Life Science, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), com alterações
- **Valores nutricionais:** USDA National Nutrient Database for Standard Reference, versão 28

As metas e estimativas não substituem um profissional de saúde.

## Direitos

Código publicado para consulta. Todos os direitos reservados, exceto nos componentes de terceiros, que mantêm as suas licenças.
