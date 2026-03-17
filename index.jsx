import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Calendar, FileText } from "lucide-react";

export default function PersonalWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-5xl mx-auto space-y-10">

        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">Shanae</h1>
          <p className="text-xl text-gray-300">Receptionist • Customer Service • Aspiring Accounting Professional</p>
          <div className="flex justify-center gap-4 mt-4 flex-wrap">
            <a href="https://calendly.com/" target="_blank">
              <Button className="rounded-2xl bg-white text-black hover:bg-gray-200 flex items-center gap-2">
                <Calendar size={16}/> Book an Interview
              </Button>
            </a>
            <a href="mailto:Notessb761@gmail.com">
              <Button variant="outline" className="rounded-2xl border-white text-white hover:bg-white hover:text-black">
                Contact Me
              </Button>
            </a>
            <a href="#">
              <Button variant="outline" className="rounded-2xl border-white text-white hover:bg-white hover:text-black flex items-center gap-2">
                <FileText size={16}/> Download CV
              </Button>
            </a>
          </div>
        </div>

        {/* Personal Brand Statement */}
        <Card className="rounded-2xl shadow-xl bg-white/5 backdrop-blur border border-white/10">
          <CardContent className="p-8">
            <h2 className="text-2xl font-semibold mb-3">Personal Brand</h2>
            <p className="text-gray-300 leading-relaxed">
              I specialise in creating exceptional first impressions and smooth customer experiences. With a strong background in front-of-house roles and customer-facing environments, I combine professionalism, organisation, and attention to detail to support both clients and internal teams. I am now expanding my skills into accounting and administrative support, bringing accuracy, reliability, and efficiency to every task.
            </p>
          </CardContent>
        </Card>

        {/* Why Hire Me */}
        <Card className="rounded-2xl shadow-xl bg-white/5 backdrop-blur border border-white/10">
          <CardContent className="p-8">
            <h2 className="text-2xl font-semibold mb-4">Why Hire Me</h2>
            <ul className="space-y-3 text-gray-300">
              <li>• Professional and confident first point of contact</li>
              <li>• Strong multitasking ability across reception, admin, and customer service</li>
              <li>• Excellent communication and interpersonal skills</li>
              <li>• High attention to detail – ideal for administrative & accounting tasks</li>
              <li>• Experience handling sensitive information with confidentiality</li>
              <li>• Reliable, organised, and quick to learn new systems</li>
            </ul>
          </CardContent>
        </Card>

        {/* Core Skills for Reception & Accounting */}
        <Card className="rounded-2xl shadow-xl bg-white/5 backdrop-blur border border-white/10">
          <CardContent className="p-8">
            <h2 className="text-2xl font-semibold mb-4">Core Skills</h2>
            <div className="grid grid-cols-2 gap-3 text-gray-300">
              <p>Front Desk & Reception</p>
              <p>Customer Service Excellence</p>
              <p>Call Handling & Scheduling</p>
              <p>Microsoft Office (Word, Excel, Outlook)</p>
              <p>Data Entry & Record Keeping</p>
              <p>Organisation & Time Management</p>
              <p>Cash Handling & Transactions</p>
              <p>Attention to Detail</p>
            </div>
          </CardContent>
        </Card>

        {/* Experience */}
        <Card className="rounded-2xl shadow-xl bg-white/5 backdrop-blur border border-white/10">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold">Experience</h2>

            <div>
              <h3 className="font-semibold text-lg">Junior Retail Assistant – John Lewis & Partners</h3>
              <ul className="list-disc ml-5 mt-2 text-gray-300 space-y-1">
                <li>Delivered premium customer service aligned with a high-end retail brand</li>
                <li>Handled transactions accurately across multiple payment methods</li>
                <li>Maintained high visual merchandising standards</li>
                <li>Worked towards sales and service targets in a team environment</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Reception / Admin Assistant – Office Angels</h3>
              <ul className="list-disc ml-5 mt-2 text-gray-300 space-y-1">
                <li>Acted as a professional front-of-house representative</li>
                <li>Managed calls, emails, and appointment scheduling</li>
                <li>Performed administrative tasks including data entry and document handling</li>
                <li>Maintained confidentiality and organisation in a busy office setting</li>
              </ul>
            </div>

          </CardContent>
        </Card>

        {/* Testimonial Style Section */}
        <Card className="rounded-2xl shadow-xl bg-white/5 backdrop-blur border border-white/10">
          <CardContent className="p-8">
            <h2 className="text-2xl font-semibold mb-3">Professional Strengths</h2>
            <p className="text-gray-300 italic">
              “Known for being reliable, professional, and consistently delivering excellent service, while maintaining a calm and organised approach in fast-paced environments.”
            </p>
          </CardContent>
        </Card>

        {/* Call To Action */}
        <Card className="rounded-2xl shadow-2xl bg-white text-black">
          <CardContent className="p-8 text-center space-y-4">
            <h2 className="text-2xl font-bold">Let’s Work Together</h2>
            <p className="text-gray-700">Actively seeking Receptionist and Entry-Level Accounting opportunities.</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a href="https://calendly.com/" target="_blank">
                <Button className="rounded-2xl flex items-center gap-2">
                  <Calendar size={16}/> Book an Interview
                </Button>
              </a>
              <a href="mailto:Notessb761@gmail.com">
                <Button variant="outline" className="rounded-2xl border-black">
                  Contact Me
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="rounded-2xl shadow-xl bg-white/5 backdrop-blur border border-white/10">
          <CardContent className="p-8">
            <h2 className="text-2xl font-semibold mb-4">Contact</h2>
            <div className="space-y-3 text-gray-300">
              <p className="flex items-center gap-2"><Mail size={16}/> Notessb761@gmail.com</p>
              <p className="flex items-center gap-2"><Phone size={16}/> 07389087015</p>
              <p className="flex items-center gap-2"><MapPin size={16}/> London, UK</p>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
