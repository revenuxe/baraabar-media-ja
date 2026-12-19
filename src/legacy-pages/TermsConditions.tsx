import LegalPage from "@/components/LegalPage";

export default function TermsConditions() {
  return (
    <LegalPage
      title="Terms & Conditions"
      summary="Baraabar is a venture of Revenuxe. These terms cover use of our website and engagements for web design, development, SEO and digital marketing."
      sections={[
        ["Starting a project","An enquiry or estimate does not reserve a start date. Your accepted proposal identifies the contracting party, scope, deliverables, schedule and fees. Any signed agreement or specific written proposal terms take priority over these general terms."],
        ["Using this site","You may browse our work and submit genuine requests. Do not interfere with the site, submit unlawful material, misuse forms or access accounts without permission. Portfolio examples belong to their respective rights holders. Links to client sites do not imply control over their content or availability."],
        ["Fees and milestones","Quotes are valid for 30 days. Applicable GST is extra unless included in the quote. For fixed projects, 50% is payable at sign-off, 40% on approval of the first delivery and 10% on final delivery. Retainers follow the agreed billing cycle."],
        ["Payment and external costs","Invoices are due within seven business days. Overdue amounts may attract interest of 2% per month where lawful. We may pause work after notice for unpaid invoices. Confirm budgets for advertising, hosting, domains, paid plugins and subscriptions separately. Third-party fees and renewal dates follow the provider’s terms."],
        ["Your inputs and revisions","Please supply accurate content, authorised account access and consolidated feedback on time. You are responsible for permission to use the materials and contact lists you provide. Delays may move delivery dates. Your proposal sets the included revisions. We will agree any extra fees and timing with you before starting additional work."],
        ["Launch and handover","Review pages, forms, prices and campaign claims before approving publication. On full payment you receive the rights and files specified in the proposal. You retain your original materials. We retain our reusable tools and methods. Fonts, stock assets and third-party software remain subject to their licences."],
        ["Ongoing services and results","Hosting, updates, backups and campaign management continue only for the period agreed. Search engines and advertising platforms control their own rankings, approvals and auctions. Estimates are planning tools and we cannot guarantee placement, enquiries, revenue or return on ad spend."],
        ["Confidentiality and data","Each party must protect confidential project information and share it only as needed to deliver the work or meet legal obligations. Agree how customer data will be handled before giving us access. Our Privacy Policy explains website enquiries."],
        ["Cancellation and refunds","Send cancellation requests by email with your project reference. Any agreed notice period applies. Completed work and authorised non-recoverable costs remain payable. We will account for payments received, explain any outstanding balance and return any refundable excess subject to your agreement and applicable law."],
        ["Responsibility and disputes","Where permitted by law, neither party is liable for indirect losses and our liability is limited to fees paid for the affected deliverable. Mandatory rights and liabilities remain unaffected. Please contact us first so we can try to resolve concerns. Indian law applies and courts in Bengaluru have jurisdiction, subject to any mandatory right to use another forum."],
        ["Changes","Revised terms apply to future engagements. Changes to an existing agreement require the parties’ agreement."],
      ]}
    />
  );
}
