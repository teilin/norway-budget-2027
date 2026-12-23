.PHONY: help install dev build preview data data-download og-image clean

GULBOK_URL := https://www.regjeringen.no/contentassets/43fd6566af3a4791ba826821d71468a1/2027_gulbok_datagrunnlag.xlsx
NBFIG_URL  := https://www.regjeringen.no/contentassets/fdb5389765e64c1b9d09eeec9d9bffc4/kap_3_nb_2027.xlsx

help: ## Show available targets
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  make %-14s %s\n", $$1, $$2}'

node_modules: package.json
	npm install
	@touch node_modules

install: node_modules ## Install npm dependencies

dev: node_modules ## Start dev server on http://localhost:5173
	npm run dev

build: node_modules ## Build the static site into dist/
	npm run build

preview: build ## Serve the built site on http://localhost:4173
	npm run preview

data-download: ## Download the official spreadsheets again
	mkdir -p data-raw
	curl -fsSL -o data-raw/2027_gulbok_datagrunnlag.xlsx $(GULBOK_URL)
	curl -fsSL -o data-raw/kap_3_nb_2027.xlsx $(NBFIG_URL)

data: ## Regenerate public/data/{lineitems,history,future}.json from data-raw/ (needs uv)
	uv run --with openpyxl python scripts/extract.py

og-image: build ## Regenerate public/og-image.png (social preview, needs Chromium)
	node scripts/og-image.mjs

clean: ## Remove build output and dependencies
	rm -rf dist dist-ssr node_modules
