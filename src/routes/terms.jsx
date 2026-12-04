import {createFileRoute} from "@tanstack/react-router";
import {LegalPage} from "@/components/LegalPage";

export const Route=createFileRoute("/terms")({head:()=>({meta:[{title:"Terms of Service | Poultry Manager UK"},{name:"description",content:"The terms that apply when you use Poultry Manager UK, including free trials, subscriptions, cancellation and your farm data."}],links:[{rel:"canonical",href:"https://poultrymanager.uk/terms"}]}),component:Page});

function Page(){return <LegalPage title="Terms of Service" updated="28 November 2026">
  <h2>1. About these terms</h2>
  <p>These terms apply when you use Poultry Manager UK at poultrymanager.uk (the "Service"). The Service is provided by Poultry Manager UK, a Hicks Group platform ("we", "us"). By creating an account you agree to these terms on behalf of yourself and the farm business you register (the "Farm").</p>

  <h2>2. Your account</h2>
  <ul>
    <li>The person who registers the Farm is the account owner and is responsible for everyone they invite, including stockpersons and other staff.</li>
    <li>Keep your sign-in details secure. We recommend turning on two-step sign-in.</li>
    <li>Tell us straight away if you think someone has used your account without permission.</li>
  </ul>

  <h2>3. Free trial</h2>
  <p>New Farms get a 14-day free trial. No payment card is needed to start. When the trial ends you will need to choose a paid plan to keep adding records. If you do not, your account is paused and your records are kept for you, as described in section 7.</p>

  <h2>4. Plans, payment and cancellation</h2>
  <ul>
    <li>Plans are billed monthly in advance at the prices shown on our <a href="/#pricing">pricing page</a>. Payments are taken securely by our payment provider, Stripe.</li>
    <li>Each plan has the shed, site and staff limits shown on the pricing page.</li>
    <li>You can cancel at any time. Your plan stays active until the end of the month you have paid for. We do not refund part-months unless the law requires us to.</li>
    <li>We will give you at least 30 days' notice by email before changing the price of your plan.</li>
  </ul>

  <h2>5. Your farm data</h2>
  <p>The records you enter, such as flock, feed, medicine, staff and visitor records, belong to the Farm. You give us permission to store and process them only so that we can provide the Service to you. We do not sell your data. Our <a href="/privacy">Privacy Policy</a> explains how we handle personal information.</p>

  <h2>6. Compliance and advice</h2>
  <p>The Service helps you keep and organise records for assurance schemes and statutory requirements, such as Red Tractor, DEFRA and APHA. Using the Service does not by itself give you certification or guarantee compliance. Figures such as FCR, EPEF and breed target curves are calculated from the data you enter and are for guidance only. They are not veterinary, nutritional or legal advice. You remain responsible for checking that your records meet current requirements.</p>

  <h2>7. Ending your account</h2>
  <p>You can export your records and ask us to close your account at any time by <a href="/contact">contacting us</a>. After an account is closed or stays unpaid, we keep the Farm's records for 90 days so that you can return or export them, then delete them. The exception is anything we must keep by law, such as billing records. We may suspend an account that is used unlawfully, that puts the Service or other users at risk, or that remains unpaid.</p>

  <h2>8. Availability and liability</h2>
  <p>We work to keep the Service available and your data safe, but we cannot promise it will be free of interruptions or errors. Please keep your own copies of any records you are legally required to hold. To the extent the law allows, our total liability to you in any 12-month period is limited to the fees you paid us in that period. We are not liable for indirect losses such as lost profit, lost birds or lost business. Nothing in these terms limits liability that cannot be limited by law.</p>

  <h2>9. Changes to these terms</h2>
  <p>We may update these terms as the Service develops. If we make an important change, we will email account owners before it takes effect. The date at the top of this page shows when the terms were last changed.</p>

  <h2>10. Law and contact</h2>
  <p>These terms are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction. Questions about these terms can go to <a href="mailto:support@poultrymanager.uk">support@poultrymanager.uk</a> or through our <a href="/contact">contact page</a>.</p>
</LegalPage>;}
