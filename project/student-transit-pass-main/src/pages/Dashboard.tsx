import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FileText,
  CreditCard,
  RefreshCw,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  Bus,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const applications = [
  {
    id: "APP001",
    date: "2024-01-15",
    route: "Route A - Downtown to Campus",
    status: "approved" as const,
  },
  {
    id: "APP002",
    date: "2024-03-01",
    route: "Route B - Suburb to Campus",
    status: "pending" as const,
  },
];

const quickActions = [
  {
    title: "Apply for Bus Pass",
    description: "Submit a new bus pass application",
    icon: FileText,
    href: "/apply",
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Renew Pass",
    description: "Extend your current bus pass validity",
    icon: RefreshCw,
    href: "/apply?renew=true",
    color: "bg-accent/10 text-accent",
  },
  {
    title: "View Digital Pass",
    description: "Access your active bus pass",
    icon: CreditCard,
    href: "/pass",
    color: "bg-success/10 text-success",
  },
];

const stats = [
  { label: "Total Applications", value: "2", icon: FileText },
  { label: "Approved", value: "1", icon: CheckCircle },
  { label: "Pending", value: "1", icon: Clock },
  { label: "Rejected", value: "0", icon: XCircle },
];

export default function Dashboard() {
  return (
    <PageTransition className="min-h-screen bg-background">
      <Header isLoggedIn userName="John Doe" />

      <main className="container py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h1>
          <p className="text-muted-foreground">
            Manage your bus pass applications and view your digital pass.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8"
        >
          {stats.map((stat, i) => (
            <Card key={stat.label} className="border shadow-card">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {quickActions.map((action, i) => (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Link to={action.href}>
                    <Card className="border shadow-card hover:shadow-elevated transition-all duration-300 group cursor-pointer">
                      <CardContent className="flex items-center gap-4 p-4">
                        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${action.color}`}>
                          <action.icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium group-hover:text-primary transition-colors">
                            {action.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {action.description}
                          </p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Applications */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Application Status</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/applications">View All</Link>
              </Button>
            </div>
            <Card className="border shadow-card">
              <CardContent className="p-0">
                <div className="divide-y">
                  {applications.map((app, i) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                          <Bus className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{app.id}</p>
                          <p className="text-sm text-muted-foreground">{app.route}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground hidden sm:inline">
                          {app.date}
                        </span>
                        <StatusBadge status={app.status} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Pass Preview */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6"
            >
              <h2 className="text-xl font-semibold mb-4">Your Active Pass</h2>
              <Card className="border shadow-card overflow-hidden">
                <div className="gradient-primary p-6 text-primary-foreground">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Bus className="h-6 w-6" />
                      <span className="font-semibold">BusPass</span>
                    </div>
                    <StatusBadge status="active" className="bg-primary-foreground/20 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Student Name</p>
                    <p className="text-xl font-bold">John Doe</p>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Valid Until</p>
                      <p className="font-medium">March 31, 2024</p>
                    </div>
                    <Button asChild>
                      <Link to="/pass">View Full Pass</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </PageTransition>
  );
}
