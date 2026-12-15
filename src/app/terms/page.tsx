import { Container } from '@/components/Container'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/terms',
  title: 'Terms of Service',
  description: 'The terms that apply when you use Aftergame.',
})

export default function Terms() {
  return (
    <main className="pt-20">
      <section id="terms-of-service" aria-label="Terms of Service" className="py-10 sm:py-16">
        <Container>
          <div className="md:mx-16 xl:mx-24">
            <h1 className="mb-6 text-4xl font-medium">Terms of Service</h1>
            <p className="mb-10">
              <strong className="font-semibold">Last updated: May 2, 2023.</strong>
            </p>
            <p className="mb-4">
              We at Aftergame run a game tracking and collection management platform and we would love for you to use
              it. Our service is designed to make your data useful with offerings for players, designers, and
              publishers.
            </p>
            <p className="mb-4">
              Please read through our terms carefully. If you don’t agree to be bound by these terms, you must not use
              the service. If you continue to use our service you agree to adhere to these terms.
            </p>
            <p className="mb-4">Thank you for your interest in Aftergame!</p>

            <h4 className="mt-10 mb-2 text-xl font-medium">1. APPLICATION TERMS</h4>
            <p className="mb-4">
              1.1. These Terms apply to your use of the Service (as that term is defined below). By signing up for an
              account:
            </p>
            <p className="mb-4 ml-6">a. you agree to these Terms;</p>
            <p className="mb-4 ml-6">
              b. you are at least 18 years old. If you are under the age of 18, you may only access our Service with the
              consent of a parent or legal guardian. You confirm that a parent or legal guardian has reviewed and
              discussed these Terms with you; and
            </p>
            <p className="mb-4 ml-6">
              c. where your access and use is on behalf of another person (e.g. a company), you confirm that you are
              authorized to, and do in fact, agree to these Terms on that person’s behalf and that, by agreeing to these
              Terms on that person’s behalf, that person is bound by these Terms.
            </p>
            <p className="mb-4">
              1.2. If you do not agree to these Terms, you are not authorized to access and use the Service, and you
              must immediately stop doing so.
            </p>
            <p className="mb-4">
              1.3. If the processing of Content (as defined below) is governed by the GDPR (as defined below), the
              additional terms in the Data Processing Addendum attached to these Terms also form part of these Terms.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">2. CHANGES</h4>
            <p className="mb-4">
              2.1. We may change these Terms at any time by notifying you of the change by email or by posting a notice
              on the Website. Unless stated otherwise, any change takes effect from the date set out in the notice. You
              are responsible for ensuring you are familiar with the latest Terms. By continuing to access and use the
              Service from the date on which the Terms are changed, you agree to be bound by the changed Terms.
            </p>
            <p className="mb-4">
              2.2. The <em>Last updated</em> legend at the top of these Terms indicates when the Terms were last
              revised.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">3. INTERPRETATION</h4>
            <p className="mb-4">In these Terms:</p>
            <p className="mb-4">
              <strong className="font-semibold">Aftergame Platform</strong> means the software owned by us (and our
              licensors) that is used to provide the Service.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Confidential Information</strong> means any information that is not
              public knowledge and that is obtained from the other party in the course of, or in connection with, the
              provision and use of the Service. Our Confidential Information includes Intellectual Property owned by us
              (or our licensors), including the Aftergame Software and Game Database. Your Confidential Information
              includes the Content.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Game Database</strong> means our thoroughly researched game library and
              data standard, including our game definitions, property definitions, entity definitions, game linkages,
              and other manually curated game details.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Content</strong> means content, data (including text, images, audio
              files, links and software), and information (including personal information) that is owned, held, used or
              created by you or on your behalf, and that is then stored, transmitted via, input into or displayed via
              the Service or User Account.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Fees</strong> means the applicable fees set out on our pricing page on
              the Website at{' '}
              <a className="font-medium text-gg-blue hover:underline" href="https://www.aftergame.co/plus">
                https://www.aftergame.co/plus/
              </a>{' '}
              or as agreed otherwise in writing between you and us, as may be updated from time to time in accordance
              with clause 7.6.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Force Majeure</strong> means an event that is beyond the reasonable
              control of a party, excluding:
            </p>
            <ul className="mb-4 list-inside list-disc">
              <li className="mb-2 ml-6">
                an event to the extent that it could have been avoided by a party taking reasonable steps or reasonable
                care; or
              </li>
              <li className="mb-2 ml-6">a lack of funds for any reason.</li>
            </ul>
            <p className="mb-4">
              <strong className="font-semibold">GDPR</strong> means the General Data Protection Regulation of the
              European Union.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Including</strong> and similar words do not imply any limit.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Intellectual Property Rights</strong> includes copyright and all rights
              existing anywhere in the world conferred under statute, common law or equity relating to inventions
              (including patents), registered and unregistered trademarks and designs, data and databases, confidential
              information, know-how, and all other rights resulting from intellectual activity.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Intellectual Property</strong> has a consistent meaning, and includes
              any enhancement, modification or derivative work of the Intellectual Property.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Objectionable</strong> includes being objectionable, defamatory,
              obscene, pornographic, harassing, violent, threatening, harmful, or unlawful in any way.
            </p>
            <p className="mb-4">
              A <strong className="font-semibold">party</strong> includes that party’s permitted assigns.
            </p>
            <p className="mb-4">
              A <strong className="font-semibold">person</strong> includes an individual, a body corporate, an
              association of persons (whether corporate or not), a trust, a government department, or any other entity.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">personal information</strong> means information about an identifiable,
              living person, and includes personal data, personally identifiable information and equivalent information
              under applicable privacy and data protection laws.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">personnel</strong> includes officers, employees, contractors and agents,
              but a reference to your personnel does not include us.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Service</strong> means provision of the Aftergame platform, having the
              core functionality described on the Website, as the Website is updated from time to time.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Start Date</strong> means the date that you set up an account.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Terms</strong> means these terms titled Aftergame Terms of Service.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Underlying Systems</strong> means the Aftergame Software, IT solutions,
              systems and networks (including software and hardware) used to provide the Service, including any third
              party solutions, systems and networks.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">User Account</strong> means a unique name and/or password allocated to
              you to allow you to access certain parts of the Service.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">We</strong>, <strong className="font-semibold">us</strong> or{' '}
              <strong className="font-semibold">our</strong> means Aftergame Limited, company number 8567987.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Website</strong> means the internet site at www.aftergame.co,
              *.aftergame.co, or such other site notified to you by us.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">Year</strong> means a 12-month period starting on the Start Date or the
              anniversary of that date.
            </p>
            <p className="mb-4">
              <strong className="font-semibold">You</strong> or <strong className="font-semibold">your</strong> means
              you or, if clause 1.1c applies, both you and the other person on whose behalf you are acting.
            </p>
            <p className="mb-4">Words in the singular include the plural and vice versa.</p>
            <p className="mb-4">
              A reference to a statute includes references to regulations, orders or notices made under or in connection
              with the statute or regulations and all amendments, replacements or other changes to any of them.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">4. PROVISION OF THE SERVICE</h4>
            <p className="mb-4">4.1. We must use reasonable efforts to provide the Service:</p>
            <p className="mb-4 ml-6">a. in accordance with these Terms and New Zealand law;</p>
            <p className="mb-4 ml-6">b. exercising reasonable care, skill and diligence; and</p>
            <p className="mb-4 ml-6">c. using suitably skilled, experienced and qualified personnel.</p>
            <p className="mb-4">
              4.2. Our provision of the Service to you is non-exclusive. Nothing in these Terms prevents us from
              providing the Service to any other person.
            </p>
            <p className="mb-4">
              4.3. Subject to clause 4.4, we must use reasonable efforts to ensure the Service is available on a 24/7
              basis. However, it is possible that on occasion the Service may be unavailable to permit maintenance or
              other development activity to take place, or in the event of Force Majeure. We must use reasonable efforts
              to communicate in advance details of any unavailability.
            </p>
            <p className="mb-4">
              4.4. Through the use of web services and APIs, the Service interoperates with a range of third party
              service features. We do not make any warranty or representation on the availability of those features.
              Without limiting the previous sentence, if a third party feature provider ceases to provide that feature
              or ceases to make that feature available on reasonable terms, we may cease to make that feature available
              to you. To avoid doubt, if we exercise our right to cease the availability of a third party feature, you
              are not entitled to any refund, discount or other compensation.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">5. YOUR OBLIGATIONS</h4>
            <p className="mb-4">5.1. You and your personnel must:</p>
            <p className="mb-4 ml-6">a. use the Service in accordance with these Terms solely for:</p>
            <p className="mb-4 ml-12">i. your own internal business purposes; and</p>
            <p className="mb-4 ml-12">
              ii. lawful purposes (including complying with the Unsolicited Electronic Messages Act 2007); and
            </p>
            <p className="mb-4 ml-6">
              b. unless agreed with us in writing, not resell or make available the Service to any third party, or
              otherwise commercially exploit the Service.
            </p>
            <p className="mb-4">5.2. If you are given a User Account, you must keep your User Account secure and:</p>
            <p className="mb-4 ml-6">
              a. not permit any other person to use your User Account, including not disclosing or providing it to any
              other person; and
            </p>
            <p className="mb-4 ml-6">
              b. immediately notify us if you become aware of any disclosure or unauthorized use of your User Account ,
              by sending an email to{' '}
              <a
                className="font-medium text-gg-blue hover:underline"
                href="mailto:support@aftergame.co"
                target="_blank"
                rel="noreferrer"
              >
                support@aftergame.co
              </a>
              .
            </p>
            <p className="mb-4">5.3. When accessing the Service, you and your personnel must:</p>
            <p className="mb-4 ml-6">
              a. not impersonate another person or misrepresent authorization to act on behalf of others or us;
            </p>
            <p className="mb-4 ml-6">b. correctly identify the sender of all electronic transmissions;</p>
            <p className="mb-4 ml-6">
              c. not attempt to undermine the security or integrity of the Underlying Systems;
            </p>
            <p className="mb-4 ml-6">
              d. not use, or misuse, the Service in any way which may impair the functionality of the Underlying Systems
              or impair the ability of any other user to use the Service;
            </p>
            <p className="mb-4 ml-6">e. not attempt to view, access or copy any material or data other than:</p>
            <p className="mb-4 ml-12">i. that which you are authorized to access; and</p>
            <p className="mb-4 ml-12">
              ii. to the extent necessary for you to use the Service in accordance with these Terms; and
            </p>
            <p className="mb-4 ml-6">
              f. neither use the Service in a manner, nor transmit, input, store, display or publish any Content, that
              breaches any third party right (including Intellectual Property Rights and privacy rights) or is
              Objectionable, incorrect or misleading.
            </p>
            <p className="mb-4">
              5.4. You are solely responsible for your Content. When using the Service to host content, you must:
            </p>
            <p className="mb-4 ml-6">
              a. not act in a way, or use or introduce anything (including any virus, worm, Trojan horse, timebomb,
              keystroke logger, spyware or other similar feature) that in any way compromises, or may compromise, the
              Service or any Underlying System, or otherwise attempt to damage or interfere with the Service or any
              Underlying System;
            </p>
            <p className="mb-4 ml-6">
              b. unless with our agreement, access the Service via standard web browsers only and not by any other
              method. Other methods include scraping, deep-linking, harvesting, data mining, use of a robot or spider,
              automation, or any similar data gathering, extraction or monitoring method;
            </p>
            <p className="mb-4 ml-6">
              c. ensure the Content is not spam or machine- or randomly-generated content, and does not contain
              unethical or unwanted commercial content designed to drive traffic to third party sites or boost the
              search engine rankings of third party sites, or to further unlawful acts (such as phishing) or mislead
              recipients as to the source of the material (such as spoofing);
            </p>
            <p className="mb-4 ml-6">d. comply with any agreed usage limits;</p>
            <p className="mb-4 ml-6">
              e. in the case of Content that includes computer code, accurately categorize and/or described the type,
              nature, uses and effects of the materials;
            </p>
            <p className="mb-4 ml-6">
              f. notify us by sending an email to{' '}
              <a
                className="font-medium text-gg-blue hover:underline"
                href="mailto:support@aftergame.co"
                target="_blank"
                rel="noreferrer"
              >
                support@aftergame.co
              </a>{' '}
              if you find Content that may breach these Terms; and
            </p>
            <p className="mb-4 ml-6">
              g. immediately notify us by sending an email to{' '}
              <a
                className="font-medium text-gg-blue hover:underline"
                href="mailto:support@aftergame.co"
                target="_blank"
                rel="noreferrer"
              >
                support@aftergame.co
              </a>{' '}
              of any unauthorized use of your User Account or any other security breach or vulnerability.
            </p>
            <p className="mb-4">
              5.5. A breach of any of these Terms by your personnel is deemed to be a breach of these Terms by you.
            </p>
            <p className="mb-4">
              5.6. You are responsible for procuring all licenses, authorizations and consents required for you and your
              personnel to use the Service, including to use, store and input Content into, and process and distribute
              Content through, the Service.
            </p>
            <p className="mb-4">
              5.7. You indemnify us against all liability, claim, proceeding, cost, expense (including the actual legal
              fees charged by our solicitors) and loss of any kind we suffer or incur as a direct or indirect result of
              your failure to comply with these Terms, including any failure of a person who accesses and uses our
              Service by using your User Account .
            </p>
            <p className="mb-4">
              5.8. If we agree with you in writing, we grant you the non-exclusive, non-transferable right to promote,
              market or resell the Service, in accordance with this clause 5.8. In addition to complying with its other
              obligations in these Terms, you must:
            </p>
            <p className="mb-4 ml-6">a. comply with:</p>
            <p className="mb-4 ml-12">i. any territorial restrictions we notify to you;</p>
            <p className="mb-4 ml-12">ii. all applicable laws, regulations and rules; and</p>
            <p className="mb-4 ml-12">iii. reasonable guidance from us;</p>
            <p className="mb-4">
              5.9. We grant to you a non-exclusive, non-transferable license for the time period that we permit you to
              promote, market or resell the Service to use our branding and trademarks in order to promote, market or
              resell the Service in accordance with the Agreement. We may revoke this at any time.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">6. BETA VERSION</h4>
            <p className="mb-4">
              6.1. From time to time we may make an early access or beta version of the Service available to you (Beta
              Services) for a pre-agreed period of time (Trial Period). When we provide you Beta Services, these Terms
              apply except to the extent varied in this clause 6.1.
            </p>
            <p className="mb-4">
              6.2. The Beta Services are provided on an <em>as is</em> basis, and, despite any other provision in these
              Terms, all conditions, warranties, guarantees and indemnities in relation to the Beta Services are
              excluded by us to the fullest extent permitted by law.
            </p>
            <p className="mb-4">
              6.3. No additional Fees are payable for your access and use of the Beta Services during the Trial Period.
            </p>
            <p className="mb-4">6.4. Despite any other provision in these Terms:</p>
            <p className="mb-4 ml-6">a. You acknowledges that the Beta Version is still under development; and</p>
            <p className="mb-4 ml-6">
              b. we, as part of that development, may change or remove any feature or part of the Beta Services at any
              time and for any reason without liability of any kind.
            </p>
            <p className="mb-4 ml-6">
              c. In consideration of our providing the Beta Version for no fees, you agree to inform us of all problems,
              defects, bugs, errors, issues, and ideas for improvement, relating to the Beta Services of which you
              become aware.
            </p>
            <p className="mb-4">
              6.5. Nothing in these Terms imposes any obligation on us, at the termination or expiry of the Trial
              Period, to maintain any feature or part of the Beta Service in any paid version of the Service or any
              other service.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">7. CONTENT</h4>
            <p className="mb-4">7.1. You acknowledge that:</p>
            <p className="mb-4 ml-6">
              a. we may require access to the Content to exercise our rights and perform our obligations under these
              Terms; and
            </p>
            <p className="mb-4 ml-6">
              b. to the extent that this is necessary but subject to clause 10, we may authorize a member or members of
              our personnel to access the Content for this purpose.
            </p>
            <p className="mb-4">
              7.2. You must arrange all consents and approvals that are necessary for us to access the Content as
              described in clause 7.1.
            </p>
            <p className="mb-4">7.3. You acknowledge and agree that:</p>
            <p className="mb-4 ml-6">a. we may:</p>
            <p className="mb-4 ml-12">
              i. Use your Content to generate anonymized and aggregated statistical and analytical data (Analytical
              Data); and
            </p>
            <p className="mb-4 ml-12">
              ii. use Analytical Data for our internal research and product development purposes and to conduct
              statistical analysis and identify trends and insights; and
            </p>
            <p className="mb-4 ml-12">iii. supply Analytical Data to our third party service providers;</p>
            <p className="mb-4 ml-6">
              b. our rights under clause above will survive termination or expiry of these Terms; and
            </p>
            <p className="mb-4 ml-6">
              c. title to, and all Intellectual Property Rights in, Analytical Data is and remains our property.
            </p>
            <p className="mb-4">
              7.4. You acknowledge and agree that to the extent Content contains personal information, in collecting,
              holding and processing that information through the Service, we are acting as your agent for the purposes
              of the Privacy Act 2020, and any other applicable privacy law, and as the data processor for the purposes
              of the GDPR. If the GDPR applies, the additional terms in the Data Processing Addendum attached to these
              Terms also form part of these Terms. You must obtain all necessary consents from the relevant individual
              to enable us to collect, use, hold and process that information in accordance with these Terms and, if
              applicable, the Data Processing Addendum.
            </p>
            <p className="mb-4">
              7.5. While we will take standard industry measures to back up all Content stored using the Service, you
              agree to keep a separate back-up copy of all Content uploaded by you onto the Service.
            </p>
            <p className="mb-4">
              7.6. You may delete or request deletion of your Content at any time, but you acknowledge that caching or
              references to the Content may not be made immediately unavailable.
            </p>
            <p className="mb-4">
              7.7. You agree that we may store Content (including any personal information) in secure servers in
              Virginia (AWS US East 1 and GCP US East 3) and may access that Content (including any personal
              information) in Virginia (AWS US East 1 and GCP US East 3) and New Zealand from time to time.
            </p>
            <p className="mb-4">
              7.8. You indemnify us against any liability, claim, proceeding, cost, expense (including the actual legal
              fees charged by our solicitors) and loss of any kind arising from any actual or alleged claim by a third
              party that any Content infringes the rights of that third party (including Intellectual Property Rights
              and privacy rights) or that the Content is Objectionable, incorrect or misleading.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">8. FEES</h4>
            <p className="mb-4">8.1. You must pay us the Fees.</p>
            <p className="mb-4">
              8.2. We will provide you with valid GST tax invoices on a monthly basis prior to the due date for payment.
            </p>
            <p className="mb-4">8.3. The Fees exclude GST, which you must pay on taxable supplies.</p>
            <p className="mb-4">8.4. You must pay the Fees:</p>
            <p className="mb-4 ml-6">
              a. in accordance with the payment terms for your chosen plan set out on our pricing page on the Website;
              and
            </p>
            <p className="mb-4 ml-6">b. electronically in cleared funds without any set off or deduction.</p>
            <p className="mb-4">
              8.5. We may charge interest on overdue amounts. Interest will be calculated from the due date to the date
              of payment (both inclusive) at an annual percentage rate equal to the corporate overdraft reference rate
              (monthly charging cycle) applied by our primary trading bank as at the due date (or, if our primary
              trading bank ceases to quote that rate, then the rate which in the opinion of the bank is equivalent to
              that rate in respect of similar overdraft accommodation expressed as a percentage) plus 2% per annum.
            </p>
            <p className="mb-4">
              8.6. We may increase the Fees by giving at least 30 days’ notice. If you do not wish to pay the increased
              Fees, you may terminate these Terms and your right to access and use the Service on no less than 15 days’
              notice, provided the notice is received by us before the effective date of the Fee increase. If you do not
              terminate these Terms and your right to access and use the Service in accordance with this clause, you are
              deemed to have accepted the increased Fees.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">9. INTELLECTUAL PROPERTY</h4>
            <p className="mb-4">
              Upon your written request, we will, at your cost, submit to your audits and inspections, and provide you
              all information necessary, to demonstrate that both you and we are complying with our respective
              obligations under Applicable Data Protection Laws (including our respective obligations under Article 28
              of the GDPR).
            </p>
            <p className="mb-4">
              9.1. Subject to clause 9.2, title to, and all Intellectual Property Rights in, the Service, the Website,
              and all Underlying Systems is and remains our property (and our licensors’ property). You must not contest
              or dispute that ownership, or the validity of those Intellectual Property Rights.
            </p>
            <p className="mb-4">
              9.2. Title to, and all Intellectual Property Rights in, the Content (as between the parties) remains your
              property. Subject to the Data Processing Addendum attached to these Terms (if applicable), you grant us a
              worldwide, non-exclusive, fully paid up, transferable, irrevocable license to use, store, copy, modify,
              make available and communicate the Content for any purpose in connection with the exercise of our rights
              and performance of our obligations in accordance with these Terms.
            </p>
            <p className="mb-4">
              9.3. To the extent not owned by us, you grant us a royalty-free, transferable, irrevocable and perpetual
              license to use for our own business purposes any know-how, techniques, ideas, methodologies, and similar
              Intellectual Property used by us in the provision of the Service.
            </p>
            <p className="mb-4">
              9.4. If you provide us with ideas, comments or suggestions relating to the Service or Underlying Systems
              (together feedback):
            </p>
            <p className="mb-4 ml-6">
              a. all Intellectual Property Rights in that feedback, and anything created as a result of that feedback
              (including new material, enhancements, modifications or derivative works), are owned solely by us; and
            </p>
            <p className="mb-4 ml-6">b. we may use or disclose the feedback for any purpose.</p>
            <p className="mb-4">
              9.5. You acknowledge that the Service may link to third party websites or feeds that are connected or
              relevant to the Service. Any link from the Service does not imply that we endorse, approve or recommend,
              or have responsibility for, those websites or feeds or their content or operators. To the maximum extent
              permitted by law, we exclude all responsibility or liability for those websites or feeds.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">10. CONFIDENTIALITY</h4>
            <p className="mb-4">10.1. Each party must, unless it has the prior written consent of the other party:</p>
            <p className="mb-4 ml-6">
              a. keep confidential at all times the Confidential Information of the other party;
            </p>
            <p className="mb-4 ml-6">
              b. effect and maintain adequate security measures to safeguard the other party’s Confidential Information
              from unauthorized access or use; and
            </p>
            <p className="mb-4 ml-6">
              c. disclose the other party’s Confidential Information to its personnel or professional advisors on a{' '}
              <em>need to know</em> basis only and, in that case, ensure that any personnel or professional advisor to
              whom it discloses the other party’s Confidential Information is aware of, and complies with, clauses 10.1a
              and 10.1b.
            </p>
            <p className="mb-4">
              10.2. The obligation of confidentiality in clause 10.1 does not apply to any disclosure or use of
              Confidential Information:
            </p>
            <p className="mb-4 ml-6">
              a. for the purpose of performing a party’s obligations, or exercising a party’s rights, under these Terms;
            </p>
            <p className="mb-4 ml-6">b. required by law (including under the rules of any stock exchange);</p>
            <p className="mb-4 ml-6">
              c. which is publicly available through no fault of the recipient of the Confidential Information or its
              personnel;
            </p>
            <p className="mb-4 ml-6">
              d. which was rightfully received by a party from a third party without restriction and without breach of
              any obligation of confidentiality; or
            </p>
            <p className="mb-4 ml-6">
              e. by us if required as part of a <em>bona fide</em> sale of our business (assets or shares, whether in
              whole or in part) to a third party, provided that we enter into a confidentiality agreement with the third
              party on terms no less restrictive than this clause 9.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">11. WARRANTIES</h4>
            <p className="mb-4">
              11.1. Each party warrants that it has full power and authority to enter into, and perform its obligations
              under, these Terms.
            </p>
            <p className="mb-4">11.2. To the maximum extent permitted by law:</p>
            <p className="mb-4 ml-6">
              a. the Service is provided <em>as is</em> and <em>as available</em> without warranty of any kind, either
              expressed or implied, including, but not limited to, the implied warranties of merchantability and fitness
              for a particular purpose;
            </p>
            <p className="mb-4 ml-6">
              b. our warranties are limited to those set out in these Terms, and all other conditions, guarantees or
              warranties whether expressed or implied by statute or otherwise (including any warranty under Part 3 of
              the Contract and Commercial Law Act 2017) are expressly excluded and, to the extent that they cannot be
              excluded, liability for them is limited to the amount set out in clause 12.1; and
            </p>
            <p className="mb-4 ml-6">
              c. we make no representation concerning the quality of the Service and do not promise that the Service
              will:
            </p>
            <p className="mb-4 ml-12">
              i. meet your requirements or be suitable for a particular purpose, including that the use of the Service
              will fulfil or meet any statutory role or responsibility you may have; or
            </p>
            <p className="mb-4 ml-12">
              ii. be secure, free of viruses or other harmful code, uninterrupted or error free.
            </p>
            <p className="mb-4">
              11.3. You agree and represent that you are acquiring the Service, and accepting these Terms, for the
              purpose of trade. The parties agree that:
            </p>
            <p className="mb-4 ml-6">
              a. to the maximum extent permissible by law, the Consumer Guarantees Act 1993 and any other applicable
              consumer protection legislation does not apply to the supply of the Service or these Terms; and
            </p>
            <p className="mb-4 ml-6">b. it is fair and reasonable that the parties are bound by this clause 11.3.</p>
            <p className="mb-4">
              11.4. Where legislation or rule of law implies into these Terms a condition or warranty that cannot be
              excluded or modified by contract, the condition or warranty is deemed to be included in these Terms.
              However, our liability for any breach of that condition or warranty is limited, at our option, to:
            </p>
            <p className="mb-4 ml-6">a. supplying the Service again; and/or</p>
            <p className="mb-4 ml-6">b. paying the costs of having the Service supplied again.</p>

            <h4 className="mt-10 mb-2 text-xl font-medium">12. LIABILITY</h4>
            <p className="mb-4">12.1. To the maximum extent permitted by law:</p>
            <p className="mb-4 ml-6">a. you access and use the Website and the Service at your own risk; and</p>
            <p className="mb-4 ml-6">
              b. we are not liable or responsible to you or any other person for any claim, damage, loss, liability and
              cost under or in connection with these Terms, the Website or Service, your access to and use of (or
              inability to access or use) the Website or Service. This exclusion applies regardless of whether our
              liability or responsibility arises in contract, tort (including negligence), equity, breach of statutory
              duty, or otherwise.
            </p>
            <p className="mb-4">
              12.2. To the maximum extent permitted by law and only to the extent clause 12.1 does not apply, our
              maximum aggregate liability under or in connection with these Terms or relating to the Service, whether in
              contract, tort (including negligence), breach of statutory duty or otherwise, must not in any Year exceed
              an amount equal to the Fees paid by you relating to the Service in the previous Year (which in the first
              Year is deemed to be the total Fees paid by you from the Start Date to the date of the first event giving
              rise to liability). The cap in this clause 12.1includes the cap set out in clause 11.2a.
            </p>
            <p className="mb-4">
              12.3. Neither party is liable to the other under or in connection with these Terms or the Service for any:
            </p>
            <p className="mb-4 ml-6">
              a. loss of profit, revenue, savings, business, use, data (including Content), and/or goodwill; or
            </p>
            <p className="mb-4 ml-6">b. consequential, indirect, incidental or special damage or loss of any kind.</p>
            <p className="mb-4">
              12.4. Clauses 12.1 and 12.3 do not apply to limit our liability under or in connection with these Terms
              for:
            </p>
            <p className="mb-4 ml-6">a. personal injury or death;</p>
            <p className="mb-4 ml-6">b. fraud or willful misconduct; or</p>
            <p className="mb-4 ml-6">c. a breach of clause 9.</p>
            <p className="mb-4">12.5. Clause 12.3 does not apply to limit your liability:</p>
            <p className="mb-4 ml-6">a. to pay the Fees;</p>
            <p className="mb-4 ml-6">b. under the indemnity in clauses 5.8 or 7.8; or</p>
            <p className="mb-4 ml-6">c. for those matters stated in clause 12.4a to 12.4c.</p>
            <p className="mb-4">
              12.6. Neither party will be responsible, liable, or held to be in breach of these Terms for any failure to
              perform its obligations under these Terms or otherwise, to the extent that the failure is caused by the
              other party failing to comply with its obligations under these Terms, or by the negligence or misconduct
              of the other party or its personnel.
            </p>
            <p className="mb-4">
              12.7. Each party must take reasonable steps to mitigate any loss or damage, cost or expense it may suffer
              or incur arising out of anything done or not done by the other party under or in connection with these
              Terms or the Service.
            </p>

            <h4 className="mt-10 mb-2 text-xl font-medium">13. TERM, TERMINATION AND SUSPENSION</h4>
            <p className="mb-4">
              13.1. Unless terminated under this clause 13, these Terms and your right to access and use the Service:
            </p>
            <p className="mb-4 ml-6">a. starts on the Start Date; and</p>
            <p className="mb-4">
              b. continues until you cancel your subscription in your admin settings, or we give notice that these Terms
              and your access to and use of the Service will terminate on the expiry of that notice.
            </p>
            <p className="mb-4">
              13.2. Subject to clause 8.6, if the subscription option you have selected includes a minimum initial term,
              the earliest date for termination under clause 13.1 will be the expiry of that initial term.
            </p>
            <p className="mb-4">
              13.3. Either party may, by notice to the other party, immediately terminate these Terms and your right to
              access and use the Service if the other party:
            </p>
            <p className="mb-4 ml-6">a. breaches any material provision of these Terms and the breach is not:</p>
            <p className="mb-4 ml-12">
              i. remedied within 10 days of the receipt of a notice from the first party requiring it to remedy the
              breach; or
            </p>
            <p className="mb-4 ml-12">ii. capable of being remedied; or</p>
            <p className="mb-4 ml-6">
              b. becomes insolvent, liquidated or bankrupt, has an administrator, receiver, liquidator, statutory
              manager, mortgagee’s or chargee’s agent appointed, becomes subject to any form of insolvency action or
              external administration, or ceases to continue business for any reason.
            </p>
            <p className="mb-4">
              13.4. You may terminate these Terms and your right to access and use the Service in accordance with clause
              8.6.
            </p>
            <p className="mb-4">
              13.5. Termination of these Terms does not affect either party’s rights and obligations that accrued before
              that termination.
            </p>
            <p className="mb-4">
              13.6. On termination of these Terms, you must pay all Fees for the provision of the Service prior to that
              termination.
            </p>
            <p className="mb-4">
              13.7. No compensation is payable by us to you as a result of termination of these Terms for whatever
              reason, and you will not be entitled to a refund of any Fees that you have already paid.
            </p>
            <p className="mb-4">
              13.8. Except to the extent that a party has ongoing rights to use Confidential Information, at the other
              party’s request following termination of these Terms but subject to clause 13.9, a party must promptly
              return to the other party or destroy all Confidential Information of the other party that is in the first
              party’s possession or control.
            </p>
            <p className="mb-4">13.9. At any time prior to one month after the date of termination, you may request:</p>
            <p className="mb-4 ml-6">
              a. a copy of any Content stored using the Service, provided that you pay our reasonable costs of providing
              that copy. On receipt of that request, we must provide a copy of the Content in a common electronic form.
              We do not warrant that the format of the Content will be compatible with any software; and/or
            </p>
            <p className="mb-4 ml-6">
              b. deletion of the Content stored using the Service, in which case we must delete that content within 14
              days.
            </p>
            <p className="mb-4">
              To avoid doubt, we are not required to comply with clause 13.9a to the extent that you have previously
              requested deletion of the Content.
            </p>
            <p className="mb-4">
              13.10. Without limiting any other right or remedy available to us, we may restrict or suspend your access
              to and use of the Service and/or delete, edit or remove the relevant Content if we consider that you or
              any of your personnel have:
            </p>
            <p className="mb-4 ml-6">a. failed to pay the Fees in accordance with these Terms;</p>
            <p className="mb-4 ml-6">
              b. undermined, or attempted to undermine, the security or integrity of the Service or any Underlying
              Systems;
            </p>
            <p className="mb-4 ml-6">c. used, or attempted to use, the Service:</p>
            <p className="mb-4 ml-12">i. for improper purposes; or</p>
            <p className="mb-4 ml-12">
              ii. in a manner, other than for normal operational purposes, that materially reduces the operational
              performance of the Service;
            </p>
            <p className="mb-4 ml-6">
              d. transmitted, inputted or stored any Content that breaches or may breach these Terms or any third party
              right (including Intellectual Property Rights and privacy rights), or that is or may be Objectionable,
              incorrect or misleading; or
            </p>
            <p className="mb-4 ml-6">e. otherwise materially breached these Terms.</p>

            <h4 className="mt-10 mb-2 text-xl font-medium">14. GENERAL</h4>
            <p className="mb-4">
              14.1. You agree that we may use your business name and trademarks in our promotional materials and on our
              Website, with your prior written consent.
            </p>
            <p className="mb-4">
              14.2. Neither party is liable to the other for any failure to perform its obligations under these Terms to
              the extent caused by Force Majeure.
            </p>
            <p className="mb-4">
              14.3. No person other than you and us has any right to a benefit under, or to enforce, these Terms.
            </p>
            <p className="mb-4">
              14.4. For us to waive a right under these Terms, that waiver must be in writing and signed by us.
            </p>
            <p className="mb-4">
              14.5. Subject to clause 7.4, we are your independent contractor, and no other relationship (e.g. joint
              venture, agency, trust or partnership) exists under these Terms.
            </p>
            <p className="mb-4">
              14.6. If we need to contact you, we may do so by email or by posting a notice on the Website. You agree
              that this satisfies all legal requirements in relation to written communications. You may give notice to
              us under or in connection with these Terms by emailing{' '}
              <a
                className="font-medium text-gg-blue hover:underline"
                href="mailto:support@aftergame.co"
                target="_blank"
                rel="noreferrer"
              >
                support@aftergame.co
              </a>
              .
            </p>
            <p className="mb-4">
              14.7. These Terms, and any dispute relating to these Terms or the Service, are governed by and must be
              interpreted in accordance with the laws of New Zealand. Each party submits to the non-exclusive
              jurisdiction of the Courts of New Zealand in relation to any dispute connected with these Terms or the
              Service.
            </p>
            <p className="mb-4">
              14.8. Clauses which, by their nature, are intended to survive termination of these Terms, including
              clauses 5.7, 7.8, 9, 10, 12, 13.5 to 13.9 and 14.6, continue in force.
            </p>
            <p className="mb-4">
              14.9. If any part or provision of these Terms is or becomes illegal, unenforceable, or invalid, that part
              or provision is deemed to be modified to the extent required to remedy the illegality, unenforceability or
              invalidity. If modification is not possible, the part or provision must be treated for all purposes as
              severed from these Terms. The remainder of these Terms will be binding on you.
            </p>
            <p className="mb-4">
              14.10. Subject to clauses 2.1 and 8.6, any variation to these Terms must be in writing and signed by both
              parties.
            </p>
            <p className="mb-4">
              14.11. These Terms set out everything agreed by the parties relating to the Service, and supersede and
              cancel anything discussed, exchanged or agreed prior to the Start Date. The parties have not relied on any
              representation, warranty or agreement relating to the Service that is not expressly set out in these
              Terms, and no such representation, warranty or agreement has any effect from the Start Date. Without
              limiting the previous sentence, the parties agree to contract out of sections 9, 12A and 13 of the Fair
              Trading Act 1986, and that it is fair and reasonable that the parties are bound by this clause 14.10.
            </p>
            <p className="mb-4">
              14.12. You may not assign, novate, subcontract or transfer any right or obligation under these Terms
              without our prior written consent, that consent not to be unreasonably withheld. You remain liable for
              your obligations under these Terms despite any approved assignment, subcontracting or transfer.
            </p>
          </div>
        </Container>
      </section>
    </main>
  )
}
