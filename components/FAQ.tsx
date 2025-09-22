"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData = [
    {
      question: "How do I check my warranty information?",
      answer:
        "You can check warranty information using your product serial number on our official website or app. The serial number is usually located on a label at the bottom of the frame or on the battery. If you cannot find the serial number, please contact customer service for assistance.",
    },
    {
      question: "What items are covered under warranty?",
      answer:
        "Our warranty covers major components including battery, motor, frame, controller, and charger. During the warranty period, if failures occur due to manufacturing defects, we will provide free repair or replacement. However, this does not include normal wear and tear, accidents, human damage, or issues caused by modified parts.",
    },
    {
      question: "How long is the warranty period?",
      answer:
        "The standard warranty period is 24 months, calculated from the purchase date. Some high-end models may have longer warranty periods. Please refer to your warranty card or contact customer service for specific warranty terms.",
    },
    {
      question: "How do I apply for warranty repair?",
      answer:
        "Please first contact our customer service center (0800-123-456) or send an email to support@ebike.com, providing your serial number and problem description. Customer service will help you arrange inspection and repair at the nearest authorized service center.",
    },
    {
      question: "Can I still get service after warranty expires?",
      answer:
        "After warranty expiration, you can still enjoy our paid repair services. We provide original parts and professional technical support to ensure your electric bike continues to operate well. Some commonly used consumables are also available at discounted prices.",
    },
    {
      question: "Are there any special battery warranty terms?",
      answer:
        "The battery has a 24-month warranty, but note that under normal use, battery capacity degradation to below 80% of original capacity is considered a failure. Please avoid overcharging/discharging, storage in high-temperature environments, and perform regular maintenance to extend battery life.",
    },
    {
      question: "Can I get repairs at any repair shop?",
      answer:
        "To ensure repair quality and warranty rights, we recommend visiting our authorized service centers for repairs. Repairs at non-authorized locations may affect warranty validity. In emergency situations, please contact customer service first for confirmation.",
    },
    {
      question: "What if I lose my warranty card?",
      answer:
        "Don't worry! Your warranty information is digitally archived. Just provide your purchase invoice and product serial number, and we can look up and restore your warranty information. We recommend registering a member account to manage your warranty data.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-primary-100 p-3 rounded-lg mr-4">
              <HelpCircle className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="section-title mb-0">Frequently Asked Questions</h2>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Below are the most frequently asked questions from users. If you
            don't find the answer you need, please feel free to contact our
            customer service team
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {item.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5 text-primary-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 text-center">
            <div className="bg-primary-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Have Other Questions?
              </h3>
              <p className="text-gray-600 mb-6">
                Our professional customer service team is always ready to serve
                you, providing immediate assistance and professional advice
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Contact Support
                </button>
                <a
                  href="tel:0800-123-456"
                  className="border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  Call Support Hotline
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
