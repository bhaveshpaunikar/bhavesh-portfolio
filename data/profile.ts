/**
 * ============================================================
 *  EDIT THIS FILE — all website content lives here.
 *  Anything inside [square brackets] is a PLACEHOLDER.
 *  Replace it with your real details before you deploy.
 * ============================================================
 */

export const profile = {
  name: "Bhavesh Paunikar",
  title: "Data Engineer",
  experience: "3+ Years",
  location: "India",
  availability: "Available for Global Opportunities",
  tagline: "Engineering Data. Building Intelligence. Solving Complex Problems.",
  headlineLead: "I Engineer",
  headlineAccent: "Data That Drives Decisions.",
  intro:
    "Data Engineer with 3+ years of experience in data pipelines, ETL/ELT workflows, data transformation, databases and automation. I build reliable, scalable data solutions — from ingestion to analytics-ready data.",
  photo: "/profile.jpg",
  resumeUrl: "/resume.pdf", // replace public/resume.pdf with your real resume
  email: "bhaveshpaunikar49@gmail.com",
  linkedin: "https://www.linkedin.com/in/bhavesh-paunikar-41706a206/",
  github: "https://github.com/bhaveshpaunikar",
  /**
   * GitHub contribution heatmap — only shown when you provide REAL data.
   * Format: an array of numbers 0–4 (activity level per day), oldest → newest.
   * Leave as null to hide the heatmap.
   */
  githubContributions: null as number[] | null,
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "problems", label: "Problems" },
  { id: "experience", label: "Experience" },
  { id: "code", label: "Code" },
  { id: "contact", label: "Contact" },
];

export const floatingSnippets = [
  "SELECT * FROM production_data;",
  'df = spark.read.parquet("s3://data-lake/")',
  "CREATE OR REPLACE TABLE analytics AS SELECT ...",
  "pipeline.run()",
  'df.dropDuplicates(["id"])',
  "assert df.notna().all()",
];

/* ------------------------------ ABOUT ------------------------------ */

export const about = {
  paragraphs: [
    "I have 3+ years of experience designing and running data pipelines that move raw data from many sources into clean, trustworthy, analytics-ready datasets.",
    "My approach is simple: understand the business question first, design the data model around it, then engineer the pipeline so it is reliable, observable and easy to maintain.",
    "[EDIT: Add 1–2 sentences about the kind of data you work with, your domain, and what you enjoy most about data engineering.]",
  ],
  pillars: [
    { icon: "workflow", title: "Reliable pipelines", text: "Scalable ETL/ELT workflows built to recover gracefully." },
    { icon: "shield", title: "Data quality", text: "Validation, deduplication and consistency checks by design." },
    { icon: "gauge", title: "Performance", text: "Query and pipeline optimisation for faster, cheaper runs." },
    { icon: "zap", title: "Automation", text: "Replacing manual, repetitive work with automated workflows." },
    { icon: "database", title: "Large datasets", text: "Processing and modelling data at scale." },
    { icon: "puzzle", title: "Problem solving", text: "Breaking complex technical problems into clear solutions." },
  ],
  milestones: [
    { period: "[Year 1]", title: "Foundations", detail: "[EDIT: What you learned and worked on in your first year — tools, first pipelines, first production responsibilities.]" },
    { period: "[Year 2]", title: "Scaling up", detail: "[EDIT: Larger datasets, performance work, ownership of pipelines, collaboration with analysts or data scientists.]" },
    { period: "[Year 3]", title: "Ownership", detail: "[EDIT: End-to-end ownership, data quality, automation, mentoring or architecture decisions.]" },
    { period: "[Today]", title: "What's next", detail: "[EDIT: Where you are now and the kind of problems you want to work on next.]" },
  ],
};

/* ------------------------------ SKILLS ------------------------------ */
/**
 * Set `use: false` for any technology you have NOT actually worked with.
 * Only items with `use: true` are shown on the website.
 */
