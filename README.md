# Formation Mastra LBKE — AI SDK

Scripts de démonstration autour du **Vercel AI SDK** : génération structurée (stack picker), outils (météo, Tavily) et recherche web.

## Prérequis

- Node.js 20+
- Clés API [OpenRouter](https://openrouter.ai/) et [Tavily](https://tavily.com/) (pour la recherche)

## Installation

```bash
npm install
cp .env.example .env
# Renseigner OPENROUTER_API_KEY et TAVILY_API_KEY dans .env
```

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run ex` | Démo stack picker (sortie structurée JSON) |
| `npm run tools` | Démo streaming avec outils (météo + Tavily) |
| `npm run search` | Recherche web via Tavily |
| `npm run search:stop-on-tavily` | Arrêt dès l’appel Tavily |
| `npm run search:force-tavily` | Force l’outil Tavily |

## Structure

```
scripts/     # points d’entrée npm
src/core/    # config, schémas, prompts
src/demo/    # démos exécutables
src/llm/     # logique stack picker
src/tools/   # outils Tavily, météo
```
