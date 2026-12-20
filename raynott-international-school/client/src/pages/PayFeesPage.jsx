import { DataTable } from '../components/common/DataTable';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { FeePaymentForm } from '../components/forms/FeePaymentForm';
import { ADMISSIONS_DATA } from '../data/admissionsData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './PayFeesPage.css';

export default function PayFeesPage() {
  useDocumentMeta({
    title: 'Pay Fees',
    description:
      'Verify student fee details and initiate remittance through Raynott International School’s authorised payment gateway.',
    path: '/pay-fees',
  });

  return (
    <div className="pay-fees-page">
      <PageHero
        eyebrow="Fee Remittance"
        title="Online Fee Payment Desk"
        subtitle="Validate student details before proceeding to the school’s authorised external payment gateway."
      />

      <section className="section">
        <div className="container stack-lg">
          <FeePaymentForm />

          <div>
            <SectionHeading eyebrow="Reference" title="Approved Annual Fee Schedule" />
            <DataTable
              caption="Fee Structure (2027–28)"
              columns={ADMISSIONS_DATA.feeColumns}
              rows={ADMISSIONS_DATA.feeRows}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
