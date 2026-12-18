export interface CareerRole {
  name: string;
  exp: string;
  focus: string;
  func: string[];
  beh: string[];
  train: string[];
}

export const ROLES: CareerRole[] = [
  {
    name: "Operator",
    exp: "0-3 Yrs",
    focus: "Machine, Safety, SOP",
    func: ["Machine Operation & SOP Adherence", "Basic Safety - PPE, LOTO, 5S", "Quality Check - Visual / Gauge", "Basic Maintenance - Cleaning, Lubrication", "Production Reporting - Logbook / SAP Entry"],
    beh: ["Discipline & Punctuality", "Safety Consciousness", "Teamwork", "Willingness to Learn", "Following Instructions"],
    train: ["Induction + Safety Training (2 Days)", "SOP & Work Instruction Training", "5S + Housekeeping Workshop", "OJT: 30 Days - Buddy Operator ke saath", "First Aid & Fire Fighting"]
  },
  {
    name: "Senior Operator / Technician",
    exp: "3-6 Yrs",
    focus: "Troubleshooting, Quality",
    func: ["Advanced Troubleshooting", "Changeover & Setup", "Preventive Maintenance Support", "SPC / Quality Tools - 7 QC Tools", "Minor Breakdown Analysis"],
    beh: ["Ownership & Accountability", "Problem Solving", "Coaching Juniors", "Attention to Detail", "Initiative"],
    train: ["Troubleshooting Workshop (3 Days)", "TPM - Autonomous Maintenance", "7 QC Tools + Why-Why Analysis", "OJT: 45 Days - Shift Supervisor ke saath breakdown handling", "Forklift / Crane License (if applicable)"]
  },
  {
    name: "Shift Supervisor",
    exp: "6-9 Yrs",
    focus: "Team, Shift Output",
    func: ["Shift Planning & Manpower Allocation", "Daily Production Monitoring", "Shift Handover & Reporting", "Discipline & Absenteeism Management", "Basic Cost & Wastage Control"],
    beh: ["Team Leadership", "Communication - Clear Shift Briefing", "Conflict Handling", "Decision Making under Pressure", "Time Management"],
    train: ["Supervisory Skills Workshop (3 Days)", "Shift Management & Manpower Planning", "Communication & Feedback Skills", "OJT: 60 Days - Independent Shift Handling (Supervised)", "Lean - 5S Auditor Training"]
  },
  {
    name: "Shift Incharge / Section Incharge",
    exp: "9-12 Yrs",
    focus: "Shift + Manpower + Cost",
    func: ["Full Shift Ownership - Safety, Quality, Output", "Manpower Planning & Overtime Control", "Root Cause Analysis - Fishbone, 5 Why", "Coordination - Maintenance, Quality, Stores", "Shift Cost & Productivity Analysis"],
    beh: ["Accountability for Shift Results", "People Management", "Stakeholder Management", "Resilience", "Coaching & Mentoring"],
    train: ["Leadership Essentials (4 Days)", "RCA & CAPA Workshop", "Cost & Productivity Management", "OJT: 90 Days - Full Shift Incharge Role", "Safety - Incident Investigation Training"]
  },
  {
    name: "Assistant Manager",
    exp: "12-15 Yrs",
    focus: "Section, Planning",
    func: ["Section Planning - Monthly / Weekly", "Budget Preparation & Monitoring", "KPI Dashboard - OEE, Rejection, Cost", "Vendor / Contractor Coordination", "Audit - ISO, Safety, Customer"],
    beh: ["Planning & Organizing", "Analytical Thinking", "Influencing without Authority", "Presentation Skills", "Cross-functional Collaboration"],
    train: ["Managerial Effectiveness (5 Days)", "Budgeting & MIS / Excel Advanced", "ISO 9001 / 14001 / 45001 Internal Auditor", "OJT: 3 Months - Section Planning Project", "Project Management Basics"]
  },
  {
    name: "Section Head / Deputy Manager",
    exp: "15-18 Yrs",
    focus: "Section P&L, Improvement",
    func: ["Section P&L - Cost, Manpower, Material", "Improvement Projects - Kaizen, Six Sigma", "Capacity Planning & Debottlenecking", "Talent Development - Team Appraisals", "Customer Complaint Handling"],
    beh: ["Strategic Thinking", "Driving Results", "Developing Others", "Negotiation", "Change Management"],
    train: ["Six Sigma Green Belt", "Kaizen / Lean Manufacturing Workshop", "Performance Management & Appraisal Training", "OJT: 6 Months - Lead 1 Improvement Project (Min. 10L Saving)", "Finance for Non-Finance Managers"]
  },
  {
    name: "Manager / Department Head",
    exp: "18-22 Yrs",
    focus: "Dept. Strategy, Budget",
    func: ["Department Strategy & Annual Budget", "Department P&L Ownership", "Capital Expenditure (CAPEX) Planning", "Policy Making - SOP, Safety, Quality", "Stakeholder - Corporate, Customer, Govt."],
    beh: ["Vision & Strategic Leadership", "Business Acumen", "Stakeholder Influence", "Decision Making with Ambiguity", "Building High-Performing Teams"],
    train: ["Leadership Development Program (LDP - 1 Week)", "Business Strategy & P&L Management", "CAPEX & ROI Analysis", "OJT: 6 Months - Lead Department Turnaround Project", "Advanced Negotiation & Vendor Management"]
  },
  {
    name: "Senior Manager",
    exp: "22-26 Yrs",
    focus: "Multi-Dept, Projects",
    func: ["Multi-Department Coordination", "Plant-level Projects & Expansion", "Cost Optimization - Plant Level", "Talent Pipeline & Succession Planning", "Risk Management - Safety, Legal, Env."],
    beh: ["Enterprise Thinking", "Political Savvy", "Mentoring Leaders", "Innovation Mindset", "Crisis Management"],
    train: ["Senior Leadership Program (2 Weeks)", "Operations Excellence & Plant Strategy", "Enterprise Risk Management", "OJT: 6 Months - Lead a Plant-level Project", "Executive Coaching"]
  },
  {
    name: "Unit Head",
    exp: "26+ Yrs",
    focus: "Full Plant P&L, Business",
    func: ["Full Plant P&L & Business Ownership", "Long-term Plan & Expansion Strategy", "Statutory, Legal & Regulatory Compliance", "Corporate & Government Relations", "Safety, Sustainability & ESG Leadership"],
    beh: ["Visionary Leadership", "Culture Building", "Executive Presence", "Ethical Decision Making", "Succession & Legacy Thinking"],
    train: ["Executive Leadership Program (Business School)", "Corporate Governance & Strategy", "ESG & Sustainability Leadership", "OJT: 6 Months - Shadow Unit Head / Acting Charge", "Board & Stakeholder Communication"]
  }
];
