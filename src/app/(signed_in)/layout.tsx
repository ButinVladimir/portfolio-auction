import LayoutContent from './_ui/LayoutContent';

export default async function LayoutWrapper(props: LayoutProps<'/'>) {
  return <LayoutContent {...props} />;
}
