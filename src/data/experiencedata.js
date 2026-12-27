import bankOfCanadaLogo from '../images/bank-of-canada.png';
import avanadeLogo from '../images/avanade.png';

const experienceData = [
    {
        id: 1,
        date: "April 2025 - Present",
        company: "Bank of Canada",
        title: "Data Engineer",
        highlights: [
            "Built 25+ data pipelines with Python, PySpark, Databricks, Delta Lake and Azure Functions, speeding up ingestion and processing of large economic datasets.",
            "Designed and built an agentic AI system from scratch with Python, Azure AI Foundry and retrieval-augmented generation (RAG) that takes on multi-step tasks to replace manual work.",
            "Developed time series forecasting models in Python with PyTorch and scikit-learn, and delivered them to users through self-serve web apps.",
            "Automated testing and deployment across these projects with Docker, Azure DevOps CI/CD pipelines and pytest.",
            "Built full-stack forecasting web apps with React and Go, used by 75+ people to forecast economic data across a range of use cases.",
        ],
        logo: bankOfCanadaLogo
    },
    {
        id: 2,
        date: "April 2024 - April 2025",
        company: "Bank of Canada",
        title: "Data Engineering Intern",
        description: `Developed and optimized 15+ data pipelines using Azure Data Factory and Azure Databricks, improving data ingestion efficiency by 60% through Python scripting and SQL queries. Implemented Autoloader streaming and batch processes for real-time data ingestion, reducing data latency by 90% and supporting integration for over 1TB of data daily. Applied machine learning models using scikit-learn in Databricks for forecasting financial data, improving forecasting accuracy by 30%. Utilized Azure Logic Apps and Azure Functions to automate 20+ workflows, streamlining operations and reducing manual data management tasks by 50%.`,
        logo: bankOfCanadaLogo
    },
    {
        id: 3,
        date: "July 2023 - October 2023",
        company: "Avanade Inc.",
        title: "Cloud Development Intern",
        description: `Leveraging Microsoft Azure services, including 
        Power Platform and Logic Apps, scalable solutions were created and 
        implemented to improve system efficiency and business processes. 
        This involved applying advanced programming concepts to optimize 
        backend functionality and data processing workflows. Additionally, 
        PowerShell was utilized to troubleshoot and resolve system-level 
        issues in applications hosted on Azure, as well as to develop robust 
        scripts for automating tasks, thereby streamlining system processes 
        and enhancing efficiency within the Azure environment.`,
        logo: avanadeLogo
    },
    {
        id: 4,
        date: "Graduation Expected April 2027",
        company: "Carleton University",
        title: "Bachelor of Computer Science (Major in Artificial Intelligence/Machine Learning)",
        description: `Relevant Coursework: Data Structures and Algorithms, Systems Programming, Debugging and Analytical Skills`
    }
    // Add more experiences here
];

export default experienceData;
