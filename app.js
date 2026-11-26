const P=[
{n:'Data Warehouse & Analytics — Medallion Architecture',b:'Featured',s:'SQL Server · ETL · Data Modeling · Star Schema · Power BI',
 l:['Designed and built a modern data warehouse using Medallion Architecture (Bronze, Silver, Gold layers) on SQL Server, integrating ERP and CRM-style source data through structured ETL pipelines.','Gold layer modeled into a Star Schema with fact and dimension tables optimized for analytical queries.','Connected Gold layer to Power BI via live SQL Server connection, building an interactive dashboard covering revenue trends, customer segments, and product performance.'],
 t:['SQL Server','T-SQL','ETL','Star Schema','Power BI','Medallion Architecture'],u:'https://github.com/Sawrave007/sql-data-warehouse-project'},
{n:'Healthcare Claims & RCM Data Quality Analytics',b:'Data Quality',s:'PostgreSQL · SQL · Python · Power BI · Excel',
 l:['Built a Bronze/Silver/Gold PostgreSQL pipeline validating claims against CMS ICD-10-CM and CPT/HCPCS reference data, surfacing 77.2% claim status–outcome inconsistency and a 63% diagnosis code match rate.','Established a documented RCM KPI and data-quality QA framework, then investigated denial patterns by reason, insurance type, procedure, and time.','Delivered SQL analytical views, a Power BI dashboard, and an Excel reconciliation workbook to operationalize the findings.'],
 t:['PostgreSQL','SQL','Python','Power BI','Excel'],u:'https://github.com/Sawrave007/Healthcare-Project'},
{n:'Library Management System: ETL Pipeline',b:'ETL',s:'Python · Pandas · SQL Server · T-SQL',
 l:['Built a reusable Python ingestion pipeline to load raw CSV files into SQL Server staging schema, then migrated into a structured final schema with correct data types, primary and foreign keys.','Pipeline handles new data without code changes — production-ready design.'],
 t:['Python','Pandas','SQL Server','T-SQL'],u:'https://github.com/Sawrave007/Library-Management-System'},
{n:'Pharmaceutical Sales MIS Dashboard',b:'MIS',s:'Excel · SQL Server · Power BI',
 l:['Built an end-to-end pharmaceutical sales MIS pipeline, cleaning and validating 2,000 invoice-line records in Excel and loading them into SQL Server using BULK INSERT.','Developed T-SQL for data validation, KPI reporting, ABC product analysis, and monthly sales trends across 10 products, 5 territories, and 8 distributors.','Designed a Power BI dashboard using a star schema to analyze net sales, returns, product performance, and territory trends.'],
 t:['Excel','SQL Server','T-SQL','Power BI','Star Schema'],u:'https://github.com/Sawrave007/Pharmaceutical-Sales-Inventory-MIS-Dashboard'},
{n:'Customer Churn & Lifetime Value Prediction',b:'ML',s:'Python · Pandas · Scikit-learn · Matplotlib · Seaborn',
 l:['Analyzed 500,000+ e-commerce transactions, engineered 10+ customer-level features, and performed customer segmentation, CLV estimation, and churn prediction using Python and Scikit-learn.','Applied IQR-based outlier handling and StandardScaler normalization to ensure model reliability.'],
 t:['Python','Scikit-learn','EDA','ML'],u:'https://github.com/Sawrave007/Data-Science-Project'},
{n:'Airbnb Market Analysis — Tableau Dashboard',b:'BI',s:'Tableau · Data Visualization · Exploratory Analysis',
 l:['Analyzed 2016 Airbnb listings data to uncover pricing trends, availability patterns, and revenue insights across property types and locations, presented through an interactive Tableau dashboard.'],
 t:['Tableau','Visualization','EDA'],u:'https://github.com/Sawrave007/Tableu-Project'},
{n:'Web Scraping — Wikipedia Largest Companies',b:'Scraping',s:'Python · BeautifulSoup · Requests · Pandas',
 l:["Scraped Wikipedia's largest companies by revenue table, resolving a 403 error with custom headers and handling HTML rowspan logic to build a clean pandas DataFrame."],
 t:['BeautifulSoup','Requests','Pandas'],u:'https://github.com/Sawrave007/web_scraping_python'},
{n:'Retail Sales Analysis',b:'SQL',s:'SQL Server · T-SQL · Window Functions',
 l:['Designed a retail sales database, cleaned 2,000+ transactions, and answered key business questions on revenue, customer behavior, and category performance using window functions and aggregations.'],
 t:['T-SQL','Window Functions','EDA'],u:'https://github.com/Sawrave007/SQL_RetailSales'},
{n:'Car Price Prediction Model',b:'ML',s:'Python · Pandas · Scikit-learn · Regression',
 l:['Built regression models to predict used car prices with end-to-end preprocessing including encoding, feature selection, and evaluation using RMSE and R².'],
 t:['Python','Regression','Scikit-learn'],u:'https://github.com/Sawrave007'}];
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
const st=document.getElementById('stack');
if(st){st.innerHTML=P.slice(0,5).map((p,i)=>`<article class="pc${i?'':' f'}" style="--i:${i}"><div class="pt"><div class="pn">${p.n}</div><span class="bd">${p.b}</span></div><div class="ps">${p.s}</div><ul class="pb">${li(p.l)}</ul><div class="tg">${p.t.map(x=>`<span>${x}</span>`).join('')}</div><a href="${p.u}" target="_blank" rel="noopener">→ View on GitHub</a></article>`).join('');}
const ls=document.getElementById('list');
if(ls)ls.innerHTML=P.map((p,i)=>`<div class="row2"><div class="num">${String(i+1).padStart(2,'0')}</div><div><h2>${p.n}</h2><div class="ps">${p.s}</div><ul class="pb">${li(p.l)}</ul></div><a class="go" href="${p.u}" target="_blank" rel="noopener">GitHub ↗</a></div>`).join('');
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));

const nv=document.querySelector('nav'),mb=document.querySelector('.menu');
if(nv&&mb){mb.addEventListener('click',()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
 nv.querySelectorAll('.links a').forEach(l=>l.addEventListener('click',()=>{nv.classList.remove('open');mb.setAttribute('aria-expanded','false')}));
 addEventListener('keydown',e=>{if(e.key==='Escape')nv.classList.remove('open')})}

const th=document.querySelector('.theme');
if(th){const root=document.documentElement;
 const sync=()=>{const l=root.dataset.theme==='light';th.setAttribute('aria-checked',String(!l));th.setAttribute('aria-label',l?'Switch to dark mode':'Switch to light mode')};
 sync();
 th.addEventListener('click',()=>{const n=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}sync()})}
