import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  MapPin,
  Calendar,
  Upload,
  Check,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

const steps = [
  { id: 1, title: "Personal Details", icon: User },
  { id: 2, title: "Route Selection", icon: MapPin },
  { id: 3, title: "Duration", icon: Calendar },
  { id: 4, title: "Documents", icon: Upload },
];

const routes = [
  { id: "route-a", name: "Route A - Downtown to Campus", fare: "$45/month" },
  { id: "route-b", name: "Route B - Suburb to Campus", fare: "$35/month" },
  { id: "route-c", name: "Route C - Airport Area to Campus", fare: "$55/month" },
  { id: "route-d", name: "Route D - City Center Express", fare: "$40/month" },
];

const durations = [
  { value: "1", label: "1 Month", discount: "" },
  { value: "3", label: "3 Months", discount: "5% off" },
  { value: "6", label: "6 Months", discount: "10% off" },
  { value: "12", label: "12 Months", discount: "15% off" },
];

export default function Apply() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    email: "",
    phone: "",
    address: "",
    route: "",
    pickupPoint: "",
    duration: "",
    startDate: "",
    idDocument: null as File | null,
    photo: null as File | null,
  });

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Application Submitted! 🎉",
      description: "Your bus pass application has been submitted for review.",
    });
    
    navigate("/dashboard");
  };

  const updateFormData = (field: string, value: string | File | null) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <PageTransition className="min-h-screen bg-background">
      <Header isLoggedIn userName="John Doe" />

      <main className="container py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Apply for Bus Pass</h1>
          <p className="text-muted-foreground">
            Complete the form below to submit your bus pass application.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={{
                      scale: currentStep === step.id ? 1.1 : 1,
                      backgroundColor:
                        currentStep >= step.id
                          ? "hsl(var(--primary))"
                          : "hsl(var(--muted))",
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-colors"
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5 text-primary-foreground" />
                    ) : (
                      <step.icon
                        className={`h-5 w-5 ${
                          currentStep >= step.id
                            ? "text-primary-foreground"
                            : "text-muted-foreground"
                        }`}
                      />
                    )}
                  </motion.div>
                  <span
                    className={`mt-2 text-xs font-medium hidden sm:block ${
                      currentStep >= step.id
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 w-12 sm:w-24 mx-2 transition-colors ${
                      currentStep > step.id ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form Card */}
        <Card className="max-w-2xl mx-auto border shadow-card">
          <CardHeader>
            <CardTitle>{steps[currentStep - 1].title}</CardTitle>
          </CardHeader>
          <CardContent>
            <AnimatePresence mode="wait">
              {/* Step 1: Personal Details */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={(e) => updateFormData("fullName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="studentId">Student ID</Label>
                      <Input
                        id="studentId"
                        placeholder="STU2024001"
                        value={formData.studentId}
                        onChange={(e) => updateFormData("studentId", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="+1 234 567 8900"
                        value={formData.phone}
                        onChange={(e) => updateFormData("phone", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      placeholder="Enter your full address"
                      value={formData.address}
                      onChange={(e) => updateFormData("address", e.target.value)}
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 2: Route Selection */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label>Select Route</Label>
                    <div className="space-y-3">
                      {routes.map((route) => (
                        <motion.div
                          key={route.id}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          <button
                            type="button"
                            onClick={() => updateFormData("route", route.id)}
                            className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${
                              formData.route === route.id
                                ? "border-primary bg-primary/5 shadow-soft"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`h-4 w-4 rounded-full border-2 ${
                                  formData.route === route.id
                                    ? "border-primary bg-primary"
                                    : "border-muted-foreground"
                                }`}
                              >
                                {formData.route === route.id && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="h-full w-full flex items-center justify-center"
                                  >
                                    <Check className="h-3 w-3 text-primary-foreground" />
                                  </motion.div>
                                )}
                              </div>
                              <span className="font-medium text-left">{route.name}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {route.fare}
                            </span>
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pickupPoint">Pickup Point</Label>
                    <Input
                      id="pickupPoint"
                      placeholder="Enter your preferred pickup point"
                      value={formData.pickupPoint}
                      onChange={(e) => updateFormData("pickupPoint", e.target.value)}
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 3: Duration */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label>Pass Duration</Label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {durations.map((duration) => (
                        <motion.div
                          key={duration.value}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <button
                            type="button"
                            onClick={() => updateFormData("duration", duration.value)}
                            className={`w-full p-4 rounded-lg border text-left transition-all ${
                              formData.duration === duration.value
                                ? "border-primary bg-primary/5 shadow-soft"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{duration.label}</span>
                              {duration.discount && (
                                <span className="text-xs bg-success/10 text-success px-2 py-0.5 rounded-full">
                                  {duration.discount}
                                </span>
                              )}
                            </div>
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => updateFormData("startDate", e.target.value)}
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 4: Documents */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label>Student ID Card</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                      <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Drag and drop or click to upload
                      </p>
                      <input
                        type="file"
                        className="hidden"
                        id="idDocument"
                        accept="image/*,.pdf"
                        onChange={(e) =>
                          updateFormData("idDocument", e.target.files?.[0] || null)
                        }
                      />
                      <Button variant="outline" size="sm" asChild>
                        <label htmlFor="idDocument" className="cursor-pointer">
                          Choose File
                        </label>
                      </Button>
                      {formData.idDocument && (
                        <p className="mt-2 text-sm text-success">
                          ✓ {formData.idDocument.name}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Passport Photo</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                      <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Upload a recent passport-size photo
                      </p>
                      <input
                        type="file"
                        className="hidden"
                        id="photo"
                        accept="image/*"
                        onChange={(e) =>
                          updateFormData("photo", e.target.files?.[0] || null)
                        }
                      />
                      <Button variant="outline" size="sm" asChild>
                        <label htmlFor="photo" className="cursor-pointer">
                          Choose File
                        </label>
                      </Button>
                      {formData.photo && (
                        <p className="mt-2 text-sm text-success">
                          ✓ {formData.photo.name}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back
              </Button>
              {currentStep < 4 ? (
                <Button onClick={handleNext}>
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-5 w-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      Submit Application
                      <Check className="h-4 w-4 ml-1" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </PageTransition>
  );
}
