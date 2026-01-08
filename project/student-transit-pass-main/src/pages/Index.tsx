import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Bus,
  FileText,
  CreditCard,
  Shield,
  ArrowRight,
  Clock,
  CheckCircle,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";

const features = [
  {
    icon: FileText,
    title: "Easy Application",
    description: "Apply for your bus pass online in minutes with our simple multi-step form.",
  },
  {
    icon: Clock,
    title: "Quick Approval",
    description: "Track your application status in real-time and get approved within 24 hours.",
  },
  {
    icon: Smartphone,
    title: "Digital Pass",
    description: "Access your bus pass anytime on your phone with QR code verification.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Your data is protected with enterprise-grade security measures.",
  },
];

const steps = [
  { step: "01", title: "Create Account", description: "Sign up with your student email and ID" },
  { step: "02", title: "Apply Online", description: "Fill the application form and upload documents" },
  { step: "03", title: "Get Approved", description: "Admin reviews and approves your application" },
  { step: "04", title: "Use Your Pass", description: "Access your digital pass and start commuting" },
];

export default function Index() {
  return (
    <PageTransition className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="container py-20 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <CheckCircle className="h-4 w-4" />
              Trusted by 10,000+ students
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
              Smart Bus Pass
              <br />
              <span className="text-primary">Made Simple</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Say goodbye to paper passes and long queues. Apply, renew, and manage your student bus pass digitally — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="h-12 px-8">
                <Link to="/auth?mode=signup">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="h-12 px-8">
                <Link to="/auth">Login to Dashboard</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative"
          >
            {/* Mock Pass Card */}
            <div className="relative mx-auto max-w-sm">
              <div className="absolute inset-0 gradient-primary rounded-3xl blur-3xl opacity-20" />
              <div className="relative rounded-2xl overflow-hidden shadow-elevated border bg-card">
                <div className="gradient-primary p-6 text-primary-foreground">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Bus className="h-6 w-6" />
                      <span className="font-bold">BusPass</span>
                    </div>
                    <span className="text-xs bg-primary-foreground/20 px-2 py-1 rounded-full">
                      ACTIVE
                    </span>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs opacity-80">Student Name</p>
                    <p className="text-xl font-bold">John Doe</p>
                  </div>
                  <div className="flex gap-6">
                    <div>
                      <p className="text-xs opacity-80">ID</p>
                      <p className="font-medium">STU2024001</p>
                    </div>
                    <div>
                      <p className="text-xs opacity-80">Valid Until</p>
                      <p className="font-medium">Mar 2024</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Route</p>
                    <p className="font-medium">Downtown Express</p>
                  </div>
                  <div className="h-16 w-16 bg-foreground/5 rounded-lg flex items-center justify-center">
                    <div className="grid grid-cols-4 gap-0.5">
                      {[...Array(16)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-2 w-2 rounded-sm ${
                            Math.random() > 0.3 ? "bg-foreground" : "bg-transparent"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-secondary/30 py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Why Choose BusPass?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We've reimagined the student bus pass experience to make it faster, simpler, and completely digital.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="h-full rounded-2xl border bg-card p-6 shadow-card hover:shadow-elevated transition-shadow">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get your digital bus pass in four simple steps.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <div className="text-6xl font-bold text-primary/10 mb-4">{item.step}</div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 translate-x-1/2 w-16 h-0.5 bg-border" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" asChild className="h-12 px-8">
            <Link to="/auth?mode=signup">
              Start Your Application
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
              <Bus className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">BusPass</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 BusPass. Smart Bus Pass Management System.
          </p>
        </div>
      </footer>
    </PageTransition>
  );
}
