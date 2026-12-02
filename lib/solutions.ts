export const solutions = [
  {
    slug:'invoice-processing', name:'Supplier invoice processing',
    summary:'Capture invoice data, check it against purchasing records and send finance a queue of exceptions to resolve.',
    steps:[
      ['Capture the invoice','A Power Automate flow collects attachments from a shared mailbox. AI Builder extracts the supplier, invoice number, dates, amounts and line items. Low-confidence fields go to accounts payable for review.'],
      ['Reconcile quantities and prices','Check for an existing supplier invoice before posting. Compare each line with its purchase order and, where available, its goods receipt. Apply the quantity and price tolerances agreed with finance.'],
      ['Approve and post','Route approvals by cost centre and amount. Once approved, send the invoice to the accounting system through its connector or API. Record the ledger ID and approval history so finance can trace the posting.'],
    ],
    example:'A supplier bills for twelve monitors, but receiving recorded ten. The workflow holds the invoice, shows the two-unit discrepancy to the buyer and resumes after finance approves a correction.'
  },
  {
    slug:'power-automate-cloud-flows', name:'Power Automate cloud flow development and support',
    summary:'Recover a failing flow, improve a slow one, or build a new automation around your rules, volumes and support needs.',
    steps:[
      ['Diagnose an existing flow','Trace a failing run from trigger to action. Inspect expressions, connection references, permissions and connector responses. Reproduce the issue with representative inputs before changing production.'],
      ['Optimise or build','Reduce unnecessary runs with trigger conditions and filter records at the source. Tune concurrency against connector limits. For a new flow, agree the trigger, business rules, exceptions, ownership and acceptance tests before implementation.'],
      ['Support the process','Package flows in solutions, configure environment variables, and test deployments. Set up failure alerts, document recovery steps and agree who handles exceptions as business requirements change.'],
    ],
    example:'An order sync times out after creating a CRM record. We check the source order ID on retry, update the existing record and log the result so support can replay the failed order without creating a duplicate.'
  },
]
