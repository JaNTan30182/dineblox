import React from 'react';
import { Scale, FileText, Shield, AlertTriangle, Users, Gavel, Clock, Mail } from 'lucide-react';

const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Scale className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Terms of Service</h1>
          <p className="text-xl text-gray-600">
            Please read these terms carefully before using our service.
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
                <FileText className="w-6 h-6 text-amber-600 mr-2" />
                Agreement to Terms
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Welcome to Dineblox ("we," "our," or "us"). These Terms of Service ("Terms") govern your use of our restaurant recommendation service, including our website and mobile application (collectively, the "Service").
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access the Service.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-amber-800 text-sm">
                  <strong>Important:</strong> These Terms constitute a legally binding agreement between you and Dineblox. Please read them carefully.
                </p>
              </div>
            </section>

            {/* Service Description */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Description of Service</h2>
              
              <p className="text-gray-700 mb-4">Dineblox provides:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">AI-Powered Recommendations</h4>
                  <p className="text-sm text-gray-700">Personalized dish recommendations using artificial intelligence and machine learning algorithms.</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Restaurant Information</h4>
                  <p className="text-sm text-gray-700">Comprehensive database of restaurants, menus, and dish information.</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Review Aggregation</h4>
                  <p className="text-sm text-gray-700">Curated reviews and ratings from multiple platforms and sources.</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">User Preferences</h4>
                  <p className="text-sm text-gray-700">Personalized experience based on dietary restrictions and food preferences.</p>
                </div>
              </div>
            </section>

            {/* User Accounts */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Users className="w-6 h-6 text-amber-600 mr-2" />
                User Accounts and Registration
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Account Creation</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>You must be at least 13 years old to create an account</li>
                    <li>You must provide accurate and complete information</li>
                    <li>You are responsible for maintaining the security of your account</li>
                    <li>You must notify us immediately of any unauthorized use</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Account Responsibilities</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Keep your login credentials confidential</li>
                    <li>Update your information when it changes</li>
                    <li>Use the Service only for lawful purposes</li>
                    <li>Respect other users and the community</li>
                  </ul>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 text-sm">
                    <strong>Account Termination:</strong> We reserve the right to suspend or terminate accounts that violate these Terms or engage in harmful activities.
                  </p>
                </div>
              </div>
            </section>

            {/* Acceptable Use */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Shield className="w-6 h-6 text-amber-600 mr-2" />
                Acceptable Use Policy
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 text-green-700">✓ Permitted Uses</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Search for restaurants and dish recommendations</li>
                    <li>Save and organize your favorite dishes</li>
                    <li>Provide feedback on AI recommendations</li>
                    <li>Share content through provided sharing features</li>
                    <li>Use the Service for personal, non-commercial purposes</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 text-red-700">✗ Prohibited Uses</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe on intellectual property rights</li>
                    <li>Transmit harmful, offensive, or inappropriate content</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>Use automated tools to scrape or harvest data</li>
                    <li>Interfere with the proper functioning of the Service</li>
                    <li>Impersonate others or provide false information</li>
                    <li>Use the Service for commercial purposes without permission</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Intellectual Property Rights</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Our Content</h3>
                  <p className="text-gray-700 mb-2">
                    The Service and its original content, features, and functionality are owned by Dineblox and are protected by:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Copyright, trademark, and other intellectual property laws</li>
                    <li>International copyright treaties and conventions</li>
                    <li>Trade secret and proprietary rights</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">User Content</h3>
                  <p className="text-gray-700 mb-2">
                    By using our Service, you grant us a non-exclusive, worldwide, royalty-free license to:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Use, reproduce, and display your feedback and preferences</li>
                    <li>Improve our AI algorithms and recommendations</li>
                    <li>Provide and enhance the Service</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Third-Party Content</h3>
                  <p className="text-gray-700">
                    Restaurant information, reviews, and images may be sourced from third parties. We respect intellectual property rights and will respond to valid takedown requests.
                  </p>
                </div>
              </div>
            </section>

            {/* Privacy and Data */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Privacy and Data Protection</h2>
              
              <p className="text-gray-700 mb-4">
                Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference.
              </p>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 text-sm">
                  <strong>Privacy Policy:</strong> Please review our <a href="/privacypolicy" className="underline hover:text-blue-900">Privacy Policy</a> to understand how we collect, use, and protect your information.
                </p>
              </div>
            </section>

            {/* Disclaimers */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <AlertTriangle className="w-6 h-6 text-amber-600 mr-2" />
                Disclaimers and Limitations
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Service Availability</h3>
                  <p className="text-gray-700">
                    We strive to provide continuous service but cannot guarantee 100% uptime. The Service may be temporarily unavailable due to maintenance, updates, or technical issues.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Recommendation Accuracy</h3>
                  <p className="text-gray-700">
                    Our AI recommendations are based on available data and algorithms. We do not guarantee the accuracy, completeness, or suitability of recommendations for your specific needs.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Third-Party Information</h3>
                  <p className="text-gray-700">
                    Restaurant information, menus, prices, and availability are provided by third parties and may not always be current or accurate. We are not responsible for third-party content.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Health and Dietary Information</h3>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-800 text-sm">
                      <strong>Important:</strong> Always verify allergen and dietary information directly with restaurants. We are not responsible for adverse reactions or health issues related to food consumption.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Limitation of Liability</h2>
              
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <p className="text-gray-700 mb-4">
                  <strong>TO THE MAXIMUM EXTENT PERMITTED BY LAW:</strong>
                </p>
                
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Dineblox shall not be liable for any indirect, incidental, special, or consequential damages</li>
                  <li>Our total liability shall not exceed the amount you paid for the Service in the 12 months preceding the claim</li>
                  <li>We disclaim all warranties, express or implied, including merchantability and fitness for a particular purpose</li>
                  <li>Some jurisdictions do not allow limitation of liability, so these limitations may not apply to you</li>
                </ul>
              </div>
            </section>

            {/* Indemnification */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Indemnification</h2>
              
              <p className="text-gray-700 mb-4">
                You agree to indemnify, defend, and hold harmless Dineblox and its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from:
              </p>
              
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Your use of the Service</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any third-party rights</li>
                <li>Any content you submit or share through the Service</li>
              </ul>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Termination</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">By You</h3>
                  <p className="text-gray-700">
                    You may terminate your account at any time by contacting us or using the account deletion feature in your settings.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">By Us</h3>
                  <p className="text-gray-700 mb-2">
                    We may terminate or suspend your account immediately, without prior notice, for:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Violation of these Terms</li>
                    <li>Fraudulent or illegal activity</li>
                    <li>Harm to other users or the Service</li>
                    <li>Extended periods of inactivity</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Effect of Termination</h3>
                  <p className="text-gray-700">
                    Upon termination, your right to use the Service will cease immediately. We may retain certain information as required by law or for legitimate business purposes.
                  </p>
                </div>
              </div>
            </section>

            {/* Governing Law */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Gavel className="w-6 h-6 text-amber-600 mr-2" />
                Governing Law and Dispute Resolution
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Governing Law</h3>
                  <p className="text-gray-700">
                    These Terms shall be governed by and construed in accordance with the laws of the State of Maryland, United States, without regard to conflict of law principles.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Dispute Resolution</h3>
                  <p className="text-gray-700 mb-2">
                    Any disputes arising from these Terms or your use of the Service will be resolved through:
                  </p>
                  <ol className="list-decimal list-inside text-gray-700 space-y-1 ml-4">
                    <li><strong>Informal Resolution:</strong> Contact us first to attempt resolution</li>
                    <li><strong>Mediation:</strong> If informal resolution fails, binding mediation</li>
                    <li><strong>Arbitration:</strong> Final binding arbitration if mediation is unsuccessful</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Jurisdiction</h3>
                  <p className="text-gray-700">
                    You agree to submit to the personal jurisdiction of the courts located in Montgomery County, Maryland for any legal proceedings.
                  </p>
                </div>
              </div>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Clock className="w-6 h-6 text-amber-600 mr-2" />
                Changes to Terms
              </h2>
              
              <p className="text-gray-700 mb-4">
                We reserve the right to modify these Terms at any time. We will notify users of material changes by:
              </p>
              
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4 mb-4">
                <li>Posting the updated Terms on our website</li>
                <li>Sending email notifications to registered users</li>
                <li>Displaying prominent notices in the Service</li>
                <li>Providing at least 30 days' notice for significant changes</li>
              </ul>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-amber-800 text-sm">
                  <strong>Continued Use:</strong> Your continued use of the Service after changes become effective constitutes acceptance of the new Terms.
                </p>
              </div>
            </section>

            {/* Miscellaneous */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Miscellaneous</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Severability</h3>
                  <p className="text-gray-700">
                    If any provision of these Terms is found to be unenforceable, the remaining provisions will remain in full force and effect.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Entire Agreement</h3>
                  <p className="text-gray-700">
                    These Terms, together with our Privacy Policy, constitute the entire agreement between you and Dineblox regarding the Service.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Waiver</h3>
                  <p className="text-gray-700">
                    Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Assignment</h3>
                  <p className="text-gray-700">
                    You may not assign or transfer these Terms without our written consent. We may assign these Terms without restriction.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <Mail className="w-6 h-6 text-amber-600 mr-2" />
                Contact Information
              </h2>
              
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Email</h4>
                    <p className="text-gray-700">legal@dineblox.com</p>
                    <p className="text-gray-700">support@dineblox.com</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Mailing Address</h4>
                    <p className="text-gray-700 text-sm">
                      Dineblox Legal Department<br />
                      123 Food Tech Avenue<br />
                      Suite 456<br />
                      Silver Spring, MD 20907<br />
                      United States
                    </p>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <strong>Business Hours:</strong> Monday - Friday @ 9:00 AM - 6:00 PM EST & Saturday @ 10:00 AM - 4:00 PM EST
                  </p>
                </div>
              </div>
            </section>

            {/* Acknowledgment */}
            <section className="border-t border-gray-200 pt-8">
              <div className="bg-burgundy-50 border border-burgundy-200 rounded-lg p-6 text-center">
                <h3 className="text-lg font-semibold text-burgundy-800 mb-2">Acknowledgment</h3>
                <p className="text-burgundy-700 text-sm">
                  By using Dineblox, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service and our Privacy Policy.
                </p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;