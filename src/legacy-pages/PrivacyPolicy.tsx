import LegalPage from "@/components/LegalPage";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="Baraabar, a venture of Revenuxe, uses information from this website to answer enquiries, plan projects and understand which campaigns bring people to our services."
      sections={[
        ["What you share","When you request a quote or consultation, we collect the details you provide, such as your name, phone number, email, business name, service, area and project brief. If you call, email or use WhatsApp, we may keep the correspondence needed to follow up. Please leave passwords, payment details and sensitive personal information out of enquiries."],
        ["How we use enquiries","We use your details to respond, prepare proposals, arrange consultations and manage follow-up. Without a working contact method we may be unable to reply. If you become a client we also use relevant records for delivery, invoicing and resolving disputes. A request for a quote does not subscribe you to a newsletter."],
        ["Site traffic and advertising","Our site loads Google Ads tags. Google may receive page URLs, IP address, device and browser information, cookie identifiers and ad click information. Successful enquiry submissions and clicks on the footer phone link can trigger conversion events. A phone click does not tell us whether a call connected."],
        ["Cookies and choices","Google may use cookies to attribute visits and conversions. You can limit or clear cookies in your browser and manage advertising preferences in Google’s My Ad Center. Clearing cookies may sign you out of accounts. Administrator sign-in uses browser storage to maintain sessions."],
        ["Who receives information","Enquiries are stored in Supabase for our team to manage. Hosting and content providers may process connection details and logs to deliver and secure pages. Loading fonts from Google and content from Sanity can also send your IP address and browser details to those providers. Providers may process data outside India. We may disclose records when legally required."],
        ["Other websites","Project previews link to independent websites. Opening WhatsApp, social networks or other external services places your interaction under their own privacy policies. Review those policies before sharing information."],
        ["Retention and security","We delete inactive enquiries within 24 months of the last interaction unless an engagement continues or records are needed for legal obligations or disputes. Project files may be kept for revisions for up to 24 months after delivery and then archived or deleted. Financial records follow statutory retention periods. We restrict dashboard access to authorised users, but no online system is completely secure."],
        ["Your choices and complaints","Email us with the subject “Privacy request” and the contact details used for your enquiry. You can ask what information we hold, request a copy, correction or deletion, withdraw consent for future use, object to marketing or raise a grievance. We may verify your identity and explain any records we must keep. You may also contact the relevant authority where applicable."],
        ["Children and updates","Our services are intended for adults acting for themselves or a business. If a child has shared personal information, please contact us so we can investigate and remove it where appropriate. We will update the date above when this policy changes."],
      ]}
    />
  );
}
