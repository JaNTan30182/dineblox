import React from 'react';
import { Shield, Eye, Lock, Database, Mail, Calendar } from 'lucide-react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: August 27, 2025
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 space-y-8">
            
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Eye className="w-6 h-6 text-amber-600 mr-2" />
                Introduction
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Welcome to Dineblox ("we," "our," or "us"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our restaurant recommendation service, including our website and mobile application (collectively, the "Service").
              </p>
              <p className="text-gray-700 leading-relaxed">
                By using our Service, you agree to the collection and use of information in accordance with this Privacy Policy. If you do not agree with our policies and practices, please do not use our Service.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Database className="w-6 h-6 text-amber-600 mr-2" />
                Information We Collect
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Personal Information</h3>
                  <p className="text-gray-700 mb-2">We may collect the following personal information:</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Name and email address when you create an account</li>
                    <li>Profile information including username and avatar</li>
                    <li>Food preferences and dietary restrictions</li>
                    <li>Location data (with your permission) to provide local restaurant recommendations</li>
                    <li>Communication preferences and contact information</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Usage Information</h3>
                  <p className="text-gray-700 mb-2">We automatically collect certain information about your use of our Service:</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Restaurant searches and viewing history</li>
                    <li>Saved dishes and preferences</li>
                    <li>Feedback on AI recommendations</li>
                    <li>Device information (browser type, operating system, device identifiers)</li>
                    <li>Log data (IP address, access times, pages viewed)</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Third-Party Information</h3>
                  <p className="text-gray-700 mb-2">We may collect information from third-party sources:</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Restaurant data from public APIs and review platforms</li>
                    <li>Social media profile information (if you choose to connect accounts)</li>
                    <li>Authentication services (Google, LinkedIn)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* How We Use Your Information */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Lock className="w-6 h-6 text-amber-600 mr-2" />
                How We Use Your Information
              </h2>
              
              <p className="text-gray-700 mb-4">We use the information we collect for the following purposes:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-amber-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Service Provision</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Provide personalized restaurant recommendations</li>
                    <li>• Generate AI-powered dish suggestions</li>
                    <li>• Save and manage your favorite dishes</li>
                    <li>• Process your searches and preferences</li>
                  </ul>
                </div>
                
                <div className="bg-amber-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Communication</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Send service-related notifications</li>
                    <li>• Respond to your inquiries and support requests</li>
                    <li>• Send newsletters (with your consent)</li>
                    <li>• Provide updates about new features</li>
                  </ul>
                </div>
                
                <div className="bg-amber-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Improvement</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Analyze usage patterns and preferences</li>
                    <li>• Improve our AI recommendation algorithms</li>
                    <li>• Enhance user experience and interface</li>
                    <li>• Develop new features and services</li>
                  </ul>
                </div>
                
                <div className="bg-amber-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Legal & Security</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Comply with legal obligations</li>
                    <li>• Protect against fraud and abuse</li>
                    <li>• Enforce our terms of service</li>
                    <li>• Maintain security and integrity</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Information Sharing */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Information Sharing and Disclosure</h2>
              
              <p className="text-gray-700 mb-4">We do not sell, trade, or rent your personal information to third parties. We may share your information in the following limited circumstances:</p>
              
              <div className="space-y-4">
                <div className="border-l-4 border-amber-500 pl-4">
                  <h4 className="font-semibold text-gray-800 mb-1">Service Providers</h4>
                  <p className="text-gray-700 text-sm">We work with trusted third-party service providers who assist us in operating our Service, such as cloud hosting, analytics, and customer support platforms.</p>
                </div>
                
                <div className="border-l-4 border-amber-500 pl-4">
                  <h4 className="font-semibold text-gray-800 mb-1">Legal Requirements</h4>
                  <p className="text-gray-700 text-sm">We may disclose your information if required by law, court order, or government regulation, or to protect our rights, property, or safety.</p>
                </div>
                
                <div className="border-l-4 border-amber-500 pl-4">
                  <h4 className="font-semibold text-gray-800 mb-1">Business Transfers</h4>
                  <p className="text-gray-700 text-sm">In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the business transaction.</p>
                </div>
                
                <div className="border-l-4 border-amber-500 pl-4">
                  <h4 className="font-semibold text-gray-800 mb-1">Aggregated Data</h4>
                  <p className="text-gray-700 text-sm">We may share aggregated, anonymized data that cannot identify you personally for research, analytics, or marketing purposes.</p>
                </div>
              </div>
            </section>

            {/* Data Security */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Data Security</h2>
              
              <p className="text-gray-700 mb-4">We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Lock className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800 mb-1">Encryption</h4>
                  <p className="text-sm text-gray-600">Data encrypted in transit and at rest</p>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Shield className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800 mb-1">Access Control</h4>
                  <p className="text-sm text-gray-600">Limited access on need-to-know basis</p>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Database className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800 mb-1">Secure Storage</h4>
                  <p className="text-sm text-gray-600">Industry-standard security practices</p>
                </div>
              </div>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Privacy Rights</h2>
              
              <p className="text-gray-700 mb-4">Depending on your location, you may have the following rights regarding your personal information:</p>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Access and Portability</h4>
                    <p className="text-gray-700 text-sm">Request a copy of your personal information and receive it in a portable format.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Correction</h4>
                    <p className="text-gray-700 text-sm">Update or correct inaccurate personal information.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Deletion</h4>
                    <p className="text-gray-700 text-sm">Request deletion of your personal information, subject to legal requirements.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Opt-out</h4>
                    <p className="text-gray-700 text-sm">Unsubscribe from marketing communications and limit data processing.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>To exercise your rights:</strong> Contact us at privacy@dineblox.com or use the settings in your account dashboard. We will respond to your request within 30 days.
                </p>
              </div>
            </section>

            {/* Cookies and Tracking */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Cookies and Tracking Technologies</h2>
              
              <p className="text-gray-700 mb-4">We use cookies and similar technologies to enhance your experience:</p>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Type</th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Purpose</th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-medium">Essential</td>
                      <td className="border border-gray-300 px-4 py-2">Authentication, security, basic functionality</td>
                      <td className="border border-gray-300 px-4 py-2">Session/1 year</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 font-medium">Analytics</td>
                      <td className="border border-gray-300 px-4 py-2">Usage statistics, performance monitoring</td>
                      <td className="border border-gray-300 px-4 py-2">2 years</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-medium">Preferences</td>
                      <td className="border border-gray-300 px-4 py-2">Remember your settings and preferences</td>
                      <td className="border border-gray-300 px-4 py-2">1 year</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <p className="text-sm text-gray-600 mt-4">
                You can control cookies through your browser settings. Note that disabling certain cookies may affect the functionality of our Service.
              </p>
            </section>

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Calendar className="w-6 h-6 text-amber-600 mr-2" />
                Data Retention
              </h2>
              
              <p className="text-gray-700 mb-4">We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this Privacy Policy:</p>
              
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li><strong>Account Information:</strong> Retained while your account is active and for 3 years after account deletion</li>
                <li><strong>Usage Data:</strong> Aggregated data may be retained indefinitely for analytics purposes</li>
                <li><strong>Communication Records:</strong> Retained for 7 years for legal and customer service purposes</li>
                <li><strong>Marketing Data:</strong> Deleted immediately upon unsubscribe request</li>
              </ul>
            </section>

            {/* Children's Privacy */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Children's Privacy</h2>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800 font-medium mb-2">Age Restriction</p>
                <p className="text-red-700 text-sm">
                  Our Service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.
                </p>
              </div>
            </section>

            {/* International Transfers */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">International Data Transfers</h2>
              
              <p className="text-gray-700 mb-4">
                Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your personal information in accordance with this Privacy Policy and applicable data protection laws.
              </p>
            </section>

            {/* Changes to Privacy Policy */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Changes to This Privacy Policy</h2>
              
              <p className="text-gray-700 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically for any changes.
              </p>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-amber-800 text-sm">
                  <strong>Notification:</strong> For significant changes, we will provide at least 30 days' notice via email or prominent notice on our Service.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Mail className="w-6 h-6 text-amber-600 mr-2" />
                Contact Us
              </h2>
              
              <p className="text-gray-700 mb-4">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Email</h4>
                    <p className="text-gray-700">privacy@dineblox.com</p>
                    <p className="text-gray-700">support@dineblox.com</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Mailing Address</h4>
                    <p className="text-gray-700 text-sm">
                      Dineblox Privacy Team<br />
                      123 Food Tech Avenue<br />
                      Suite 456<br />
                      Silver Spring, MD 20907<br />
                      United States
                    </p>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <strong>Response Time:</strong> We aim to respond to all privacy-related inquiries within 5 business days.
                  </p>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;