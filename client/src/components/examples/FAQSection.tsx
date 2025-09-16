import FAQSection from '../FAQSection';

export default function FAQSectionExample() {
  return (
    <FAQSection 
      onBack={() => console.log('Back button clicked')} 
    />
  );
}