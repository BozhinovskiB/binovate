export const services = [
 {slug:'dynamics-365',name:'Dynamics 365 CRM',tag:'01 / CRM',description:'Connect sales, service and operations in a single intelligent platform.',details:[
  {
    "title": "Sales and customer service implementations",
    "description": "Configure lead qualification, opportunity stages, case queues and service-level timers around the handoffs your team uses."
  },
  {
    "title": "Dataverse architecture and security",
    "description": "Model account relationships and ownership in Dataverse, then test access with the roles used by each business unit."
  },
  {
    "title": "Custom plugins, integrations and extensions",
    "description": "Use C# plugins for transaction-time validation and asynchronous integration for work that can complete after the record is saved."
  }
],example:"When a seller qualifies a lead, validate the required fields, link the account and assign the opportunity to its territory team."},
 {slug:'power-apps',name:'Power Apps',tag:'02 / APPLICATIONS',description:'Build business applications that fit the way your teams work.',details:[
  {
    "title": "Model-driven and canvas apps",
    "description": "Build model-driven apps for relational records and canvas apps for task-focused mobile work."
  },
  {
    "title": "Custom PCF components",
    "description": "Develop accessible PCF controls in React and TypeScript for interactions that standard form controls cannot express."
  },
  {
    "title": "Application modernisation",
    "description": "Review delegation, data loading and solution dependencies before moving an app between environments."
  }
],example:"A field technician opens assigned visits on a phone, records a checklist and sends the result to the service desk in Dataverse."},
 {slug:'power-automate',name:'Power Automate',tag:'03 / AUTOMATION',description:'Replace repetitive manual processes with reliable automated workflows.',details:[
  {
    "title": "Cloud and desktop flows",
    "description": "Design event-triggered and scheduled cloud flows, and use desktop automation for legacy applications where an API is unavailable."
  },
  {
    "title": "Approvals and orchestration",
    "description": "Build approval paths with reminders, escalation and a record of the decision."
  },
  {
    "title": "Monitoring and error handling",
    "description": "Inspect run history, repair connections, handle timeouts and make retries safe for operations that create records."
  }
],example:"An expense claim over the department limit needs a second approval. The flow records both decisions and alerts support if posting fails."},
 {slug:'power-pages',name:'Power Pages',tag:'04 / PORTALS',description:'Deliver secure self-service experiences for customers and partners.',details:[
  {
    "title": "Customer and partner portals",
    "description": "Create responsive multistep forms, account pages and self-service status views."
  },
  {
    "title": "Dataverse security and permissions",
    "description": "Scope Dataverse table permissions to web roles and record relationships, and test access with different portal users."
  },
  {
    "title": "Custom responsive interfaces",
    "description": "Extend pages with Liquid, JavaScript and CSS where the standard components need custom behaviour."
  }
],example:"A partner submits a service request and later sees only the requests linked to its own account."},
 {slug:'copilot-ai',name:'Copilot & AI agents',tag:'05 / INTELLIGENCE',description:'Put practical AI to work across your business processes.',details:[
  {
    "title": "Copilot Studio agents",
    "description": "Design Copilot Studio topics, voice prompts and handoffs using caller intent and CRM context."
  },
  {
    "title": "Knowledge grounding and actions",
    "description": "Ground answers in approved knowledge sources and invoke connector actions for controlled updates."
  },
  {
    "title": "MCP and human-in-the-loop workflows",
    "description": "Expose selected tools through MCP where appropriate and require human approval for consequential actions."
  }
],example:"A voice agent identifies a billing enquiry, captures the invoice reference and passes both to the finance queue."},
 {slug:'integrations',name:'System integrations',tag:'06 / CONNECTIVITY',description:'Connect disconnected platforms with resilient, secure integrations.',details:[
  {
    "title": "REST APIs and Azure services",
    "description": "Build REST endpoints and Azure Functions, using Service Bus queues when systems need independent retries."
  },
  {
    "title": "Data migrations and synchronisation",
    "description": "Map source identifiers to Dataverse alternate keys, validate dependencies and reconcile migrated records."
  },
  {
    "title": "Integration monitoring and support",
    "description": "Trace requests with correlation IDs and route failed messages for inspection and controlled replay."
  }
],example:"A finance system sends an order update twice. The integration matches the source order key and updates one CRM record."}
];
export {cases} from './portfolio'

export const workflows = [
  { team: 'Sales', title: 'Qualify an inbound lead', service: 'dynamics-365', steps: ['Capture the web enquiry', 'Match the company in Dataverse', 'Assign the lead to a seller'] },
  { team: 'Customer service', title: 'Route a customer case', service: 'dynamics-365', steps: ['Capture the support email', 'Match the account and classify the case', 'Route the case to the service queue'] },
  { team: 'Operations', title: 'Approve a purchase request', service: 'power-automate', steps: ['Record the purchase request', 'Request approval from the budget owner', 'Notify procurement after approval'] },
]

export const engagements = [
  {name:'Discovery', hours:2, description:'For a team deciding what to build or fix first.', deliverables:['Walk through one business process','Identify the systems and people involved','Document the next implementation steps']},
  {name:'Implementation', hours:8, description:'For a defined change to an app, integration or workflow.', deliverables:['Agree on scope and acceptance criteria','Configure or develop the change','Test the result and document the handover']},
  {name:'Ongoing support', hours:5, description:'For teams maintaining a live Dynamics 365 or Power Platform solution.', deliverables:['Triage issues with the team','Investigate failures and apply fixes','Prioritise the next maintenance tasks']},
]
export const planningRate = 50
