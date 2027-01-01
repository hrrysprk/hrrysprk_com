# UPDATES

<context>

​	the following are the updates that need to be made to this website. Once you made those listed 		updates, strike them off as such ~~stricked_text~~.

</context>

<updates>

- ~~**resume**~~
  - ~~added the new resume to the `info-docs` folder, need to update the resume link on the website with that. `all_eyes_on_me_BI_v7_optimize.pdf`~~
- ~~**About**~~
  - ~~update the about section, replace the text with the updated one that can be found below.~~
- ~~**Skills**~~
  - ~~Replace the skills with the information given below under the skills section~~
- ~~**Projects**~~
  - ~~update the projects section based on the section below~~
  - ~~also added the corresponding images for the cards~~
- ~~**timeline**~~
  - ~~In the KPI cards above the timeline, change "Years in Research" to "Years in Research & Software", and replace the "6+ Years in Education" card with "130× Pipeline Speedup".~~
  - ~~**Gnatt plot**~~
    - ~~i updated the `dates.csv` file, update the gnatt plot with the new items~~

</updates>



<about>

I've always been curious about the hidden architecture of life. At IISER Mohali, that meant chasing one question for years: how do two metres of DNA fold inside a microscopic nucleus, and how does that fold influence which genes switch on? The chase led to the CSAA algorithm, three peer-reviewed publications and a research grant.

Somewhere along the way, I fell for the engineering too. I wanted to build the tools I wished existed. A Master of Data Science at UBC brought machine learning into the picture, and today at BC Cancer's Genome Sciences Centre I get to do both. I've taken an 11-hour genomics pipeline down to under 5 minutes, put FFPErase to work on patient samples, and I'm building models to spot the RNA fusions worth a second look.

These days my curiosity stretches from how the genome folds inside a cell to what happens to our biology when we leave Earth.

Give me a messy problem, a mountain of data and room to experiment, and I'm happy. When I'm not decoding genomes, I'm making music as **Harry Spark**.

**If you're building something ambitious, let's talk.**

</about>



<skills>

Replace the skills tree with exactly these skills. This overrides all earlier skill instructions.
Bubble size = years. Where no number is given, keep the current value.

Programming: Python, R, SQL, Bash (4), JavaScript

Bioinformatics: WGS (1), RNA-seq (2), scRNA-seq, ATAC/ChIP-seq (1), scATAC-seq, Hi-C, scHi-C, Variant calling (2), Variant annotation (1), RNA fusions (1), FASTQ/BAM/VCF (2), SAMtools/bcftools (2), BWA, FastQC, Seurat/Scanpy (3), Bioconductor, DESeq2

Genomic Resources & Annotation: TCGA, COSMIC, Ensembl (2), GEO, gnomAD (1), VEP/dbNSFP (1), SpliceAI/AlphaMissense (1)

Machine Learning: PyTorch, scikit-learn (2), Transformers/BERT (1), XGBoost/CatBoost, SHAP (1), MLflow

Data Engineering: NumPy (3), pandas (4), polars, pyArrow (3), DuckDB (2), FastAPI

Cloud & Infra: AWS, Nextflow, Snakemake, Docker, HPC/SLURM (3), Git (4), CI/CD, pytest (2)

Visualization: D3.js, Three.js, ggplot2, Plotly, matplotlib (2)

Statistics: hypothesis testing, regression, ANOVA, Bayesian methods, bootstrap resampling, PCA (keep its value)

That is eight branches, so rebalance the layout. Make sure no labels or bubbles overlap on desktop and phone, and show me the diff.

</skills>



<projects>

Update the Projects section (projects.ts, and the hard-coded featured list in Projects.svelte).

Featured, in this order: GenBrowser, ChromApipe, spaceGen, API Endpoint Classification, MineScope, PolicyLens.
Move "Conserved Non-Coding Elements" to Secondary.

NEW: Transformer ML: API Security Classification
Summary: NLP pipeline classifying API endpoints for security, built for a cybersecurity industry partner as my UBC MDS capstone.
Highlights:

- Embedded ~5.7K samples with CodeBERT, MiniLM and TinyBERT
- Explored endpoint structure with UMAP and HDBSCAN
- Benchmarked transformer embeddings against a TF-IDF baseline
Stack: Python, CodeBERT, MiniLM, TinyBERT, UMAP, HDBSCAN, scikit-learn
Tags: machine-learning, nlp, security
Image: a generic pipeline diagram only. No partner name, data or results.
- {photo: api_classification}

NEW: MineScope
Summary: Maps microbial community activity onto the terrain and soil chemistry of a mine site to study acid mine drainage (LiDAR and soil data are simulated).
Highlights:
- Nextflow pipeline from FASTQ through MEGAHIT assembly to MetaPathways annotation
- Bronze/silver/gold data layers with Pydantic validation and Polars
- Live dashboard joining all three data streams across 2,505 grid cells
Stack: Nextflow, Python, Polars, Pydantic, Docker, Wave
Tags: bioinformatics, pipelines, visualization
Links: GitHub https://github.com/hrrysprk/MineScope, Live Demo https://hrrysprk.github.io/MineScope/
- {photo: MineScope}

UPDATE: spaceGen
Summary: End-to-end single-nucleus RNA-seq and ML pipeline analyzing NASA OSDR spaceflight data from mouse brain.
Highlights:
- 27,968 nuclei and 67 cell types, with bronze/silver/gold data layers
- Pseudobulk Elastic Net, Random Forest and XGBoost with leave-one-sample-out CV, tracked in MLflow
- Hexagonal architecture ready for future snATAC-seq integration
Remove "multiome" everywhere.

UPDATE: GenBrowser
Change "zero-dependency static app" to "static app with no backend".

Show me the diff and check the grid on desktop and phone.

