/**
 * CYBERNETIC SWISS APPLICATION CONTROLLER
 * Architecture: ARTIFICIAL CRAFT // DUAL-LANGUAGE (EN / VI)
 */

(function () {
  let currentLang = 'en';
  let cvData = null;

  // Embedded Fallback Data for offline / file:// protocol compatibility
  const FALLBACK_DATA = {
    "en": {
      "nav": {
        "status": "ONLINE // 60 FPS",
        "metrics": "01 // METRICS",
        "experience": "02 // EXPERIENCE",
        "stack": "03 // TECH STACK",
        "education": "04 // CREDENTIALS",
        "contact": "05 // TRANSMIT",
        "download_cv": "DOWNLOAD CV.PDF",
        "lang_label": "$ lang:"
      },
      "hero": {
        "telemetry": "SYSTEM // IDENTIFIER // 2026.V3",
        "name": "THUY VU",
        "full_name": "Vu Thu Thuy",
        "role": "Lead Creative Technologist (Product & Design Systems)",
        "specializations": "Digital Products & WebGL • Scalable Graphic, Motion & UI Pipelines • Python / Modular AI Workflows",
        "experience_badge": "9+ YEARS EXP // SINCE 2016",
        "summary": "Hands-on creative technologist with 9+ years of experience turning high-volume graphic, UI, and motion production (500+ financial publications, 100+ e-commerce landers, 200+ motion ads) into repeatable, automated systems—while designing and shipping interactive digital products. Before AI, I standardized master grids, modular templates, and batch workflows to hit strict 4-hour and multi-year enterprise SLAs; today, I encode those same patterns into Figma Design Systems, Python/FastAPI scripts, n8n/Dify modular AI pipelines, Remotion Video-as-Code, and 60 FPS WebGL—cutting asset latency by 98% and eliminating cloud render costs.",
        "cta_portfolio": "FRAMER PORTFOLIO",
        "cta_platform": "ARTIFICIAL CRAFT",
        "cta_contact": "TRANSMIT MESSAGE"
      },
      "metrics": {
        "prefix": "01 // QUANTIFIABLE PERFORMANCE METRICS",
        "heading": "SYSTEM OUTPUT & TELEMETRY",
        "subheading": "Deterministic benchmarks measured across enterprise production environments",
        "items": [
          {
            "val": "9+",
            "unit": "YEARS",
            "label": "Hands-on Production",
            "desc": "Practical experience delivering high-volume visual assets under strict technical specs and tight deadlines."
          },
          {
            "val": "500+",
            "unit": "REPORTS & CHARTS",
            "label": "Financial Publications",
            "desc": "Complex financial journals and data infographics for Hong Kong / global wealth management markets (Hubbis)."
          },
          {
            "val": "100+",
            "unit": "PAGES",
            "label": "E-Commerce Landers",
            "desc": "High-converting UI/UX layouts for VGS Shop, driving up to a 30% increase in online sales volume."
          },
          {
            "val": "200+",
            "unit": "MOTION ADS",
            "label": "Video Production",
            "desc": "Rapid 4-hour editing turnarounds, with 70% featuring custom-composed audio tracks."
          },
          {
            "val": "-98%",
            "unit": "LATENCY",
            "label": "AI PIM Pipeline",
            "desc": "Automated product image pipeline, collapsing processing from 3–5 min down to 1–3 sec per asset."
          },
          {
            "val": "$0.00",
            "unit": "RENDER COST",
            "label": "Client GPU Offload",
            "desc": "Architected WebGL 3D web applications offloading high-fidelity spatial graphics directly to user hardware."
          }
        ]
      },
      "mindmap": {
        "tag": "// OPERATIONAL WORKFLOW TOPOLOGY",
        "title": "4-STAGE DETERMINISTIC PRODUCTION PIPELINE",
        "node1_tag": "01 // DISCOVERY",
        "node1_title": "Brief Decoding",
        "node1_b1": "• Constraint Audit",
        "node1_b2": "• Market Matrix",
        "node1_b3": "• Technical Scope",
        "node1_out": "> WIREFRAME AST",
        "node2_tag": "02 // PROTOTYPE",
        "node2_title": "Visual Blueprint",
        "node2_b1": "• Swiss 1px Grids",
        "node2_b2": "• 60 FPS Kinetic Spec",
        "node2_b3": "• 3D Space Shaders",
        "node2_out": "> DESIGN TOKENS",
        "node3_tag": "03 // EXECUTION",
        "node3_title": "Production Engine",
        "node3_b1": "• InDesign Pre-press",
        "node3_b2": "• Remotion Video Code",
        "node3_b3": "• Python / n8n / Zod",
        "node3_out": "> DETERMINISTIC ASSETS",
        "node4_tag": "04 // DELIVERY",
        "node4_title": "Zero-Drift SLA",
        "node4_b1": "• Color / Print QA",
        "node4_b2": "• Client GPU Offload",
        "node4_b3": "• GitOps & PIM Sync",
        "node4_out": "> $0.00 RENDER DEPLOY",
        "footer_left": "[ PROTOCOL: ISO-PRECISION CAD ]",
        "footer_right": "[ CONTINUOUS AUTOMATION LOOP // 60 FPS ]"
      },
      "experience": {
        "prefix": "02 // WORK EXPERIENCE & PRODUCTION ARCHITECTURE",
        "heading": "HANDS-ON CAREER LOGS & 3-TIER PRODUCTION SHOWCASE",
        "subheading": "A 9-year chronological timeline combining full-stack creative technology, multi-year enterprise retainers, and applied R&D automation.",
        "labels": {
          "role": "ROLE",
          "entity": "ENTITY",
          "domain": "DOMAIN",
          "stack": "STACK",
          "live_demo": "LIVE DEMO ↗",
          "case_study": "CASE STUDY ↗",
          "cta_prefix": "[ FULL ARCHIVE // 11 CASE STUDIES ]",
          "cta_banner": "EXPLORE FULL CASE STUDIES ON FRAMER ↗",
          "cta_url": "https://thuy-vu-designer.framer.website/"
        },
        "tier1": {
          "tag": "TIER 01 // PROPRIETARY PRODUCTS & CREATIVE TECH (2025 – PRESENT)",
          "title": "ARTIFICIAL CRAFT LAB // FOUNDER & FULL-STACK CREATIVE TECHNOLOGIST",
          "subtitle": "Owning end-to-end UI/UX architecture, system state logic, and production codebases.",
          "items": [
            {
              "id": "proj-puffy",
              "project_label": "PROJECT 01",
              "timeframe": "2025 – PRESENT",
              "title": "PUFFY 3D SHOWROOM & AUTOMATED CREATIVE ENGINE",
              "role": "Lead Spatial Engineer & Full-Stack Architect",
              "entity": "Artificial Craft Lab",
              "stack": [
                "Three.js",
                "WebGL 60 FPS",
                "GSAP",
                "Two-Tier Tactile Physics",
                ".glTF | .glb"
              ],
              "live_url": "https://enter-to-dream.artificialcraft.space/",
              "case_url": "https://thuy-vu-designer.framer.website/work/puffy-3d-creative-engine",
              "bullets": [
                "<strong>Problem Solved:</strong> Eliminating Customer Hesitation in Online Mattress Buying & Costly Studio Photography.",
                "<strong>Customer Experience:</strong> Engineered tactile compression physics, allowing shoppers to press and inspect realistic foam elasticity directly in mobile browsers at 60 FPS.",
                "<strong>Exploded Anatomy:</strong> Built an interactive cutaway inspection mechanism that separates internal pocket coils, gel memory foam, and cooling fabrics on click.",
                "<strong>Marketing Automation:</strong> Created a single-click canvas snapshot tool that exports high-res transparent product renders with pre-aligned logos in under 5 seconds."
              ]
            },
            {
              "id": "proj-vibepath",
              "project_label": "PROJECT 02",
              "timeframe": "2025 – PRESENT",
              "title": "VIBEPATH MULTI-TAB CREATOR STUDIO PLATFORM",
              "role": "Senior Product UI/UX Architect & Systems Engineer",
              "entity": "Artificial Craft Lab",
              "stack": [
                "Next.js",
                "Complex UI/UX",
                "Async State Locking",
                "FastAPI",
                "Cubic B-Spline",
                "Dify Co-Pilot"
              ],
              "live_url": "https://vibepath.artificialcraft.space/",
              "case_url": "https://thuy-vu-designer.framer.website/work/vibepath-gps-3d-map-pipeline",
              "bullets": [
                "<strong>Problem Solved:</strong> Ending 4-to-8-Hour Manual Map Animation and Video Captioning for Travel Vloggers.",
                "<strong>Jitter-Free GPS:</strong> Implemented cubic B-spline path smoothing to transform erratic mobile phone GPS logs into fluid, cinema-grade camera movements.",
                "<strong>Turnaround Speed:</strong> Reduced post-production map rendering from half a day of manual After Effects keyframing down to an automated 45-second render.",
                "<strong>Bilingual AI Co-Pilot:</strong> Integrated an automated linguistic pipeline generating synchronized English/Vietnamese subtitles and structured video descriptions instantly."
              ]
            },
            {
              "id": "proj-remotion",
              "project_label": "PROJECT 03",
              "timeframe": "2025 – PRESENT",
              "title": "VIDEO-AS-CODE AUTOMATED PRODUCTION ENGINE (REMOTION)",
              "role": "Creative Automation Engineer",
              "entity": "Artificial Craft Lab",
              "stack": [
                "Remotion 4.0",
                "React",
                "TypeScript",
                "Strict Zod Schemas",
                "Headless GCP Cloud Run"
              ],
              "live_url": "https://auto-video-engine.artificialcraft.space/",
              "case_url": "https://thuy-vu-designer.framer.website/work/video-as-code-remotion-pipeline",
              "bullets": [
                "<strong>Problem Solved:</strong> Replacing Repetitive Manual Video Editing for High-Volume E-Commerce Campaigns.",
                "<strong>Automated Batching:</strong> Replaced manual After Effects timeline manipulation with code-driven React components powered by structured spreadsheet feeds.",
                "<strong>Zero Design Drift:</strong> Enforced rigid schema controls, guaranteeing that every generated video strictly adheres to brand guidelines, typography hierarchies, and layout rules.",
                "<strong>Scalable Cloud Rendering:</strong> Deployed headless containerized rendering on Google Cloud Run, spitting out batches of ready-to-publish 60 FPS video ads in minutes."
              ]
            },
            {
              "id": "proj-new-normal-vegan",
              "project_label": "PROJECT 04",
              "timeframe": "2026",
              "title": "NEW NORMAL VEGAN — BOTANICAL NOIR EDITORIAL",
              "role": "Product Designer & Creative Technologist",
              "entity": "Independent / Artificial Craft Lab",
              "stack": [
                "Next.js 15",
                "React 19",
                "Framer Motion",
                "Tailwind CSS v4",
                "Cloudflare R2",
                "EN/VI/CN"
              ],
              "live_url": "https://new-normal-vegan.thuyvux.site/",
              "case_url": "https://thuy-vu-designer.framer.website/work/new-normal-vegan-editorial",
              "bullets": [
                "<strong>4-Season Interactive Scrollytelling:</strong> Designed and built a 150-hour Botanical Noir culinary monograph featuring sub-pixel scroll choreography, a 92-dish filterable recipe drawer, and Field Notes stories.",
                "<strong>Archive &amp; Performance Engineering:</strong> Distilled 1,072 raw photos into 92 dark-canvas WebP studies via an automated CLI pipeline, cut 208 MB of bundle bloat, and engineered viewport-isolated SeasonalChambers to prevent mobile GPU bottlenecks.",
                "<strong>Trilingual Editorial Precision:</strong> Implemented EN / VI / CN localization using Noto Serif SC and Intl.Segmenter('zh-CN') for clean typographic scroll animations."
              ]
            }
          ]
        },
        "tier2": {
          "tag": "TIER 02 // ENTERPRISE CLIENT RETAINERS (2016 – 2025)",
          "title": "MULTI-YEAR COMMERCIAL TRACK RECORD // SENIOR OPERATIONAL RELIABILITY",
          "subtitle": "Institutional publishing discipline, multi-channel art direction, and high-volume commercial systems.",
          "items": [
            {
              "id": "client-hubbis",
              "timeframe": "2018 – 2025 // 5+ YEARS",
              "title": "HUBBIS (HONG KONG)",
              "role": "Senior Publishing & Editorial Systems Designer (Enterprise Retainer)",
              "domain": "High-Volume Financial Publishing & 0-Code Web Reader",
              "stack": [
                "Master Grid Systems",
                "Batch Publishing Workflows",
                "0-Code Digital Flipbook (JSON)"
              ],
              "case_url": "https://thuy-vu-designer.framer.website/work/hubbis",
              "bullets": [
                "<strong>Pattern-Driven Production (500+ Journals):</strong> Distilled recurring layouts across complex wealth management reports and macro infographics into reusable master grids, sustaining high-volume output across 5+ consecutive years.",
                "<strong>Deterministic Pre-Press QA:</strong> Enforced strict Swiss typographic rules and standardized production specs across large-format print runs to eliminate layout drift and misprints.",
                "<strong>0-Code Digital Flipbook Engine:</strong> Architected a lightweight, JSON-driven web reader enabling instant interactive publication distribution directly in browser without heavy PDF exports."
              ]
            },
            {
              "id": "client-growth-agency",
              "timeframe": "2016 – 2024 // MULTI-YEAR",
              "title": "THE GROWTH AGENCY (AUSTRALIA)",
              "role": "Creative Lead & Offshore Production Systems Coordinator",
              "domain": "Design Systems, Creative Ops & Conversion Funnels",
              "stack": [
                "Figma Design Systems",
                "Offshore SOPs & Batching",
                "Conversion UI/UX",
                "Python Automation"
              ],
              "case_url": "https://thuy-vu-designer.framer.website/work/the-growth-agency",
              "bullets": [
                "<strong>Modular Brand &amp; Design Systems:</strong> Directed 30+ brand identities, component libraries, and cross-channel campaign kits engineered for rapid asset reuse across Australian and UK markets.",
                "<strong>Offshore Creative Ops &amp; Batching:</strong> Coordinated an agile Ho Chi Minh City production squad using structured remote workflows and custom Python batch-processing scripts to hit tight agency sprint SLAs.",
                "<strong>Performance-Engineered Landers:</strong> Built high-converting acquisition funnels and modular marketing collateral tightly coupled with paid ad channels."
              ]
            },
            {
              "id": "client-vgs-shop",
              "timeframe": "2016 – 2020 // MULTI-YEAR",
              "title": "VGS SHOP (HOMESHOPPING & E-COMMERCE)",
              "role": "Senior E-Commerce UI & Broadcast Systems Designer",
              "domain": "High-Volume Digital Commerce & Broadcast Pipelines",
              "stack": [
                "Modular E-Commerce UI",
                "Broadcast Motion Templates",
                "Multi-SKU Packaging Specs"
              ],
              "case_url": "https://thuy-vu-designer.framer.website/work/vgs-shop",
              "bullets": [
                "<strong>100+ Conversion-Focused Landers:</strong> Standardized reusable web layout patterns across 100+ e-commerce pages (vgsshop.vn), contributing to a documented 30% lift in campaign sales volume.",
                "<strong>Templated Broadcast Motion Packages:</strong> Delivered daily on-air promotional graphics and commercial TV lower-thirds under strict live-broadcast deadlines using modular motion structures.",
                "<strong>Multi-SKU Packaging Standardization:</strong> Unified structural dielines, print specs, and physical box guidelines across diverse consumer product lines."
              ]
            },
            {
              "id": "client-australia-experiences",
              "timeframe": "AUG 2025 – DEC 2025",
              "title": "AUSTRALIA EXPERIENCES",
              "role": "Motion Systems & Brand Identity Specialist (Contract)",
              "domain": "Rapid Social Content Engine & Hospitality Branding",
              "stack": [
                "Modular Motion Templates",
                "Asset Triage Pipelines",
                "DaVinci Resolve & After Effects"
              ],
              "case_url": "https://thuy-vu-designer.framer.website/work/australia-experiences",
              "bullets": [
                "<strong>4-Hour Template-Driven Turnarounds:</strong> Ingested 2GB–10GB of raw multi-camera footage per project using structured asset sorting and pre-built modular templates to ship finished social videos within strict 4-hour windows.",
                "<strong>Scalable Social Brand Systems:</strong> Built modern visual identities, color tokens, and reusable social layout grids from scratch for Sydney-based hospitality businesses.",
                "<strong>Hybrid Speed-First Post-Production:</strong> Combined DaVinci Resolve color pipelines, After Effects motion typography templates, and rapid pacing workflows across TikTok, Instagram, and YouTube."
              ]
            }
          ]
        },
        "tier3": {
          "tag": "TIER 03 // APPLIED R&D, SPATIAL SIMULATION & MEDIA OPS",
          "title": "INNOVATION VAULT // EXPERIMENTAL LAB & BESPOKE ARCHIVE",
          "subtitle": "Bespoke CAD engineering, micro-automation pipelines, and specialized design solutions.",
          "clusters": [
            {
              "id": "cluster-spatial",
              "index": "CLUSTER 01",
              "title": "SPATIAL SIMULATION & DIGITAL TWINS",
              "nodes": [
                {
                  "title": "3D Data Metropolis",
                  "desc": "Interactive 60 FPS WebGL voxel city mapping quarterly corporate performance; features logarithmic height scaling and an underground negative-profit floor (Sink of Shame).",
                  "url": "https://thuy-vu-designer.framer.website/work/spatial-uiux-tactical-cad-systems"
                },
                {
                  "title": "3D Robotics Factory",
                  "desc": "Industrial 11-DOF robotic arm digital twin and spatial point cloud simulation showcasing real-time inverse kinematics and sensor telemetry in browser.",
                  "url": "https://thuy-vu-designer.framer.website/work/spatial-uiux-tactical-cad-systems"
                },
                {
                  "title": "Spatial UI/UX & Tactical CAD Systems",
                  "desc": "An enterprise Cybernetic Swiss Brutalism design system built with 1px CAD lines, 0px border-radius, and tactile planar elevations.",
                  "url": "https://thuy-vu-designer.framer.website/work/spatial-uiux-tactical-cad-systems"
                }
              ]
            },
            {
              "id": "cluster-media",
              "index": "CLUSTER 02",
              "title": "AUTONOMOUS MEDIA & TOOLING",
              "nodes": [
                {
                  "title": "Automated Media & Campaign Engine (AI Images, Auto-Banners & Video Ads)",
                  "desc": "Built an end-to-end production pipeline that cut product image prep from 3–5 mins to 1–3 secs (98% faster, -70% AI cost), automated 11 ad banner sizes (EN/KO/VI) into 1-click .zip exports, and shrank multi-ratio video campaign production from 3 days to ~2 hours (with 5–10 min A/B variations).",
                  "url": "https://thuy-vu-designer.framer.website/work/e2e-ai-image-pim-automation"
                },
                {
                  "title": "GPS Telemetry Regularization & Flipbook Reader",
                  "desc": "Specialized mathematical utilities including Ramer-Douglas-Peucker (RDP) path filtering and canvas flipbook rendering engines.",
                  "url": "https://thuy-vu-designer.framer.website/work/vibepath-gps-3d-map-pipeline"
                }
              ]
            },
            {
              "id": "cluster-boutique",
              "index": "CLUSTER 03",
              "title": "BOUTIQUE PACKAGING & IDENTITY ARCHIVE",
              "nodes": [
                {
                  "title": "Project 98 (Export Agribusiness)",
                  "desc": "Strategic brand identity and bilingual packaging system for Lam Dong export durians, engineered to meet strict Chinese customs import labeling; backed by custom Python file delivery automation.",
                  "url": "https://thuy-vu-designer.framer.website/work/project-98"
                },
                {
                  "title": "The Deer Project (Eco-Packaging Dielines)",
                  "desc": "Structural packaging engineering featuring load-bearing curved corners and interlocking glue-free die-cuts across 5 custom fast-food geometries.",
                  "url": "https://thuy-vu-designer.framer.website/work/the-deer-project"
                },
                {
                  "title": "Automated Packaging Foundry (13 Product Lines — Pre-Press & 3D Box Studio)",
                  "desc": "Built an automated pre-press and 3D box-preview tool to rebrand 13 appliance packaging sets (Gift Box, Carton, Manual) without opening InDesign—automating logo/margin fixes, passing 4 print checks (0 errors), and letting clients fold 3D boxes live in the browser.",
                  "url": "https://thuy-vu-designer.framer.website/work/automated-packaging-foundry"
                }
              ]
            }
          ]
        }
      },
      "tech_stack": {
        "prefix": "03 // CAPABILITY MATRIX & TOOLKIT",
        "heading": "TECHNICAL STACK & ECOSYSTEM",
        "subheading": "Four pillars bridging meticulous graphic design precision with automated engineering",
        "pillars": [
          {
            "title": "PUBLISHING & PRINT",
            "subtitle": "01 // EDITORIAL & PACKAGING",
            "tools": [
              "Adobe InDesign (Master)",
              "Adobe Illustrator",
              "Adobe Photoshop",
              "Figma Design System",
              "Pre-press Color Management",
              "Structural Dieline Engineering"
            ]
          },
          {
            "title": "VIDEO & MOTION",
            "subtitle": "02 // BROADCAST & AUTOMATION",
            "tools": [
              "DaVinci Resolve (Color/Audio)",
              "Adobe After Effects",
              "Adobe Premiere Pro",
              "Remotion 4.0 (Video-as-Code)",
              "FFmpeg Pipelines",
              "CapCut Studio"
            ]
          },
          {
            "title": "3D & WEB GRAPHICS",
            "subtitle": "03 // SPATIAL & CLIENT GPU",
            "tools": [
              "Three.js & WebGL",
              "React Three Fiber",
              "GSAP Motion Engine",
              "Framer CMS Architecture",
              "HTML5/CSS3 Canvas",
              "Blender 3D Modeling"
            ]
          },
          {
            "title": "AUTOMATION & CODE",
            "subtitle": "04 // AGENTIC & CLOUD PIPELINES",
            "tools": [
              "Python (FastAPI, Pillow, OpenCV)",
              "n8n Event Orchestrator",
              "Dify.ai Workflow Engine",
              "Docker Containers",
              "Zod Schema Validation",
              "Cloudflare R2 & Tunnels",
              "GitOps & CLI Pipelines"
            ]
          }
        ]
      },
      "radar_stack": {
        "tag": "// TELEMETRY MATRIX",
        "title": "FULLSTACK COMPETENCY RATIO",
        "legend_automation": "Automation",
        "legend_design": "Design",
        "legend_devops": "DevOps"
      },
      "education": {
        "prefix": "04 // ACCREDITATIONS & CERTIFICATIONS",
        "heading": "CONTINUOUS SKILL UPGRADES",
        "subheading": "Rigorous academic and technical credentialing in systems, AI, and languages",
        "items": [
          {
            "year": "2026",
            "title": "Python Fundamentals for Designers",
            "institution": "University of Michigan",
            "type": "TECHNICAL CERTIFICATION"
          },
          {
            "year": "2026",
            "title": "AI Agents and Agentic AI with Python & Generative AI",
            "institution": "Vanderbilt University",
            "type": "AI ARCHITECTURE"
          },
          {
            "year": "2024",
            "title": "HSK Level 5 Chinese Proficiency Certificate",
            "institution": "Peking University (北京大学)",
            "type": "LANGUAGE PROFICIENCY"
          },
          {
            "year": "2016",
            "title": "Bachelor's Degree — Multimedia Design Major",
            "institution": "University Degree (Hands-on Industry Execution)",
            "type": "FOUNDATIONAL DEGREE"
          }
        ]
      },
      "contact": {
        "prefix": "05 // TELEMETRY TRANSMISSION",
        "heading": "CONNECT & COLLABORATE",
        "subheading": "Direct communication line for enterprise consulting, spatial engineering, and automation",
        "email_label": "PRIMARY EMAIL",
        "email": "mizu2711@gmail.com",
        "phone_label": "SECURE TELEPHONE",
        "phone": "+84 979 203 507",
        "location_label": "BASE OF OPERATIONS",
        "location": "Ho Chi Minh City, Vietnam (Global Remote)",
        "copy_button": "COPY EMAIL",
        "copied_msg": "COPIED TO CLIPBOARD!",
        "links": [
          {
            "name": "PORTFOLIO",
            "url": "https://thuy-vu-designer.framer.website/",
            "tag": "FRAMER LIVE"
          },
          {
            "name": "PLATFORM",
            "url": "https://artificialcraft.space/",
            "tag": "SYSTEM HUB"
          },
          {
            "name": "LINKEDIN",
            "url": "https://www.linkedin.com/in/thuy-thu-vu-271190/",
            "tag": "PROFILE"
          },
          {
            "name": "GITHUB",
            "url": "https://github.com/mizublue2711",
            "tag": "CODE REPO"
          },
          {
            "name": "UNSPLASH",
            "url": "https://unsplash.com/@mizu2711",
            "tag": "PHOTO ARCHIVE"
          }
        ]
      },
      "footer": {
        "rights": "© 2026 THUY VU // MIZUBLUE2711. ALL RIGHTS RESERVED.",
        "spec": "ENGINEERED UNDER CYBERNETIC SWISS BRUTALISM • ZERO SOFT RADIUS • 60 FPS DETERMINISTIC CANVAS"
      },
      "radar_p5": {
        "tag": "// REAL-WORLD TELEMETRY BENCHMARKS",
        "title": "ITERATIVE SYSTEM SLA & TEST PASS RATES",
        "leg_pim": "AI PIM Pipeline",
        "leg_video": "Video-as-Code Engine",
        "leg_webgl": "Spatial UI/UX & CAD Systems"
      }
    },
    "vi": {
      "nav": {
        "status": "ONLINE // 60 FPS",
        "metrics": "01 // CHỈ SỐ",
        "experience": "02 // KINH NGHIỆM",
        "stack": "03 // KỸ THUẬT",
        "education": "04 // HỌC VẤN",
        "contact": "05 // LIÊN HỆ",
        "download_cv": "TẢI CV.PDF",
        "lang_label": "$ lang:"
      },
      "hero": {
        "telemetry": "HỆ THỐNG // ĐỊNH DANH // 2026.V3",
        "name": "VŨ THU THỦY",
        "full_name": "Vũ Thu Thủy (Thuy Vu)",
        "role": "Lead Creative Technologist (Product & Design Systems)",
        "specializations": "Sản phẩm số & WebGL • Hệ thống Đồ họa, Motion & UI Khả mở • Pipeline Python / AI Mô-đun",
        "experience_badge": "9+ NĂM KINH NGHIỆM // TỪ 2016",
        "summary": "9+ năm trực tiếp thiết kế và xây dựng hệ thống sản xuất đồ họa, UI và motion khối lượng lớn (500+ ấn phẩm tài chính, 100+ landing page TMĐT, 200+ video quảng cáo) song song với phát triển sản phẩm số tương tác. Từ giai đoạn chuẩn hóa master grid, bộ khung mẫu và xử lý hàng loạt trước khi có AI, đến việc đóng gói các quy luật đó thành Figma Design Systems, script Python/FastAPI, pipeline AI mô-đun (n8n/Dify), Remotion Video-as-Code và WebGL 60 FPS—rút ngắn 98% độ trễ xử lý tài nguyên và triệt tiêu chi phí render cloud.",
        "cta_portfolio": "XEM FRAMER PORTFOLIO",
        "cta_platform": "HỆ THỐNG ARTIFICIAL CRAFT",
        "cta_contact": "GỬI YÊU CẦU LIÊN HỆ"
      },
      "metrics": {
        "prefix": "01 // CHỈ SỐ LÀM VIỆC THỰC TẾ",
        "heading": "KẾT QUẢ VẬN HÀNH ĐO LƯỜNG ĐƯỢC",
        "subheading": "Các chỉ số thực chiến đã được chứng minh qua môi trường sản xuất của doanh nghiệp",
        "items": [
          {
            "val": "9+",
            "unit": "NĂM",
            "label": "Kinh nghiệm thực chiến",
            "desc": "Xử lý khối lượng tài nguyên hình ảnh lớn dưới các quy chuẩn kỹ thuật và tiến độ khắt khe."
          },
          {
            "val": "500+",
            "unit": "BÁO CÁO & BIỂU ĐỒ",
            "label": "Ấn phẩm tài chính",
            "desc": "Báo cáo tài chính phức tạp cho thị trường quản lý tài sản Hong Kong và quốc tế (Hubbis)."
          },
          {
            "val": "100+",
            "unit": "TRANG",
            "label": "Landing Page Bán Hàng",
            "desc": "Tối ưu UI/UX cho trang thương mại điện tử VGS Shop, đóng góp tăng trưởng doanh số tới +30%."
          },
          {
            "val": "200+",
            "unit": "VIDEO ADS",
            "label": "Đồ họa chuyển động",
            "desc": "Dựng video ngắn tốc độ cao (khung thời gian 4 tiếng/video), 70% có nhạc nền sản xuất riêng."
          },
          {
            "val": "-98%",
            "unit": "ĐỘ TRỄ PIM",
            "label": "Pipeline AI Xử lý Ảnh",
            "desc": "Tự động hóa quy trình quản lý ảnh sản phẩm AI, rút ngắn từ 3–5 phút xuống còn 1–3 giây mỗi tài nguyên."
          },
          {
            "val": "$0.00",
            "unit": "RENDER SERVER",
            "label": "Offload GPU Máy Khách",
            "desc": "Xây dựng các ứng dụng WebGL 3D chạy trực tiếp trên GPU máy khách, không tốn phí render cloud."
          }
        ]
      },
      "mindmap": {
        "tag": "// CẤU TRÚC LUỒNG VẬN HÀNH SẢN XUẤT",
        "title": "QUY TRÌNH SẢN XUẤT TẤT ĐỊNH 4 GIAI ĐOẠN",
        "node1_tag": "01 // KHẢO SÁT",
        "node1_title": "Giải mã Đề bài",
        "node1_b1": "• Rà soát Ràng buộc",
        "node1_b2": "• Ma trận Thị trường",
        "node1_b3": "• Phạm vi Kỹ thuật",
        "node1_out": "> WIREFRAME AST",
        "node2_tag": "02 // NGUYÊN MẪU",
        "node2_title": "Bản thiết kế Hình ảnh",
        "node2_b1": "• Hệ lưới 1px Swiss",
        "node2_b2": "• Đồ họa Động 60 FPS",
        "node2_b3": "• Shaders Không gian 3D",
        "node2_out": "> DESIGN TOKENS",
        "node3_tag": "03 // THỰC THI",
        "node3_title": "Động cơ Sản xuất",
        "node3_b1": "• Chế bản InDesign",
        "node3_b2": "• Lập trình Remotion",
        "node3_b3": "• Python / n8n / Zod",
        "node3_out": "> TÀI NGUYÊN TẤT ĐỊNH",
        "node4_tag": "04 // BÀN GIAO",
        "node4_title": "SLA Chuẩn Tuyệt đối",
        "node4_b1": "• Kiểm chuẩn Màu & In",
        "node4_b2": "• Offload GPU Máy khách",
        "node4_b3": "• Đồng bộ GitOps & PIM",
        "node4_out": "> TRIỂN KHAI RENDER $0",
        "footer_left": "[ TIÊU CHUẨN: CAD ĐỘ CHÍNH XÁC CAO ]",
        "footer_right": "[ VÒNG LẶP TỰ ĐỘNG HÓA LIÊN TỤC // 60 FPS ]"
      },
      "experience": {
        "prefix": "02 // KINH NGHIỆM LÀM VIỆC & KIẾN TRÚC SẢN XUẤT",
        "heading": "NHẬT KÝ SỰ NGHIỆP THỰC CHIẾN & DANH MỤC SẢN XUẤT 3 TẦNG",
        "subheading": "Hành trình 9 năm kết hợp công nghệ sáng tạo full-stack, vận hành doanh nghiệp dài hạn và tự động hóa R&D ứng dụng.",
        "labels": {
          "role": "CHỨC DANH",
          "entity": "ĐƠN VỊ",
          "domain": "LĨNH VỰC",
          "stack": "CÔNG NGHỆ",
          "live_demo": "XEM LIVE DEMO ↗",
          "case_study": "XEM CASE STUDY ↗",
          "cta_prefix": "[ KHO LƯU TRỮ // 11 CASE STUDY ]",
          "cta_banner": "KHÁM PHÁ TOÀN BỘ CASE STUDY TRÊN FRAMER ↗",
          "cta_url": "https://thuy-vu-designer.framer.website/"
        },
        "tier1": {
          "tag": "TẦNG 01 // SẢN PHẨM ĐỘC QUYỀN & CÔNG NGHỆ SÁNG TẠO (2025 – HIỆN TẠI)",
          "title": "ARTIFICIAL CRAFT LAB // NHÀ SÁNG LẬP & KỸ SƯ CÔNG NGHỆ SÁNG TẠO FULL-STACK",
          "subtitle": "Làm chủ trọn vẹn từ kiến trúc UI/UX, logic trạng thái hệ thống đến mã nguồn sản xuất.",
          "items": [
            {
              "id": "proj-puffy",
              "project_label": "DỰ ÁN 01",
              "timeframe": "2025 – HIỆN TẠI",
              "title": "PUFFY — SHOWROOM 3D & ĐỘNG CƠ SÁNG TẠO TỰ ĐỘNG",
              "role": "Kỹ sư Không gian 3D & Kiến trúc sư Full-Stack",
              "entity": "Artificial Craft Lab",
              "stack": [
                "Three.js",
                "WebGL 60 FPS",
                "GSAP",
                "Two-Tier Tactile Physics",
                ".glTF | .glb"
              ],
              "live_url": "https://enter-to-dream.artificialcraft.space/",
              "case_url": "https://thuy-vu-designer.framer.website/work/puffy-3d-creative-engine",
              "bullets": [
                "<strong>Vấn đề Giải quyết:</strong> Loại bỏ rào cản tâm lý khi mua nệm online & cắt giảm chi phí chụp ảnh studio tốn kém.",
                "<strong>Trải nghiệm Khách hàng:</strong> Thiết kế động cơ vật lý đàn hồi xúc giác, cho phép khách hàng nhấn và kiểm tra độ nảy thực tế của foam trực tiếp trên trình duyệt di động ở 60 FPS.",
                "<strong>Mặt cắt Bóc tách:</strong> Xây dựng cơ chế bóc tách mặt cắt tương tác, tách rời từng lớp lò xo túi, gel memory foam và vải làm mát chỉ với một cú click.",
                "<strong>Tự động hóa Marketing:</strong> Phát triển công cụ chụp ảnh canvas một chạm, xuất banner sản phẩm nền trong suốt độ phân giải cao kèm logo căn chỉnh tự động dưới 5 giây."
              ]
            },
            {
              "id": "proj-vibepath",
              "project_label": "DỰ ÁN 02",
              "timeframe": "2025 – HIỆN TẠI",
              "title": "VIBEPATH — NỀN TẢNG CREATOR STUDIO ĐA TAB",
              "role": "Kiến trúc sư UI/UX Sản phẩm & Kỹ sư Hệ thống",
              "entity": "Artificial Craft Lab",
              "stack": [
                "Next.js",
                "UI/UX Phức hợp",
                "Async State Locking",
                "FastAPI",
                "Cubic B-Spline",
                "Dify Co-Pilot"
              ],
              "live_url": "https://vibepath.artificialcraft.space/",
              "case_url": "https://thuy-vu-designer.framer.website/work/vibepath-gps-3d-map-pipeline",
              "bullets": [
                "<strong>Vấn đề Giải quyết:</strong> Chấm dứt 4–8 giờ làm animation bản đồ & gõ phụ đề thủ công cho travel vlogger.",
                "<strong>Khử nhiễu GPS:</strong> Ứng dụng thuật toán làm mượt cubic B-spline để biến các vết GPS điện thoại giật cục thành chuyển động camera điện ảnh mượt mà.",
                "<strong>Tốc độ Render:</strong> Rút ngắn quy trình render bản đồ hậu kỳ từ nửa ngày đặt keyframe After Effects thủ công xuống còn 45 giây tự động.",
                "<strong>Co-Pilot AI Song ngữ:</strong> Tích hợp pipeline ngôn ngữ tự động tạo phụ đề song ngữ Anh/Việt đồng bộ và mô tả video có cấu trúc tức thì."
              ]
            },
            {
              "id": "proj-remotion",
              "project_label": "DỰ ÁN 03",
              "timeframe": "2025 – HIỆN TẠI",
              "title": "ĐỘNG CƠ SẢN XUẤT VIDEO-AS-CODE TỰ ĐỘNG (REMOTION)",
              "role": "Kỹ sư Tự động hóa Sáng tạo",
              "entity": "Artificial Craft Lab",
              "stack": [
                "Remotion 4.0",
                "React",
                "TypeScript",
                "Strict Zod Schemas",
                "Headless GCP Cloud Run"
              ],
              "live_url": "https://auto-video-engine.artificialcraft.space/",
              "case_url": "https://thuy-vu-designer.framer.website/work/video-as-code-remotion-pipeline",
              "bullets": [
                "<strong>Vấn đề Giải quyết:</strong> Thay thế quy trình biên tập video thủ công lặp lại cho các chiến dịch e-commerce lớn.",
                "<strong>Đóng gói Hàng loạt:</strong> Thay thế việc kéo timeline After Effects thủ công bằng các React component điều khiển bằng code từ dữ liệu bảng tính.",
                "<strong>Triệt tiêu Sai lệch Thiết kế:</strong> Thực thi kiểm soát schema nghiêm ngặt, đảm bảo mỗi video sinh ra luôn tuân thủ chuẩn thương hiệu, phân cấp typography và bố cục.",
                "<strong>Render Đám mây Khả mở:</strong> Triển khai cụm render headless không máy chủ trên Google Cloud Run, xuất hàng loạt video quảng cáo 60 FPS sẵn sàng phát hành trong vài phút."
              ]
            },
            {
              "id": "proj-new-normal-vegan",
              "project_label": "DỰ ÁN 04",
              "timeframe": "2026",
              "title": "NEW NORMAL VEGAN — BOTANICAL NOIR EDITORIAL",
              "role": "Product Designer & Creative Technologist",
              "entity": "Độc lập / Artificial Craft Lab",
              "stack": [
                "Next.js 15",
                "React 19",
                "Framer Motion",
                "Tailwind CSS v4",
                "Cloudflare R2",
                "EN/VI/CN"
              ],
              "live_url": "https://new-normal-vegan.thuyvux.site/",
              "case_url": "https://thuy-vu-designer.framer.website/work/new-normal-vegan-editorial",
              "bullets": [
                "<strong>Kể chuyện Cuộn 4 Mùa Tương tác:</strong> Thiết kế và xây dựng ấn phẩm ẩm thực Botanical Noir 150 giờ với hoạt ảnh cuộn sub-pixel, ngăn kéo 92 công thức có bộ lọc và chuyên mục Field Notes.",
                "<strong>Kỹ thuật Lưu trữ &amp; Hiệu năng:</strong> Chắt lọc 1.072 ảnh gốc thành 92 bộ ảnh WebP nền tối qua CLI tự động, cắt giảm 208 MB dung lượng bundle và thiết kế SeasonalChamber cách ly viewport để tránh quá tải GPU di động.",
                "<strong>Đa ngôn ngữ Chuẩn Editorial:</strong> Tích hợp bản địa hóa EN / VI / CN sử dụng Noto Serif SC và Intl.Segmenter('zh-CN') để tách dòng tiêu đề tiếng Trung mượt mà khi cuộn."
              ]
            }
          ]
        },
        "tier2": {
          "tag": "TẦNG 02 // KHÁCH HÀNG DOANH NGHIỆP DÀI HẠN (2016 – 2025)",
          "title": "BỀ DÀY THƯƠNG MẠI NHIỀU NĂM // ĐỘ TIN CẬY VẬN HÀNH CẤP CAO",
          "subtitle": "Kỷ luật xuất bản định chế, chỉ đạo nghệ thuật đa kênh và hệ thống sản xuất thương mại khối lượng lớn.",
          "items": [
            {
              "id": "client-hubbis",
              "timeframe": "2018 – 2025 // 5+ NĂM",
              "title": "HUBBIS (HONG KONG)",
              "role": "Senior Designer Hệ thống Xuất bản & Biên tập (Đối tác Doanh nghiệp)",
              "domain": "Xuất bản Tài chính Khối lượng lớn & Trình đọc Web 0-Code",
              "stack": [
                "Hệ thống Master Grid",
                "Quy trình Xuất bản Hàng loạt",
                "Flipbook Số 0-Code (JSON)"
              ],
              "case_url": "https://thuy-vu-designer.framer.website/work/hubbis",
              "bullets": [
                "<strong>Hệ thống hóa Sản xuất (500+ Ấn phẩm):</strong> Chuẩn hóa các mẫu bố cục lặp lại từ dữ liệu quản lý tài sản và biểu đồ kinh tế vĩ mô thành bộ Master Grid tái sử dụng suốt 5+ năm liên tiếp.",
                "<strong>Kiểm chuẩn Xuất bản Tất định:</strong> Áp dụng kỷ luật hệ lưới Swiss typography và quy chuẩn kỹ thuật nghiêm ngặt để triệt tiêu sai lệch dàn trang và lỗi in ấn trên các ấn phẩm khổ lớn.",
                "<strong>Động cơ Flipbook Số 0-Code:</strong> Kiến trúc hóa trình đọc web gọn nhẹ chạy bằng JSON, giúp phát hành ấn phẩm tương tác tức thì trên trình duyệt mà không cần xuất file PDF nặng."
              ]
            },
            {
              "id": "client-growth-agency",
              "timeframe": "2016 – 2024 // NHIỀU NĂM",
              "title": "THE GROWTH AGENCY (AUSTRALIA)",
              "role": "Creative Lead & Điều phối Hệ thống Sản xuất Offshore",
              "domain": "Design System, Creative Ops & Phễu Chuyển đổi",
              "stack": [
                "Figma Design Systems",
                "SOP & Batching Offshore",
                "Conversion UI/UX",
                "Python Automation"
              ],
              "case_url": "https://thuy-vu-designer.framer.website/work/the-growth-agency",
              "bullets": [
                "<strong>Hệ thống Nhận diện &amp; Design System Mô-đun:</strong> Dẫn dắt hơn 30 bộ nhận diện thương hiệu, thư viện component và bộ tài nguyên đa kênh tối ưu cho việc tái sử dụng nhanh tại thị trường Úc và Anh.",
                "<strong>Vận hành Creative Ops &amp; Xử lý Hàng loạt:</strong> Điều phối đội ngũ sản xuất tại TP.HCM theo quy trình SOP từ xa kết hợp các script Python tự động xử lý file hàng loạt để đáp ứng đúng SLA sprint khắt khe của agency.",
                "<strong>Hệ thống Landing Page Chuyển đổi:</strong> Thiết kế các phễu chuyển đổi và tài nguyên chiến dịch dạng mô-đun gắn kết trực tiếp với các kênh quảng cáo trả phí."
              ]
            },
            {
              "id": "client-vgs-shop",
              "timeframe": "2016 – 2020 // NHIỀU NĂM",
              "title": "VGS SHOP (HOMESHOPPING & E-COMMERCE)",
              "role": "Senior Designer Hệ thống TMĐT & Đồ họa Phát sóng",
              "domain": "Thương mại Điện tử Khối lượng lớn & Phát sóng Truyền hình",
              "stack": [
                "UI TMĐT Mô-đun",
                "Template Motion Phát sóng",
                "Quy chuẩn Bao bì Đa SKU"
              ],
              "case_url": "https://thuy-vu-designer.framer.website/work/vgs-shop",
              "bullets": [
                "<strong>100+ Landing Page Tối ưu Chuyển đổi:</strong> Chuẩn hóa các mẫu bố cục web tái sử dụng trên hơn 100 trang bán hàng (vgsshop.vn), góp phần tăng trưởng doanh số chiến dịch được ghi nhận tới 30%.",
                "<strong>Gói Đồ họa Phát sóng Theo Khung mẫu:</strong> Sản xuất đồ họa khuyến mãi lên sóng và thanh thông tin truyền hình thương mại dưới áp lực tiến độ phát sóng hằng ngày nhờ cấu trúc motion dạng module.",
                "<strong>Chuẩn hóa Bao bì Đa SKU:</strong> Đồng bộ hóa khuôn bế (dieline), quy cách in ấn và hướng dẫn đóng gói vật lý cho hàng loạt dòng sản phẩm tiêu dùng."
              ]
            },
            {
              "id": "client-australia-experiences",
              "timeframe": "08/2025 – 12/2025",
              "title": "AUSTRALIA EXPERIENCES",
              "role": "Chuyên viên Hệ thống Motion & Nhận diện Thương hiệu (Hợp đồng)",
              "domain": "Sản xuất Nội dung Social Tốc độ cao & Thương hiệu Du lịch",
              "stack": [
                "Template Motion Mô-đun",
                "Quy trình Phân loại Tư liệu",
                "DaVinci Resolve & After Effects"
              ],
              "case_url": "https://thuy-vu-designer.framer.website/work/australia-experiences",
              "bullets": [
                "<strong>Quy trình Đóng gói 4 Giờ Bằng Template:</strong> Phân loại 2GB–10GB tư liệu thô đa góc máy mỗi dự án và đẩy vào hệ thống khung mẫu dựng sẵn để xuất video social hoàn chỉnh trong khung thời gian 4 giờ.",
                "<strong>Hệ thống Nhận diện Social Khả mở:</strong> Xây dựng từ đầu bộ nhận diện, bảng màu và hệ lưới bố cục mạng xã hội tái sử dụng được cho các doanh nghiệp lưu trú tại Sydney.",
                "<strong>Hậu kỳ Đa công cụ Tối ưu Tốc độ:</strong> Kết hợp luồng chỉnh màu trên DaVinci Resolve với các mẫu typography chuyển động trên After Effects để xuất bản đa kênh TikTok, Instagram và YouTube."
              ]
            }
          ]
        },
        "tier3": {
          "tag": "TẦNG 03 // R&D ỨNG DỤNG, MÔ PHỎNG KHÔNG GIAN & MEDIA OPS",
          "title": "INNOVATION VAULT // PHÒNG LAB THỬ NGHIỆM & LƯU TRỮ ĐẶC THÙ",
          "subtitle": "Kỹ thuật CAD đặc thù, pipeline tự động hóa vi mô và giải pháp thiết kế chuyên biệt.",
          "clusters": [
            {
              "id": "cluster-spatial",
              "index": "CỤM 01",
              "title": "MÔ PHỎNG KHÔNG GIAN & DIGITAL TWINS",
              "nodes": [
                {
                  "title": "3D Data Metropolis",
                  "desc": "Đô thị Voxel WebGL 60 FPS trực quan hóa hiệu suất tài chính theo quý; tích hợp thang chiều cao logarit và tầng hầm báo lỗ âm sàn (Sink of Shame).",
                  "url": "https://thuy-vu-designer.framer.website/work/spatial-uiux-tactical-cad-systems"
                },
                {
                  "title": "3D Robotics Factory",
                  "desc": "Digital Twin cánh tay robot công nghiệp 11-DOF và mô phỏng đám mây điểm không gian trình diễn động học ngược và cảm biến thời gian thực trên trình duyệt.",
                  "url": "https://thuy-vu-designer.framer.website/work/spatial-uiux-tactical-cad-systems"
                },
                {
                  "title": "Spatial UI/UX & Tactical CAD Systems",
                  "desc": "Hệ thống thiết kế Cybernetic Swiss Brutalism cấp doanh nghiệp với đường nét CAD 1px, bo góc 0px và phân tầng mặt phẳng trực quan.",
                  "url": "https://thuy-vu-designer.framer.website/work/spatial-uiux-tactical-cad-systems"
                }
              ]
            },
            {
              "id": "cluster-media",
              "index": "CỤM 02",
              "title": "TỰ ĐỘNG HÓA MEDIA & CÔNG CỤ",
              "nodes": [
                {
                  "title": "Automated Media & Campaign Engine (AI Images, Auto-Banners & Video Ads)",
                  "desc": "Xây dựng quy trình tự động rút ngắn xử lý ảnh sản phẩm từ 3–5 phút xuống 1–3 giây (nhanh hơn 98%, giảm 70% chi phí AI), xuất 11 kích thước banner (EN/KO/VI) chỉ với 1 cú click, và rút thời gian làm chiến dịch video đa tỷ lệ từ 3 ngày xuống ~2 giờ (tạo biến thể A/B trong 5–10 phút).",
                  "url": "https://thuy-vu-designer.framer.website/work/e2e-ai-image-pim-automation"
                },
                {
                  "title": "GPS Telemetry Regularization & Flipbook Reader",
                  "desc": "Bộ công cụ toán học chuyên biệt gồm thuật toán lọc đường đi Ramer-Douglas-Peucker (RDP) và trình đọc sách lật trang trên canvas.",
                  "url": "https://thuy-vu-designer.framer.website/work/vibepath-gps-3d-map-pipeline"
                }
              ]
            },
            {
              "id": "cluster-boutique",
              "index": "CỤM 03",
              "title": "LƯU TRỮ BAO BÌ & NHẬN DIỆN ĐẶC THÙ",
              "nodes": [
                {
                  "title": "Project 98 (Export Agribusiness)",
                  "desc": "Chiến lược nhận diện thương hiệu và bao bì song ngữ cho sầu riêng Lâm Đồng xuất khẩu đạt chuẩn nhãn mác hải quan Trung Quốc; tích hợp script Python tự động giao nhận file.",
                  "url": "https://thuy-vu-designer.framer.website/work/project-98"
                },
                {
                  "title": "The Deer Project (Eco-Packaging Dielines)",
                  "desc": "Kỹ thuật hóa cấu trúc bao bì sinh thái với góc bo cong chịu lực và ngàm khóa gài không keo dán trên 5 hình khối đồ ăn nhanh riêng biệt.",
                  "url": "https://thuy-vu-designer.framer.website/work/the-deer-project"
                },
                {
                  "title": "Automated Packaging Foundry (13 Product Lines — Pre-Press & 3D Box Studio)",
                  "desc": "Xây dựng công cụ tự động chuyển đổi nhận diện cho 13 bộ bao bì gia dụng (Hộp quà, Thùng carton, Sách hướng dẫn) không cần mở InDesign—tự động thay logo, căn lề, vượt qua 4 bước kiểm lỗi in ấn (0 lỗi) và cho phép khách gấp mở hộp 3D trực tiếp trên web.",
                  "url": "https://thuy-vu-designer.framer.website/work/automated-packaging-foundry"
                }
              ]
            }
          ]
        }
      },
      "tech_stack": {
        "prefix": "03 // MA TRẬN NĂNG LỰC & CÔNG CỤ",
        "heading": "BỘ CÔNG CỤ & KỸ THUẬT",
        "subheading": "4 trụ cột giao thoa giữa kỷ luật đồ họa chính xác và kỹ thuật tự động hóa",
        "pillars": [
          {
            "title": "THIẾT KẾ & BÁO CHÍ",
            "subtitle": "01 // XUẤT BẢN & BAO BÌ",
            "tools": [
              "Adobe InDesign (Master)",
              "Adobe Illustrator",
              "Adobe Photoshop",
              "Figma Design System",
              "Pre-press Color Management",
              "Kỹ thuật Rập Bao Bì (Dieline)"
            ]
          },
          {
            "title": "SẢN XUẤT VIDEO & MOTION",
            "subtitle": "02 // TRUYỀN HÌNH & TỰ ĐỘNG HÓA",
            "tools": [
              "DaVinci Resolve (Color/Audio)",
              "Adobe After Effects",
              "Adobe Premiere Pro",
              "Remotion 4.0 (Video-as-Code)",
              "FFmpeg Pipelines",
              "CapCut Studio"
            ]
          },
          {
            "title": "3D & ĐỒ HỌA WEB",
            "subtitle": "03 // KHÔNG GIAN & GPU MÁY KHÁCH",
            "tools": [
              "Three.js & WebGL",
              "React Three Fiber",
              "GSAP Motion Engine",
              "Framer CMS Architecture",
              "HTML5/CSS3 Canvas",
              "Blender 3D Modeling"
            ]
          },
          {
            "title": "TỰ ĐỘNG HÓA & LẬP TRÌNH",
            "subtitle": "04 // AGENTIC & PIPELINE ĐÁM MÂY",
            "tools": [
              "Python (FastAPI, Pillow, OpenCV)",
              "n8n Event Orchestrator",
              "Dify.ai Workflow Engine",
              "Docker Containers",
              "Zod Schema Validation",
              "Cloudflare R2 & Tunnels",
              "GitOps & CLI Pipelines"
            ]
          }
        ]
      },
      "radar_stack": {
        "tag": "// MA TRẬN ĐỊNH LƯỢNG",
        "title": "TỶ LỆ NĂNG LỰC TOÀN DIỆN",
        "legend_automation": "Tự động hóa",
        "legend_design": "Thiết kế đồ họa",
        "legend_devops": "Hạ tầng & DevOps"
      },
      "education": {
        "prefix": "04 // HỌC VẤN & CHỨNG CHỈ NÂNG CẤP",
        "heading": "CHỨNG NHẬN CHUYÊN MÔN & ĐÀO TẠO",
        "subheading": "Không ngừng nâng cấp kiến thức hệ thống, trí tuệ nhân tạo và ngoại ngữ",
        "items": [
          {
            "year": "2026",
            "title": "Python Fundamentals for Designers",
            "institution": "University of Michigan",
            "type": "CHỨNG CHỈ KỸ THUẬT"
          },
          {
            "year": "2026",
            "title": "AI Agents and Agentic AI with Python & Generative AI",
            "institution": "Vanderbilt University",
            "type": "KIẾN TRÚC AI AGENTS"
          },
          {
            "year": "2024",
            "title": "Chứng chỉ Tiếng Trung HSK Cấp 5",
            "institution": "Đại học Bắc Kinh (Peking University)",
            "type": "NGOẠI NGỮ QUỐC TẾ"
          },
          {
            "year": "2016",
            "title": "Cử nhân — Chuyên ngành Thiết kế Đa phương tiện",
            "institution": "Bằng Cử nhân Đại học (Thực chiến từ 2016)",
            "type": "NỀN TẢNG CHUYÊN NGÀNH"
          }
        ]
      },
      "contact": {
        "prefix": "05 // TRUYỀN PHÁT TÍN HIỆU",
        "heading": "KẾT NỐI & HỢP TÁC",
        "subheading": "Kênh liên lạc trực tiếp cho các dự án tư vấn doanh nghiệp, đồ họa 3D và tự động hóa",
        "email_label": "EMAIL CHÍNH",
        "email": "mizu2711@gmail.com",
        "phone_label": "SỐ ĐIỆN THOẠI TRỰC TIẾP",
        "phone": "+84 979 203 507",
        "location_label": "ĐỊA BÀN HOẠT ĐỘNG",
        "location": "TP. Hồ Chí Minh, Việt Nam (Làm việc từ xa toàn cầu)",
        "copy_button": "SAO CHÉP EMAIL",
        "copied_msg": "ĐÃ SAO CHÉP EMAIL!",
        "links": [
          {
            "name": "PORTFOLIO",
            "url": "https://thuy-vu-designer.framer.website/",
            "tag": "FRAMER LIVE"
          },
          {
            "name": "PLATFORM",
            "url": "https://artificialcraft.space/",
            "tag": "SYSTEM HUB"
          },
          {
            "name": "LINKEDIN",
            "url": "https://www.linkedin.com/in/thuy-thu-vu-271190/",
            "tag": "HỒ SƠ"
          },
          {
            "name": "GITHUB",
            "url": "https://github.com/mizublue2711",
            "tag": "MÃ NGUỒN"
          },
          {
            "name": "UNSPLASH",
            "url": "https://unsplash.com/@mizu2711",
            "tag": "ẢNH CHỤP"
          }
        ]
      },
      "footer": {
        "rights": "© 2026 VŨ THU THỦY // MIZUBLUE2711. TOÀN BỘ QUYỀN ĐƯỢC BẢO LƯU.",
        "spec": "THIẾT KẾ THEO CYBERNETIC SWISS BRUTALISM • ZERO SOFT RADIUS • CANVAS 60 FPS ĐỒNG BỘ"
      },
      "radar_p5": {
        "tag": "// ĐO LƯỜNG HỆ THỐNG THỰC TẾ",
        "title": "SLA VẬN HÀNH THỰC TẾ & TỶ LỆ TEST PASS",
        "leg_pim": "Pipeline AI Xử lý Ảnh PIM",
        "leg_video": "Động cơ Video-as-Code",
        "leg_webgl": "Spatial UI/UX & Hệ thống CAD"
      }
    }
  };

  cvData = FALLBACK_DATA;

  // Try fetching external JSON (for dynamic updates if served over HTTP)
  fetch('cv-data.json')
    .then((res) => {
      if (res.ok) return res.json();
      throw new Error('Fallback to embedded');
    })
    .then((data) => {
      cvData = data;
      renderCurrentLanguage();
    })
    .catch(() => {
      // Retain embedded fallback
      renderCurrentLanguage();
    });

  // Render Tier 1: Proprietary Products & Creative Tech (Page 3)
  function renderExperienceTier1(exp) {
    if (!exp || !exp.tier1) return '';
    const labels = exp.labels || {};
    const tier1Cards = (exp.tier1.items || [])
      .map(
        (item) => `
          <article class="career-card career-card-tier1 chamfer-tr cv-lego-block" id="${item.id}">
            <div class="career-card-head">
              <div class="career-head-badges">
                <span class="career-timeframe-badge">[ ${item.timeframe} ]</span>
                <span class="career-project-badge">${item.project_label}</span>
              </div>
              <div class="career-head-links">
                ${
                  item.live_url
                    ? `<a href="${item.live_url}" target="_blank" rel="noopener noreferrer" class="showcase-link-live">${labels.live_demo || 'LIVE DEMO ↗'}</a>`
                    : ''
                }
                <a href="${item.case_url}" target="_blank" rel="noopener noreferrer" class="showcase-link-case">${labels.case_study || 'CASE STUDY ↗'}</a>
              </div>
            </div>
            <h4 class="career-card-title">${item.title}</h4>
            <div class="career-meta-grid">
              <div class="career-meta-cell">
                <span class="career-meta-label">${labels.role || 'ROLE'}</span>
                <span class="career-meta-val">${item.role}</span>
              </div>
              <div class="career-meta-cell">
                <span class="career-meta-label">${labels.entity || 'ENTITY'}</span>
                <span class="career-meta-val">${item.entity}</span>
              </div>
            </div>
            <div class="career-stack-row">
              <span class="career-stack-label">${labels.stack || 'STACK'}:</span>
              <div class="showcase-tags">
                ${(item.stack || []).map((t) => `<span class="showcase-tag">${t}</span>`).join('')}
              </div>
            </div>
            <ul class="career-bullets">
              ${(item.bullets || []).map((b) => `<li>${b}</li>`).join('')}
            </ul>
          </article>
        `
      )
      .join('');

    return `
      <div class="showcase-tier-block showcase-tier-1">
        <div class="showcase-tier-header cv-lego-block">
          <div class="showcase-tier-meta">
            <span class="showcase-tier-tag">${exp.tier1.tag}</span>
            <h3 class="showcase-tier-title">${exp.tier1.title}</h3>
          </div>
          <p class="showcase-tier-subtitle">${exp.tier1.subtitle}</p>
        </div>
        <div class="career-tier1-list">
          ${tier1Cards}
        </div>
      </div>
    `;
  }

  // Render Tier 2: Enterprise Client Retainers (Page 4)
  function renderExperienceTier2(exp) {
    if (!exp || !exp.tier2) return '';
    const labels = exp.labels || {};
    const tier2Cards = (exp.tier2.items || [])
      .map(
        (item) => `
          <article class="career-card career-card-tier2 chamfer-tr cv-lego-block" id="${item.id}">
            <div class="career-card-head">
              <div class="career-head-badges">
                <span class="career-timeframe-badge career-timeframe-indigo badge-purple">[ ${item.timeframe} ]</span>
              </div>
              <div class="career-head-links">
                <a href="${item.case_url}" target="_blank" rel="noopener noreferrer" class="showcase-link-case showcase-link-case-indigo">${labels.case_study || 'CASE STUDY ↗'}</a>
              </div>
            </div>
            <h4 class="career-card-title">${item.title}</h4>
            <div class="career-meta-grid career-meta-grid-stack">
              <div class="career-meta-cell">
                <span class="career-meta-label career-meta-label-indigo">${labels.role || 'ROLE'}</span>
                <span class="career-meta-val">${item.role}</span>
              </div>
              <div class="career-meta-cell">
                <span class="career-meta-label career-meta-label-indigo">${labels.domain || 'DOMAIN'}</span>
                <span class="career-meta-val">${item.domain}</span>
              </div>
            </div>
            <div class="career-stack-row">
              <span class="career-stack-label">${labels.stack || 'STACK'}:</span>
              <div class="showcase-tags">
                ${(item.stack || []).map((t) => `<span class="showcase-tag">${t}</span>`).join('')}
              </div>
            </div>
            <ul class="career-bullets career-bullets-indigo">
              ${(item.bullets || []).map((b) => `<li>${b}</li>`).join('')}
            </ul>
          </article>
        `
      )
      .join('');

    return `
      <div class="showcase-tier-block showcase-tier-2">
        <div class="showcase-tier-header showcase-tier-header-indigo cv-lego-block">
          <div class="showcase-tier-meta">
            <span class="showcase-tier-tag showcase-tier-tag-indigo">${exp.tier2.tag}</span>
            <h3 class="showcase-tier-title">${exp.tier2.title}</h3>
          </div>
          <p class="showcase-tier-subtitle">${exp.tier2.subtitle}</p>
        </div>
        <div class="career-tier2-grid">
          ${tier2Cards}
        </div>
      </div>
    `;
  }

  // Render Tier 3: Innovation Vault & Framer Archive CTA (Page 5)
  function renderExperienceTier3(exp) {
    if (!exp || !exp.tier3) return '';
    const labels = exp.labels || {};
    const tier3Clusters = (exp.tier3.clusters || [])
      .map(
        (cluster) => `
          <div class="vault-cluster cv-lego-block" id="${cluster.id}">
            <div class="vault-cluster-header">
              <span class="vault-cluster-index">${cluster.index}</span>
              <h4 class="vault-cluster-title">${cluster.title}</h4>
            </div>
            <div class="vault-nodes-list">
              ${(cluster.nodes || [])
                .map(
                  (node) => `
                  <a href="${node.url}" target="_blank" rel="noopener noreferrer" class="vault-node">
                    <div class="vault-node-head">
                      <span class="vault-node-title">${node.title}</span>
                      <span class="vault-node-arrow">↗</span>
                    </div>
                    <p class="vault-node-desc">${node.desc}</p>
                  </a>
                `
                )
                .join('')}
            </div>
          </div>
        `
      )
      .join('');

    return `
      <div class="showcase-tier-block showcase-tier-3 cv-lego-block">
        <div class="showcase-tier-header showcase-tier-header-vault cv-lego-block">
          <div class="showcase-tier-meta">
            <span class="showcase-tier-tag">${exp.tier3.tag}</span>
            <h3 class="showcase-tier-title">${exp.tier3.title}</h3>
          </div>
          <p class="showcase-tier-subtitle">${exp.tier3.subtitle}</p>
        </div>
        <div class="showcase-vault-grid">
          ${tier3Clusters}
        </div>
      </div>

      <a href="${labels.cta_url || 'https://thuy-vu-designer.framer.website/'}" target="_blank" rel="noopener noreferrer" class="showcase-cta-bar chamfer-tr cv-lego-block">
        <span class="showcase-cta-prefix">${labels.cta_prefix || '[ FULL ARCHIVE // 11 CASE STUDIES ]'}</span>
        <span class="showcase-cta-label">${labels.cta_banner || 'EXPLORE FULL CASE STUDIES ON FRAMER ↗'}</span>
      </a>
    `;
  }

  // Language Switcher handler
  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'vi') return;
    currentLang = lang;
    localStorage.setItem('cv_lang_pref', lang);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      if (btn.dataset.lang === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    renderCurrentLanguage();
  }

  // Render language texts dynamically without scroll reset or canvas reload
  function renderCurrentLanguage() {
    if (!cvData || !cvData[currentLang]) return;
    const d = cvData[currentLang];

    // Navigation
    document.querySelectorAll('[data-key="nav.status"]').forEach((el) => (el.textContent = d.nav.status));
    document.querySelectorAll('[data-key="nav.metrics"]').forEach((el) => (el.textContent = d.nav.metrics));
    document.querySelectorAll('[data-key="nav.experience"]').forEach((el) => (el.textContent = d.nav.experience));
    document.querySelectorAll('[data-key="nav.stack"]').forEach((el) => (el.textContent = d.nav.stack));
    document.querySelectorAll('[data-key="nav.education"]').forEach((el) => (el.textContent = d.nav.education));
    document.querySelectorAll('[data-key="nav.contact"]').forEach((el) => (el.textContent = d.nav.contact));
    document.querySelectorAll('[data-key="nav.download_cv"]').forEach((el) => (el.textContent = d.nav.download_cv));

    // Hero
    document.querySelector('[data-key="hero.telemetry"]').textContent = d.hero.telemetry;
    document.querySelector('[data-key="hero.name"]').textContent = d.hero.name;
    document.querySelector('[data-key="hero.role"]').textContent = d.hero.role;
    document.querySelector('[data-key="hero.specializations"]').textContent = d.hero.specializations;
    document.querySelector('[data-key="hero.experience_badge"]').textContent = d.hero.experience_badge;
    document.querySelector('[data-key="hero.summary"]').textContent = d.hero.summary;
    document.querySelector('[data-key="hero.cta_portfolio"]').textContent = d.hero.cta_portfolio;
    document.querySelector('[data-key="hero.cta_platform"]').textContent = d.hero.cta_platform;
    document.querySelector('[data-key="hero.cta_contact"]').textContent = d.hero.cta_contact;

    // Metrics
    document.querySelector('[data-key="metrics.prefix"]').textContent = d.metrics.prefix;
    document.querySelector('[data-key="metrics.heading"]').textContent = d.metrics.heading;
    document.querySelector('[data-key="metrics.subheading"]').textContent = d.metrics.subheading;

    const metricsContainer = document.getElementById('metrics-container');
    if (metricsContainer) {
      metricsContainer.innerHTML = d.metrics.items
        .map(
          (m) => `
        <div class="metric-card chamfer-tr cv-lego-block">
          <div class="metric-header">
            <span class="metric-val metric-value metric-number">${m.val}</span>
            <span class="metric-unit">${m.unit}</span>
          </div>
          <div class="metric-label">${m.label}</div>
          <p class="metric-desc">${m.desc}</p>
        </div>
      `
        )
        .join('');
    }

    // Experience & 3-Tier Production Showcase (Discrete Pages 3, 4, 5)
    document.querySelector('[data-key="experience.prefix"]').textContent = d.experience.prefix;
    document.querySelector('[data-key="experience.heading"]').textContent = d.experience.heading;
    document.querySelector('[data-key="experience.subheading"]').textContent = d.experience.subheading;

    const tier1Container = document.getElementById('experience-tier1-container');
    if (tier1Container) {
      tier1Container.innerHTML = renderExperienceTier1(d.experience);
    }
    const tier2Container = document.getElementById('experience-tier2-container');
    if (tier2Container) {
      tier2Container.innerHTML = renderExperienceTier2(d.experience);
    }
    const tier3Container = document.getElementById('experience-tier3-container');
    if (tier3Container) {
      tier3Container.innerHTML = renderExperienceTier3(d.experience);
    }

    // Tech Stack
    document.querySelector('[data-key="tech_stack.prefix"]').textContent = d.tech_stack.prefix;
    document.querySelector('[data-key="tech_stack.heading"]').textContent = d.tech_stack.heading;
    document.querySelector('[data-key="tech_stack.subheading"]').textContent = d.tech_stack.subheading;

    const stackContainer = document.getElementById('stack-container');
    if (stackContainer) {
      stackContainer.innerHTML = d.tech_stack.pillars
        .map(
          (p) => `
        <div class="stack-pillar-card chamfer-tr cv-lego-block">
          <span class="pillar-subtitle">${p.subtitle}</span>
          <h4 class="pillar-title">${p.title}</h4>
          <ul class="pillar-tools-list">
            ${p.tools.map((t) => `<li class="tool-badge-item">${t}</li>`).join('')}
          </ul>
        </div>
      `
        )
        .join('');
    }

    // Education
    document.querySelector('[data-key="education.prefix"]').textContent = d.education.prefix;
    document.querySelector('[data-key="education.heading"]').textContent = d.education.heading;
    document.querySelector('[data-key="education.subheading"]').textContent = d.education.subheading;

    const eduContainer = document.getElementById('education-container');
    if (eduContainer) {
      eduContainer.innerHTML = d.education.items
        .map(
          (edu) => `
        <div class="edu-card chamfer-tr cv-lego-block">
          <span class="edu-type-tag">${edu.type}</span>
          <span class="edu-year">${edu.year}</span>
          <h4 class="edu-title">${edu.title}</h4>
          <div class="edu-institution">► ${edu.institution}</div>
        </div>
      `
        )
        .join('');
    }

    // Contact
    document.querySelector('[data-key="contact.prefix"]').textContent = d.contact.prefix;
    document.querySelector('[data-key="contact.heading"]').textContent = d.contact.heading;
    document.querySelector('[data-key="contact.subheading"]').textContent = d.contact.subheading;
    document.querySelector('[data-key="contact.email_label"]').textContent = d.contact.email_label;
    document.querySelector('[data-key="contact.phone_label"]').textContent = d.contact.phone_label;
    document.querySelector('[data-key="contact.location_label"]').textContent = d.contact.location_label;
    document.querySelector('[data-key="contact.location"]').textContent = d.contact.location;
    document.querySelector('[data-key="contact.copy_button"]').textContent = d.contact.copy_button;

    const channelsContainer = document.getElementById('channels-container');
    if (channelsContainer) {
      channelsContainer.innerHTML = d.contact.links
        .map(
          (link) => `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="channel-link-card chamfer-tr cv-lego-block">
          <span class="channel-name">${link.name}</span>
          <span class="channel-tag">[ ${link.tag} ] ↗</span>
        </a>
      `
        )
        .join('');
    }

    // Footer
    document.querySelector('[data-key="footer.rights"]').textContent = d.footer.rights;
    document.querySelector('[data-key="footer.spec"]').textContent = d.footer.spec;

    // Radar Charts (Telemetry Spectrum & Competency Ratio)
    const radarStackTag = document.querySelector('[data-key="radar_stack.tag"]');
    if (radarStackTag && d.radar_stack) radarStackTag.textContent = d.radar_stack.tag;
    const radarStackTitle = document.querySelector('[data-key="radar_stack.title"]');
    if (radarStackTitle && d.radar_stack) radarStackTitle.textContent = d.radar_stack.title;

    const legAuto = document.querySelector('[data-key="radar.legend_automation"]');
    if (legAuto && d.radar_stack) legAuto.textContent = d.radar_stack.legend_automation;
    const legDesign = document.querySelector('[data-key="radar.legend_design"]');
    if (legDesign && d.radar_stack) legDesign.textContent = d.radar_stack.legend_design;
    const legDevops = document.querySelector('[data-key="radar.legend_devops"]');
    if (legDevops && d.radar_stack) legDevops.textContent = d.radar_stack.legend_devops;

    // Page 5 Radar Chart (System Operational Benchmarks)
    const radarP5Tag = document.querySelector('[data-key="radar_p5.tag"]');
    if (radarP5Tag && d.radar_p5) radarP5Tag.textContent = d.radar_p5.tag;
    const radarP5Title = document.querySelector('[data-key="radar_p5.title"]');
    if (radarP5Title && d.radar_p5) radarP5Title.textContent = d.radar_p5.title;

    const legPim = document.querySelector('[data-key="radar_p5.leg_pim"]');
    if (legPim && d.radar_p5) legPim.textContent = d.radar_p5.leg_pim;
    const legVideo = document.querySelector('[data-key="radar_p5.leg_video"]');
    if (legVideo && d.radar_p5) legVideo.textContent = d.radar_p5.leg_video;
    const legWebgl = document.querySelector('[data-key="radar_p5.leg_webgl"]');
    if (legWebgl && d.radar_p5) legWebgl.textContent = d.radar_p5.leg_webgl;

    // Mind Map Topology
    if (d.mindmap) {
      Object.keys(d.mindmap).forEach((k) => {
        const el = document.querySelector(`[data-key="mindmap.${k}"]`);
        if (el) el.textContent = d.mindmap[k];
      });
    }
  }

  // Copy Email Helper
  window.copyEmail = function () {
    const email = 'mizu2711@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      const btn = document.querySelector('[data-key="contact.copy_button"]');
      if (btn && cvData && cvData[currentLang]) {
        const original = cvData[currentLang].contact.copy_button;
        btn.textContent = `[ ${cvData[currentLang].contact.copied_msg} ]`;
        btn.style.borderColor = 'var(--cyan)';
        btn.style.color = 'var(--cyan)';
        setTimeout(() => {
          btn.textContent = original;
          btn.style.borderColor = '';
          btn.style.color = '';
        }, 2200);
      }
    });
  };

  // Download PDF Action (Invokes clean print stylesheet)
  window.downloadPdf = function () {
    window.print();
  };

  // Dual-Tab UI Switcher (CV <-> Cover Letter)
  window.switchTab = function (target) {
    document.querySelectorAll('.tab-content-pane').forEach((el) => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach((el) => el.classList.remove('active'));

    if (target === 'cv') {
      document.getElementById('pane-cv')?.classList.add('active');
      document.getElementById('tab-btn-cv')?.classList.add('active');
    } else if (target === 'letter') {
      document.getElementById('pane-letter')?.classList.add('active');
      document.getElementById('tab-btn-letter')?.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  window.triggerNativePrint = function () {
    window.print();
  };

  // Initialize Language Switcher Buttons
  document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('cv_lang_pref');
    if (saved === 'vi' || saved === 'en') {
      currentLang = saved;
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      if (btn.dataset.lang === currentLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
      btn.addEventListener('click', () => {
        setLanguage(btn.dataset.lang);
      });
    });

    renderCurrentLanguage();
  });
})();
