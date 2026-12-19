import { notFound } from 'next/navigation';
import { SignUpFormStep } from './lib/definitions';

interface SignUpPageProps {
  params: Promise<{
    step: SignUpFormStep;
  }>;
}

export default async function Page(props: SignUpPageProps) {
  const params = await props.params;
  const id = params.step;

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Edit Invoice',
            href: `/dashboard/invoices/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form invoice={invoice} customers={customers} />
    </main>
  );
}
