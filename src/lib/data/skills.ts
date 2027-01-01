export interface Skill {
  name: string;
  /** Years of experience; sets the base bubble size. */
  rating: number;
  /** Visual tweak: multiplies the bubble radius (default 1). */
  sizeScale?: number;
}

export interface SkillCategory {
  name: string;
  color: string;
  labelColor: string;
  /** Visual tweak (desktop): pushes the bubble cloud this many px outward from the centre. */
  cloudOffset?: number;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  { name: 'Programming', color: '#0a3a4a', labelColor: '#00d4ff', cloudOffset: 116, skills: [
    { name: 'Python', rating: 5 }, { name: 'R', rating: 4 }, { name: 'SQL', rating: 4 },
    { name: 'Bash', rating: 4 }, { name: 'JavaScript', rating: 2 }, { name: 'Groovy', rating: 2 }, { name: 'Perl', rating: 2 }
  ]},
  { name: 'Bioinformatics', color: '#163a2e', labelColor: '#35b779', skills: [
    { name: 'WGS', rating: 1 }, { name: 'RNA-seq', rating: 2 },
    { name: 'scRNA-seq', rating: 1 }, { name: 'ATAC/ChIP-seq', rating: 1 },
    { name: 'scATAC-seq', rating: 1 }, { name: 'Hi-C', rating: 5 },
    { name: 'scHi-C', rating: 1 }, { name: 'Variant calling', rating: 2 },
    { name: 'Variant annotation', rating: 1 }, { name: 'RNA fusions', rating: 1 },
    { name: 'FASTQ/BAM/VCF', rating: 2, sizeScale: 1.15 }, { name: 'SAMtools/bcftools', rating: 2 },
    { name: 'BWA', rating: 1 }, { name: 'FastQC', rating: 4 },
    { name: 'Seurat/Scanpy', rating: 3 }, { name: 'Bioconductor', rating: 3 },
    { name: 'DESeq2', rating: 1 }
  ]},
  { name: 'Genomic Resources & Annotation', color: '#152a38', labelColor: '#5a9ec0', cloudOffset: 32, skills: [
    { name: 'TCGA', rating: 1 }, { name: 'COSMIC', rating: 1 },
    { name: 'Ensembl', rating: 2 }, { name: 'GEO', rating: 1 },
    { name: 'gnomAD', rating: 1 }, { name: 'VEP/dbNSFP', rating: 1 },
    { name: 'SpliceAI/AlphaMissense', rating: 1, sizeScale: 1.5 }
  ]},
  { name: 'Machine Learning', color: '#4a4210', labelColor: '#fde725', skills: [
    { name: 'PyTorch', rating: 4 }, { name: 'scikit-learn', rating: 2 },
    { name: 'Transformers/BERT', rating: 1, sizeScale: 1.5 }, { name: 'XGBoost/CatBoost', rating: 3 },
    { name: 'SHAP', rating: 1 }, { name: 'MLflow', rating: 1 }
  ]},
  { name: 'Data Engineering', color: '#4a2e10', labelColor: '#ff9f43', skills: [
    { name: 'NumPy', rating: 3 }, { name: 'pandas', rating: 4 },
    { name: 'polars', rating: 3 }, { name: 'pyArrow', rating: 3 },
    { name: 'DuckDB', rating: 2 }, { name: 'FastAPI', rating: 4 }
  ]},
  { name: 'Cloud & Infra', color: '#4a2535', labelColor: '#ff6b9d', skills: [
    { name: 'AWS', rating: 4 }, { name: 'Nextflow', rating: 5 },
    { name: 'Snakemake', rating: 3 }, { name: 'Docker', rating: 2 },
    { name: 'HPC/SLURM', rating: 3 }, { name: 'Git', rating: 4 },
    { name: 'CI/CD', rating: 3 }, { name: 'pytest', rating: 2 }
  ]},
  { name: 'Visualization', color: '#253e22', labelColor: '#6ece58', skills: [
    { name: 'D3.js', rating: 3 }, { name: 'Three.js', rating: 3 },
    { name: 'ggplot2', rating: 2 }, { name: 'Plotly', rating: 1 },
    { name: 'matplotlib', rating: 2 }
  ]},
  { name: 'Statistics', color: '#354012', labelColor: '#b5de2b', skills: [
    { name: 'hypothesis testing', rating: 1 }, { name: 'regression', rating: 2 },
    { name: 'ANOVA', rating: 1 }, { name: 'Bayesian methods', rating: 3 },
    { name: 'bootstrap resampling', rating: 3 }, { name: 'PCA', rating: 5 }
  ]}
];
