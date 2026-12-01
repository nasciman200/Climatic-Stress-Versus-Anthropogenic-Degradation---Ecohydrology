# Climatic Stress Versus Anthropogenic Degradation: An Ecohydrological Perspective on the Drivers of Net Primary Productivity in a Seasonally Dry Tropical Forest

Este repositório reúne os códigos de processamento em nuvem, rotinas em Python e modelos estatísticos desenvolvidos para a análise das dinâmicas de Produtividade Primária Líquida (NPP) no bioma Caatinga ao longo do período de 2004 a 2024. 

---

## 📌 Visão Geral da Metodologia

A pesquisa investiga o desacoplamento entre os impactos de fatores climáticos (precipitação e temperatura) e as alterações na cobertura da terra sobre a produtividade vegetal da Caatinga. O fluxo de processamento foi estruturado em duas etapas principais:

1. **Processamento em Nuvem (Google Earth Engine):** Modelagem biogeoquímica da produtividade (modelo CASA) e reclassificação de transições da cobertura da terra a partir da série temporal de 20 anos do MapBiomas (Coleção 10).
2. **Análise Estatística e Modelagem Preditiva (Python):** Análise de tendências temporais (Theil-Sen e Mann-Kendall), modelagem de importância via Random Forest, regressão bayesiana e teste Qui-Quadrado de associação espacial.

---

## 📂 Descrição dos Arquivos

### 1. Rotinas do Google Earth Engine (JavaScript - `.js`)

* **`Script_NPP_CASA_MODEL.js`**  
  Implementa o modelo CASA (*Carnegie-Ames-Stanford Approach*). Calcula a radiação fotossinteticamente ativa absorvida (APAR), a fração FPAR e os coeficientes de estresse hídrico e térmico, gerando as estimativas anuais de NPP ($\text{gC/m}^2\text{/ano}$) em resolução de 500 m.
* **`Script_Transicao_MapBiomas.js`**  
  Processa a série temporal do MapBiomas (Coleção 10) para a Caatinga, categorizando as dinâmicas de 2004 a 2024 em quatro classes principais de transição: Vegetação Natural Estável, Antropização, Regeneração Secundária e Antrópico Estável.
* **`Script_Precipitacao.js`**  
  Extrai e compila os dados históricos de precipitação pluviométrica a partir da base CHIRPS.
* **`Script_Temperatura.js`**  
  Extrai e harmoniza as séries temporais de temperatura média do ar a 2 metros derivadas da reanálise ERA5-Land.

### 2. Rotinas de Análise Estatística (Python - `.py`)

* **`A1-Analise_de_Drivers_NPP.py`**  
  Executa o cálculo de tendências temporais via Theil-Sen e Mann-Kendall, modelagem não linear com Random Forest para ranqueamento dos preditores ambientais e avaliação da dominância espacial dos drivers de produtividade.
* **`Qui_quadrado.py`**  
  Realiza o teste de independência Qui-Quadrado ($\chi^2$) e a análise de resíduos padronizados para avaliar a correlação entre as trajetórias de transição da vegetação e os declínios ou aumentos de produtividade.
* **`Standalone_Validation_Scatter_Plot_with_RMSE_and_BIAS.py`**  
  Gera a validação cruzada entre as estimativas regionais de NPP calculadas pelo modelo CASA e o produto orbital de referência MODIS (MOD17A55), calculando $R^2$, RMSE e BIAS.

---

## 🛠️ Ambiente e Bibliotecas Necessárias

Para executar os scripts em Python, certifique-se de ter instalado os seguintes pacotes:

```bash
pip install rasterio geopandas pandas numpy matplotlib seaborn scipy pymannkendall scikit-learn tqdm
```

---

## 📄 Como Citar (How to Cite)

Caso utilize estes códigos ou os resultados derivados deste repositório em sua pesquisa, por favor cite o artigo original:

> da Silva, L. N., de Souza, B. I., & da Silva, L. B. (2026). Climatic Stress Versus Anthropogenic Degradation: An Ecohydrological Perspective on the Drivers of Net Primary Productivity in a Seasonally Dry Tropical Forest. *Ecohydrology*, 19(3), e70220. [https://doi.org/10.1002/eco.70220](https://doi.org/10.1002/eco.70220)

### BibTeX
```bibtex
@article{daSilva2026_Ecohydrology,
  author  = {da Silva, Lucas Nascimento and de Souza, Bartolomeu Israel and da Silva, Leonardo Bezerra},
  title   = {Climatic Stress Versus Anthropogenic Degradation: An Ecohydrological Perspective on the Drivers of Net Primary Productivity in a Seasonally Dry Tropical Forest},
  journal = {Ecohydrology},
  volume  = {19},
  number  = {3},
  pages   = {e70220},
  year    = {2026},
  doi     = {10.1002/eco.70220},
  url     = {https://doi.org/10.1002/eco.70220}
}
```
