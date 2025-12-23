"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { HelpCircle } from "lucide-react";
  
const faqData = [
    {
      question: "What constitutes cyberstalking and what is the punishment?",
      answer: "Cyberstalking involves using electronic communication to harass or stalk someone. Under Section 354D of the Indian Penal Code (IPC), a man who monitors the use by a woman of the internet, email or any other form of electronic communication, commits the offence of stalking. Punishment for the first conviction is imprisonment up to three years and a fine. Subsequent convictions can lead to imprisonment up to five years and a fine."
    },
    {
      question: "What is online harassment and how is it defined legally?",
      answer: "Online harassment can include a range of behaviors like making sexually colored remarks, demanding sexual favors, or showing pornography against the will of a woman. This is covered under Section 354A of the IPC (Sexual Harassment). Punishment varies from rigorous imprisonment up to three years, a fine, or both, depending on the nature of the offense."
    },
    {
      question: "What are the laws against publishing or transmitting obscene material online?",
      answer: "Publishing or transmitting obscene material in electronic form is an offense under Section 67 of the Information Technology (IT) Act, 2000. It is punishable with imprisonment for a term which may extend to three years and with a fine which may extend to five lakh rupees. For a second or subsequent conviction, the imprisonment may extend to five years and the fine to ten lakh rupees."
    },
    {
      question: "What is identity theft and what are the penalties?",
      answer: "Identity theft, or fraudulently using someone else's electronic signature, password, or other unique identification feature, is covered under Section 66C of the IT Act. The penalty is imprisonment of either description for a term which may extend to three years and a fine which may extend to rupees one lakh."
    },
     {
      question: "What does the law say about cheating by impersonation online?",
      answer: "When someone creates a fake profile or pretends to be someone else to deceive others, it falls under 'cheating by personation'. Section 419 of the IPC penalizes this offense with imprisonment of up to three years, or with a fine, or with both. If this is done using a computer, provisions of the IT Act (Section 66D) can also apply, which punishes cheating by personation using a communication device or computer resource with imprisonment up to three years and a fine up to one lakh rupees."
    },
    {
      question: "Is taking and sharing photos of a private act without consent a crime?",
      answer: "Yes, this is known as voyeurism and is a crime under Section 354C of the IPC. It penalizes the act of watching or capturing the image of a woman engaging in a private act where she would usually have the expectation of not being observed. The punishment for a first conviction is imprisonment of not less than one year, but which may extend to three years, and a fine. Subsequent convictions are punished more severely."
    },
    {
      question: "What is cyberbullying and how is it handled by the law?",
      answer: "Cyberbullying isn't a standalone crime in India but its various forms are covered under different laws. For example, it can be prosecuted under Section 67 of the IT Act (publishing obscene information), Section 507 of the IPC (criminal intimidation by anonymous communication), or Section 354A (sexual harassment). The specific charge depends on the nature of the bullying."
    },
    {
      question: "Are there laws against online trolling?",
      answer: "While 'trolling' is not legally defined, the acts can be prosecuted. If a troll's comments are defamatory, they can be charged under Section 499 of the IPC (defamation). If they are threatening, Section 503 (criminal intimidation) may apply. If they are obscene, Section 67 of the IT Act is relevant. The legal action depends on the content and intent of the trolling."
    }
]

export default function Faq() {
    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-3">
                    <HelpCircle className="h-6 w-6 text-primary" />
                    Frequently Asked Questions
                </CardTitle>
                <CardDescription>
                    Common questions about cybercrimes and their legal provisions in India.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Accordion type="single" collapsible className="w-full">
                    {faqData.map((item, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                            <AccordionContent className="whitespace-pre-wrap text-muted-foreground">
                            {item.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}
