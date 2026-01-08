import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Check,
  X,
  Eye,
  Users,
  FileText,
  Clock,
  CheckCircle,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

type ApplicationStatus = "pending" | "approved" | "rejected";

interface Application {
  id: string;
  studentName: string;
  studentId: string;
  email: string;
  route: string;
  duration: string;
  appliedDate: string;
  status: ApplicationStatus;
}

const initialApplications: Application[] = [
  {
    id: "APP001",
    studentName: "John Doe",
    studentId: "STU2024001",
    email: "john@example.com",
    route: "Route A - Downtown to Campus",
    duration: "3 Months",
    appliedDate: "2024-01-15",
    status: "pending",
  },
  {
    id: "APP002",
    studentName: "Jane Smith",
    studentId: "STU2024002",
    email: "jane@example.com",
    route: "Route B - Suburb to Campus",
    duration: "6 Months",
    appliedDate: "2024-01-14",
    status: "pending",
  },
  {
    id: "APP003",
    studentName: "Mike Johnson",
    studentId: "STU2024003",
    email: "mike@example.com",
    route: "Route C - Airport Area to Campus",
    duration: "1 Month",
    appliedDate: "2024-01-13",
    status: "approved",
  },
  {
    id: "APP004",
    studentName: "Sarah Wilson",
    studentId: "STU2024004",
    email: "sarah@example.com",
    route: "Route D - City Center Express",
    duration: "12 Months",
    appliedDate: "2024-01-12",
    status: "rejected",
  },
];

const stats = [
  { label: "Total Applications", value: "24", icon: FileText, color: "text-primary" },
  { label: "Pending Review", value: "8", icon: Clock, color: "text-warning" },
  { label: "Approved", value: "14", icon: CheckCircle, color: "text-success" },
  { label: "Total Students", value: "156", icon: Users, color: "text-accent" },
];

export default function Admin() {
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAction = async () => {
    if (!selectedApp || !actionType) return;

    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setApplications((prev) =>
      prev.map((app) =>
        app.id === selectedApp.id
          ? { ...app, status: actionType === "approve" ? "approved" : "rejected" }
          : app
      )
    );

    toast({
      title: actionType === "approve" ? "Application Approved ✓" : "Application Rejected",
      description: `${selectedApp.studentName}'s application has been ${
        actionType === "approve" ? "approved" : "rejected"
      }.`,
    });

    setIsProcessing(false);
    setSelectedApp(null);
    setActionType(null);
  };

  return (
    <PageTransition className="min-h-screen bg-background">
      <Header isLoggedIn userName="Admin" isAdmin />

      <main className="container py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Review and manage student bus pass applications.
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
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-secondary ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 mb-6"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, ID, or application..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Applications Table */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border shadow-card overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        Application
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        Student
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground hidden md:table-cell">
                        Route
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground hidden lg:table-cell">
                        Duration
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <AnimatePresence>
                      {filteredApplications.map((app, i) => (
                        <motion.tr
                          key={app.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="hover:bg-muted/30 transition-colors"
                        >
                          <td className="px-4 py-4">
                            <div>
                              <p className="font-medium">{app.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {app.appliedDate}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div>
                              <p className="font-medium">{app.studentName}</p>
                              <p className="text-sm text-muted-foreground">
                                {app.studentId}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-4 hidden md:table-cell">
                            <p className="text-sm">{app.route}</p>
                          </td>
                          <td className="px-4 py-4 hidden lg:table-cell">
                            <p className="text-sm">{app.duration}</p>
                          </td>
                          <td className="px-4 py-4">
                            <StatusBadge status={app.status} />
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Eye className="h-4 w-4" />
                              </Button>
                              {app.status === "pending" && (
                                <>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-success hover:text-success hover:bg-success/10"
                                    onClick={() => {
                                      setSelectedApp(app);
                                      setActionType("approve");
                                    }}
                                  >
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                    onClick={() => {
                                      setSelectedApp(app);
                                      setActionType("reject");
                                    }}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
              {filteredApplications.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">
                  No applications found matching your criteria.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>

      {/* Confirmation Dialog */}
      <Dialog open={!!selectedApp && !!actionType} onOpenChange={() => setSelectedApp(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === "approve" ? "Approve Application" : "Reject Application"}
            </DialogTitle>
            <DialogDescription>
              {actionType === "approve"
                ? `Are you sure you want to approve ${selectedApp?.studentName}'s bus pass application?`
                : `Are you sure you want to reject ${selectedApp?.studentName}'s bus pass application? This action cannot be undone.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedApp(null)}>
              Cancel
            </Button>
            <Button
              variant={actionType === "approve" ? "default" : "destructive"}
              onClick={handleAction}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="h-4 w-4 border-2 border-current border-t-transparent rounded-full"
                />
              ) : actionType === "approve" ? (
                "Approve"
              ) : (
                "Reject"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageTransition>
  );
}
