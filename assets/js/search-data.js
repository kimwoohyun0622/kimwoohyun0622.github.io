// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-화학반응-예측을-위한-딥러닝-모델",
        
          title: "화학반응 예측을 위한 딥러닝 모델",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/reaction-prediction-%EC%B5%9C%EC%8B%A0-%EC%97%B0%EA%B5%AC-%EB%B6%84%EC%84%9D/";
          
        },
      },{id: "post-그래프-생성을-위한-확산모델",
        
          title: "그래프 생성을 위한 확산모델",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/%ED%99%95%EC%82%B0%EB%AA%A8%EB%8D%B8%EC%9D%80-%EC%99%9C-%EA%B7%B8%EB%9E%98%ED%94%84-%EC%83%9D%EC%84%B1-%EA%B3%BC%EC%97%85%EC%9D%84-%EC%8B%A4%ED%8C%A8%ED%96%88%EC%9D%84%EA%B9%8C-%EA%B7%9C%EC%B9%99%EC%84%B1%EC%97%90-%EB%8C%80%ED%95%9C-%EA%B3%A0%EC%B0%B0/";
          
        },
      },{id: "post-정보-병목-이론과-딥러닝-그래프-표현-학습",
        
          title: "정보 병목 이론과 딥러닝, 그래프 표현 학습",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ib%EB%B6%80%ED%84%B0-gib%EA%B9%8C%EC%A7%80-%EB%94%A5%EB%9F%AC%EB%8B%9D%EC%97%90-%EB%8C%80%ED%95%9C-%ED%95%B4%EC%84%9D/";
          
        },
      },{id: "news-one-paper-under-review-at-eacl-2027",
          title: 'One paper under review at EACL 2027',
          description: "",
          section: "News",},{id: "projects-llm-based-automated-library-construction-and-knowledge-graph-extraction-from-construction-documents-llm-기반-라이브러리-및-지식-그래프-추출",
          title: 'LLM-based Automated Library Construction and Knowledge Graph Extraction from Construction Documents (LLM 기반...',
          description: "Korea Institute of Civil Engineering and Building Technology (KICT) (한국건설기술연구원)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-automated-generation-of-veterinary-clinical-documents-through-iterative-information-retrieval-and-multi-agent-collaboration-반복적-검색-및-다중-에이전트-구조를-활용한-수의료-임상-문서-작성-자동화-시스템-개발",
          title: 'Automated Generation of Veterinary Clinical Documents through Iterative Information Retrieval and Multi-Agent Collaboration...',
          description: "Petobio (페토바이오), MOE of Korea (교육부) and Gyeonggi Province (경기도)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-constructing-veterinary-knowledge-graph-and-developing-graphrag-based-llm-services-수의료-지식그래프-구축을-통한-graphrag-기반-수의료-llm-서비스-개발",
          title: 'Constructing Veterinary Knowledge Graph and Developing GraphRAG-based LLM Services (수의료 지식그래프 구축을 통한...',
          description: "Petobio (페토바이오), MOE of Korea (교육부) and Gyeonggi Province (경기도)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-knowledge-graph-based-cross-cultural-personalized-recommendation-solution-for-korean-food-cosmetic-products-지식그래프-기반-한국-식품-화장품-글로벌-개인화-추천-솔루션",
          title: 'Knowledge Graph-based Cross-cultural Personalized Recommendation Solution for Korean Food/Cosmetic Products (지식그래프 기반 한국...',
          description: "Shukran Korea Inc. (주식회사 슈크란코리아), NRF of Korea (한국연구재단) and funded by MOE of Korea (교육부)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-graph-neural-network-driven-small-molecule-immunotherapy-for-selective-reprogramming-of-tnf-signaling-tnf-신호-선택적-재구성을-위한-그래프신경망-기반-저분자-면역치료-전략",
          title: 'Graph Neural Network-Driven Small Molecule Immunotherapy for Selective Reprogramming of TNF Signaling (TNF...',
          description: "NRF of Korea (한국연구재단) and funded by MSIT of Korea (과학기술정보통신부)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-environment-conditioned-multi-molecule-causal-learning-for-practical-candidate-material-screening-and-design-환경-조건을-고려한-다중-분자-인과학습-기반-실용적-후보물질-스크리닝-및-설계-모델-개발",
          title: 'Environment-Conditioned Multi-Molecule Causal Learning for Practical Candidate Material Screening and Design (환경 조건을...',
          description: "NRF of Korea (한국연구재단) and funded by MSIT of Korea (과학기술정보통신부)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-technical-report-on-adversarial-attacks-against-autonomous-vehicles-자율주행차-적대적-공격-기술보고서-작성",
          title: 'Technical Report on Adversarial Attacks against Autonomous Vehicles (자율주행차 적대적 공격 기술보고서 작성)...',
          description: "Telecommunications Technology Association (TTA) (한국정보통신기술협회)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-knowledge-graph-construction-for-65-major-companion-animal-diseases-대표질환-65종에-대한-수의학-지식그래프-구축",
          title: 'Knowledge Graph Construction for 65 Major Companion Animal Diseases (대표질환 65종에 대한 수의학...',
          description: "Petobio (페토바이오)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-development-of-gpr-survey-result-analysis-system-gpr-탐사-결과-분석-시스템-연구개발",
          title: 'Development of GPR Survey Result Analysis System (GPR 탐사 결과 분석 시스템 연구개발)...',
          description: "Movements Inc. (주식회사 무브먼츠)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
