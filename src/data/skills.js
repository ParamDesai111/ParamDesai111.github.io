import {
  SiApachekafka, SiApachespark, SiAzuredevops, SiAzurefunctions, SiCplusplus, SiDatabricks, SiDocker, SiFlask,
  SiGit, SiGithubactions, SiGo, SiJavascript, SiMicrosoftazure, SiMicrosoftsqlserver,
  SiNumpy, SiPandas, SiPostgresql, SiPowershell, SiPytest, SiPython, SiPytorch, SiReact,
  SiScikitlearn,
} from 'react-icons/si';
import { FaBrain, FaChartLine, FaCubes, FaDatabase, FaLayerGroup, FaRobot, FaSearch, FaStream } from 'react-icons/fa';

// Order matters: the most relevant skills come first in each group.
export const skillGroups = [
  {
    title: 'Data Engineering',
    skills: [
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'SQL', Icon: FaDatabase, color: '#336791' },
      { name: 'PySpark', Icon: SiApachespark, color: '#E25A1C' },
      { name: 'Databricks', Icon: SiDatabricks, color: '#FF3621' },
      { name: 'Delta Lake', Icon: FaLayerGroup, color: '#00A0C6' },
      { name: 'Azure Data Factory', Icon: FaStream, color: '#0078D4' },
      { name: 'Kafka', Icon: SiApachekafka, color: '#231F20' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'Azure SQL', Icon: SiMicrosoftsqlserver, color: '#CC2927' },
    ],
  },
  {
    title: 'AI & Machine Learning',
    skills: [
      { name: 'AI Agents', Icon: FaRobot, color: '#6A1B9A' },
      { name: 'RAG', Icon: FaSearch, color: '#00796B' },
      { name: 'Azure AI Foundry', Icon: FaBrain, color: '#0078D4' },
      { name: 'PyTorch', Icon: SiPytorch, color: '#EE4C2C' },
      { name: 'scikit-learn', Icon: SiScikitlearn, color: '#F7931E' },
      { name: 'pandas', Icon: SiPandas, color: '#150458' },
      { name: 'NumPy', Icon: SiNumpy, color: '#013243' },
      { name: 'Time Series Forecasting', Icon: FaChartLine, color: '#2E7D32' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'Azure', Icon: SiMicrosoftazure, color: '#0078D4' },
      { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
      { name: 'Azure DevOps (CI/CD)', Icon: SiAzuredevops, color: '#0078D7' },
      { name: 'Azure Functions', Icon: SiAzurefunctions, color: '#0062AD' },
      { name: 'GitHub Actions (CI/CD)', Icon: SiGithubactions, color: '#2088FF' },
      { name: 'Bicep (IaC)', Icon: FaCubes, color: '#0078D4' },
      { name: 'Git', Icon: SiGit, color: '#F05032' },
      { name: 'PowerShell', Icon: SiPowershell, color: '#5391FE' },
    ],
  },
  {
    title: 'Software Development',
    skills: [
      { name: 'Go', Icon: SiGo, color: '#00ADD8' },
      { name: 'React', Icon: SiReact, color: '#149ECA' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#B8A000' },
      { name: 'Flask & REST APIs', Icon: SiFlask, color: '#000000' },
      { name: 'pytest', Icon: SiPytest, color: '#0A9EDC' },
      { name: 'C/C++', Icon: SiCplusplus, color: '#00599C' },
    ],
  },
];

// Logos that circle the profile photo, matched to .orbit-2 onwards in main.css.
const orbitNames = [
  'Python', 'PySpark', 'Azure', 'Databricks', 'PyTorch',
  'scikit-learn', 'Docker', 'PostgreSQL', 'React', 'Git',
];
const allSkills = skillGroups.flatMap(group => group.skills);
export const orbitSkills = orbitNames.map(name => allSkills.find(skill => skill.name === name));
