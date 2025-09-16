import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FAQSectionProps {
  onBack: () => void;
}

export default function FAQSection({ onBack }: FAQSectionProps) {
  const faqs = [
    {
      question: "How do I buy credits?",
      answer: "Navigate to 'Buy Credits' section, select your desired amount, choose payment method (KPay or Wave Pay), upload payment proof, and wait for admin approval. Credits will be added to your account once approved."
    },
    {
      question: "How long does it take for my credit purchase to be approved?",
      answer: "Credit purchases are typically approved within 2-4 hours during business hours. You'll receive a notification once your request is processed."
    },
    {
      question: "How do I purchase a product?",
      answer: "Browse products by selecting an operator and category, click 'Buy' on your desired product, enter the phone number for delivery, and confirm your order. Your credits will be deducted and the order sent for admin approval."
    },
    {
      question: "What happens if my product order is declined?",
      answer: "If your order is declined, your credits will be refunded to your account automatically. You'll receive a notification explaining the reason for decline."
    },
    {
      question: "Is there a transaction fee?",
      answer: "No, there are no additional transaction fees. The price you see for products and credits is the final amount you'll pay."
    },
    {
      question: "How do I contact support?",
      answer: "You can contact admin support through the 'Contact Admin' option in your profile dropdown menu or use the contact button on the login page."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept KPay and Wave Pay for credit purchases. You'll need to transfer the amount and upload payment proof for verification."
    },
    {
      question: "Can I cancel my order?",
      answer: "Orders can only be cancelled before admin approval. Once approved and processed, orders cannot be cancelled as the service is delivered automatically."
    }
  ];

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onBack}
                data-testid="button-back"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
            </div>
          </CardHeader>
          
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}