export const skillCategories = [
  {
    id: "data-engineering",
    title: "Data Engineering",
    icon: "layers",
    items: [
      { name: "ETL / ELT", use: true },
      { name: "Data Pipelines", use: true },
      { name: "Data Warehousing", use: true },
      { name: "Data Modeling", use: true },
      { name: "Data Integration", use: true },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    icon: "code",
    items: [
      { name: "Python", use: true },
      { name: "SQL", use: true },
      { name: "PySpark", use: true },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    icon: "cloud",
    items: [
      { name: "AWS", use: true },
      { name: "Azure", use: true },
      { name: "GCP", use: true },
      { name: "Docker", use: true },
    ],
  },
  {
    id: "big-data",
    title: "Big Data",
    icon: "boxes",
    items: [
      { name: "Apache Spark", use: true },
      { name: "Kafka", use: true },
      { name: "Airflow", use: true },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    items: [
      { name: "PostgreSQL", use: true },
      { name: "MySQL", use: true },
      { name: "Snowflake", use: true },
      { name: "BigQuery", use: true },
    ],
  },
];

/* ------------------------------ PROJECTS ------------------------------ */

export interface Project {
  id: string;
  title: string;
  summary: string;
  problem: string;
  challenge: string;
  approach: string;
  architecture: string[];
  tech: string[];
  solution: string;
  impact: string;
  github: string;
}

const IMPACT = "[EDIT: Add your real, measurable business impact — e.g. runtime reduced by XX%, cost saved, hours automated.]";

export const projects: Project[] = [
  {
    id: "etl-pipeline",
    title: "End-to-End ETL Pipeline",
    summary: "Extract data from multiple sources, transform it and load it into an analytics-ready store.",
    problem: "[EDIT: Which business problem needed this pipeline? Who used the data?]",
    challenge: "[EDIT: Technical challenge — data volume, messy sources, schedule constraints, etc.]",
    approach: "[EDIT: How you designed the extraction, transformation and loading steps.]",
    architecture: ["Sources", "Extract", "Transform", "Load", "Warehouse"],
    tech: ["Python", "SQL", "[Orchestrator]"],
    solution: "[EDIT: What you built and how it runs in production.]",
    impact: IMPACT,
    github: "https://github.com/bhaveshpaunikar/etl-pipeline",
  },
  {
    id: "realtime",
    title: "Real-Time Data Processing",
    summary: "Stream events as they happen and make them available for near real-time analytics.",
    problem: "[EDIT: Why was real-time (or near real-time) data needed?]",
    challenge: "[EDIT: Latency, ordering, late events, throughput, fault tolerance.]",
    approach: "[EDIT: How you designed the streaming flow and handled failures.]",
    architecture: ["Producers", "Stream", "Processing", "Sink", "Dashboard"],
    tech: ["[Streaming tool]", "Python", "SQL"],
    solution: "[EDIT: Describe the streaming solution you implemented.]",
    impact: IMPACT,
    github: "https://github.com/bhaveshpaunikar/real-time-processing",
  },
  {
    id: "warehouse",
    title: "Data Warehouse Architecture",
    summary: "A modelled warehouse that gives the business one consistent source of truth.",
    problem: "[EDIT: What was wrong with the previous reporting or data setup?]",
    challenge: "[EDIT: Modelling decisions, slowly changing data, history, performance.]",
    approach: "[EDIT: Your data model (star / snowflake / other) and layering strategy.]",
    architecture: ["Raw", "Staging", "Core Models", "Data Marts", "BI"],
    tech: ["SQL", "[Warehouse]", "[Modelling tool]"],
    solution: "[EDIT: What the final architecture looked like.]",
    impact: IMPACT,
    github: "https://github.com/bhaveshpaunikar/data-warehouse",
  },
  {
    id: "data-quality",
    title: "Automated Data Quality Framework",
    summary: "Automatic validation that catches bad data before it reaches reports.",
    problem: "[EDIT: What data quality issues were affecting the business?]",
    challenge: "[EDIT: Defining rules, alerting without noise, handling failures.]",
    approach: "[EDIT: Which checks you automated — nulls, duplicates, schema, freshness, ranges.]",
    architecture: ["Ingest", "Validate", "Quarantine", "Alert", "Publish"],
    tech: ["Python", "SQL", "[Testing tool]"],
    solution: "[EDIT: How the framework runs and reports issues.]",
    impact: IMPACT,
    github: "https://github.com/bhaveshpaunikar/data-quality",
  },
  {
    id: "large-scale",
    title: "Large-Scale Data Transformation",
    summary: "Distributed transformations that process large datasets reliably and efficiently.",
    problem: "[EDIT: What dataset or workload was too slow or too large?]",
    challenge: "[EDIT: Skew, shuffles, memory, partitioning, cost.]",
    approach: "[EDIT: How you profiled and optimised the transformations.]",
    architecture: ["Data Lake", "Read", "Distributed Transform", "Partitioned Write", "Consumers"],
    tech: ["PySpark", "[Storage]", "SQL"],
    solution: "[EDIT: The optimised solution and how it is scheduled.]",
    impact: IMPACT,
    github: "https://github.com/bhaveshpaunikar/large-scale-transformation",
  },
  {
    id: "cloud-pipeline",
    title: "Cloud-Based Data Pipeline",
    summary: "A cloud-native pipeline that is automated, monitored and cost-aware.",
    problem: "[EDIT: Why was the pipeline moved to or built in the cloud?]",
    challenge: "[EDIT: Security, cost, scheduling, monitoring, environments.]",
    approach: "[EDIT: Cloud services you used and how they fit together.]",
    architecture: ["Cloud Storage", "Compute", "Orchestration", "Warehouse", "Monitoring"],
    tech: ["[Cloud]", "Python", "Docker"],
    solution: "[EDIT: Describe the deployed solution.]",
    impact: IMPACT,
    github: "https://github.com/bhaveshpaunikar/cloud-pipeline",
  },
];

/* ------------------------------ PROBLEMS ------------------------------ */
/** Editable examples — replace with problems you have actually solved. */

export interface ProblemCase {
  title: string;
  problem: string;
  rootCause: string;
  approach: string;
  solution: string;
  impact: string;
}

const PIMPACT = "[EDIT: Add your measured result — e.g. runtime reduced by XX%.]";

export const problems: ProblemCase[] = [
  {
    title: "Slow-running ETL pipelines",
    problem: "A nightly pipeline took so long that reports were not ready when the business needed them.",
    rootCause: "Full reloads, unnecessary shuffles and sequential steps that could run in parallel.",
    approach: "Profile each stage, find the slowest steps and separate what must be reprocessed from what has not changed.",
    solution: "Incremental loads, parallelised independent tasks and optimised transformations.",
    impact: PIMPACT,
  },
  {
    title: "Duplicate records and inconsistent data",
    problem: "The same entity appeared multiple times with conflicting values.",
    rootCause: "Overlapping loads, missing unique keys and inconsistent source formats.",
    approach: "Define the business key, choose which record wins and standardise formats before merging.",
    solution: "Deduplication on business keys, standardisation rules and merge/upsert logic.",
    impact: PIMPACT,
  },
  {
    title: "Data quality and validation failures",
    problem: "Bad values reached dashboards and people stopped trusting the numbers.",
    rootCause: "No validation between ingestion and publishing, so errors travelled downstream.",
    approach: "Define rules for nulls, ranges, schema and freshness, and decide what to do when a rule fails.",
    solution: "Automated checks with quarantine tables and alerts before data is published.",
    impact: PIMPACT,
  },
  {
    title: "Pipeline failures and recovery",
    problem: "A single failure stopped the whole pipeline and needed manual fixes.",
    rootCause: "Non-idempotent steps, no retries and little visibility into where it broke.",
    approach: "Make every step safe to re-run, add retries with backoff and log each stage clearly.",
    solution: "Idempotent tasks, automatic retries, alerting and documented recovery steps.",
    impact: PIMPACT,
  },
  {
    title: "Large-scale processing bottlenecks",
    problem: "Processing large datasets was slow and expensive.",
    rootCause: "Skewed partitions, small files and heavy joins on unsuitable keys.",
    approach: "Inspect the execution plan, repartition sensibly and reduce data early.",
    solution: "Better partitioning, filtered reads and optimised joins.",
    impact: PIMPACT,
  },
  {
    title: "SQL query performance issues",
    problem: "Important queries took minutes and blocked other users.",
    rootCause: "Full scans, missing indexes or clustering and unnecessary subqueries.",
    approach: "Read the query plan, then fix the largest cost first.",
    solution: "Rewritten queries, proper indexing or clustering and pre-aggregated tables.",
    impact: PIMPACT,
  },
  {
    title: "Data integration from multiple sources",
    problem: "Data from several systems used different formats and keys and could not be joined.",
    rootCause: "No shared definitions, inconsistent identifiers and different update schedules.",
    approach: "Agree on a common model, map each source to it and handle late or changed records.",
    solution: "Standardised staging layer feeding one integrated model.",
    impact: PIMPACT,
  },
  {
    title: "Manual processes needing automation",
    problem: "Recurring reports and data prep were done by hand every week.",
    rootCause: "No scheduled workflow and steps that lived in people's heads.",
    approach: "Document the manual steps, then turn each into a repeatable, testable task.",
    solution: "Scheduled, monitored workflow that runs without manual effort.",
    impact: PIMPACT,
  },
];
/* ------------------------------ EXPERIENCE ------------------------------ */

export const experience = [
  {
    company: "[Company Name]",
    role: "Data Engineer",
    duration: "[Start] – Present",
    responsibilities: [
      "[EDIT: Key responsibility 1]",
      "[EDIT: Key responsibility 2]",
      "[EDIT: Key responsibility 3]",
    ],
    projects: ["[EDIT: Project delivered]", "[EDIT: Project delivered]"],
    achievements: ["[EDIT: Technical achievement with a real result]"],
  },
  {
    company: "[Previous Company / Role — delete if not needed]",
    role: "[Job Title]",
    duration: "[Start] – [End]",
    responsibilities: ["[EDIT: Key responsibility 1]", "[EDIT: Key responsibility 2]"],
    projects: ["[EDIT: Project delivered]"],
    achievements: ["[EDIT: Technical achievement]"],
  },
];

/* ------------------------------ STATS ------------------------------ */
/** Use a number for `value`, or null to show [XX]. Never publish made-up numbers. */

export const stats = [
  { label: "Years of Experience", value: 3 as number | null, suffix: "+", icon: "calendar" },
  { label: "Projects Delivered", value: 3 as number | null, suffix: "", icon: "rocket" },
  { label: "Data Pipelines Built", value: 12 as number | null, suffix: "+", icon: "workflow" },
  { label: "Technologies Used", value: 7 as number | null, suffix: "+", icon: "boxes" },
  { label: "TB Data Processed", value: 3 as number | null, suffix: "+", icon: "harddrive" },
];

/* ------------------------------ CODE ------------------------------ */

export type Lang = "python" | "sql" | "pyspark";

export const codeSnippets: { lang: Lang; file: string; code: string }[] = [
  {
    lang: "python",
    file: "validate_orders.py",
    code: `import pandas as pd

def validate(df: pd.DataFrame) -> pd.DataFrame:
    # Reject bad rows early so the pipeline stays trustworthy
    df = df.drop_duplicates(subset=["order_id"])
    assert df["order_id"].notna().all(), "order_id must not be null"
    return df.assign(amount=pd.to_numeric(df["amount"], errors="coerce"))

def run(source: str, target: str) -> None:
    raw = pd.read_csv(source)
    clean = validate(raw)
    clean.to_parquet(target, index=False)
    print(f"loaded {len(clean)} rows")`,
  },
  {
    lang: "sql",
    file: "daily_revenue.sql",
    code: `-- Daily revenue mart
CREATE OR REPLACE TABLE analytics.daily_revenue AS
SELECT
  order_date,
  COUNT(DISTINCT order_id) AS orders,
  SUM(amount) AS revenue
FROM staging.orders
WHERE status = 'COMPLETED'
GROUP BY order_date
ORDER BY order_date;`,
  },
  {
    lang: "pyspark",
    file: "transform_orders.py",
    code: `from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("orders_etl").getOrCreate()

df = spark.read.parquet("s3://data-lake/raw/orders/")

clean = (
    df.dropDuplicates(["order_id"])
      .withColumn("amount", F.col("amount").cast("double"))
      .filter(F.col("status") == "COMPLETED")
)

clean.write.mode("overwrite").partitionBy("order_date").parquet("s3://data-lake/curated/orders/")`,
  },
];
