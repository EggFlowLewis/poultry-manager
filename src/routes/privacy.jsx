import {createFileRoute} from "@tanstack/react-router";
import {LegalPage} from "@/components/LegalPage";

export const Route=createFileRoute("/privacy")({head:()=>({meta:[{title:"Privacy Policy | Poultry Manager UK"},{name:"description",content:"How Poultry Manager UK collects, uses, stores and deletes personal information, and your rights under UK data protection law."}],links:[{rel:"canonical",href:"https://poultrymanager.uk/privacy"}]}),component:Page});

function Page(){return <LegalPage title="Privacy Policy" updated="28 November 2026">
  <h2>1. Who we are</h2>
  <p>Poultry Manager UK, a Hicks Group platform ("we", "us"), runs poultrymanager.uk. This policy explains what personal information we hold, why we hold it and what your rights are under UK data protection law (the UK GDPR and the Data Protection Act 2018). You can contact us about privacy at <a href="mailto:support@poultrymanager.uk">support@poultrymanager.uk</a>.</p>

  <h2>2. Two roles</h2>
  <ul>
    <li><strong>Account owners and website visitors:</strong> we decide how this information is used, so we are the "controller".</li>
    <li><strong>Records a Farm keeps about other people</strong>, such as stockpersons' shift logs and gate visitor names: the Farm is the controller and we process that information on the Farm's behalf. If you are a farm worker or visitor, please contact the farm first about your information.</li>
  </ul>

  <h2>3. What we collect</h2>
  <ul>
    <li><strong>Account details:</strong> name, email address, farm or business name, CPH numbers and sign-in security information.</li>
    <li><strong>Farm records you enter:</strong> sheds, crops, flock performance, feed, medicines, checks, staff assignments and gate visitor logs.</li>
    <li><strong>Billing details:</strong> your plan and payment status. Card details are handled by Stripe and never stored by us.</li>
    <li><strong>Messages:</strong> what you send through our contact and support forms.</li>
    <li><strong>Technical information:</strong> basic device and log information needed to keep the Service secure and working.</li>
  </ul>

  <h2>4. Why we use it</h2>
  <ul>
    <li>To provide the Service you signed up for. Our legal basis is our contract with you.</li>
    <li>To take payments and keep tax and accounting records, which is a legal obligation.</li>
    <li>To answer enquiries, keep the Service secure and improve it. Our legal basis is our legitimate interests.</li>
    <li>To send service emails about your account, trial or billing. We only send marketing emails if you have agreed to them, and you can unsubscribe at any time.</li>
  </ul>

  <h2>5. Who we share it with</h2>
  <p>We do not sell personal information. We share it only with the service providers we need to run the Service, under contracts that protect your data:</p>
  <ul>
    <li>Base44, which hosts the application and database.</li>
    <li>Stripe, which processes payments.</li>
  </ul>
  <p>We may also share information where the law requires it. Some providers may process data outside the UK. Where they do, we rely on approved safeguards, such as the UK International Data Transfer Addendum or a UK adequacy decision.</p>

  <h2>6. How long we keep it</h2>
  <ul>
    <li>Account and farm records are kept while the account is open. After the account is closed or stays unpaid, we keep them for 90 days so you can return or export them, then delete them.</li>
    <li>Billing records are kept for 6 years to meet HMRC requirements.</li>
    <li>Contact and support messages are kept for up to 2 years.</li>
  </ul>

  <h2>7. Keeping it secure</h2>
  <p>Data is sent over encrypted connections. Each Farm's records are kept separate from other Farms. Stockpersons only see the sheds they are assigned to, financial records are visible to owners only, and owners can turn on two-step sign-in.</p>

  <h2>8. Your rights</h2>
  <p>You have the right to access your personal information, to have it corrected or deleted, to restrict or object to how it is used, and to receive a copy of it in a portable format. To use any of these rights, email <a href="mailto:support@poultrymanager.uk">support@poultrymanager.uk</a>. If you are unhappy with how we handle your information, you can complain to the Information Commissioner's Office at <a href="https://ico.org.uk">ico.org.uk</a>.</p>

  <h2>9. Cookies</h2>
  <p>We only use cookies and similar storage that are essential to sign you in, keep the Service secure and let the app load quickly on your device. We do not use advertising cookies. If we add analytics in future, we will ask for your consent first.</p>

  <h2>10. Changes</h2>
  <p>We will update this page if our practices change, and we will email account owners about important changes. The date at the top of this page shows when it was last changed.</p>
</LegalPage>;}
