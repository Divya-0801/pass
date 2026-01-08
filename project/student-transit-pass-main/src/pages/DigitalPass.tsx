import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Bus, Calendar, MapPin, User, Download, Share2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const passData = {
  id: "BP2024-001234",
  studentName: "John Doe",
  studentId: "STU2024001",
  route: "Route A - Downtown to Campus",
  pickupPoint: "Central Station",
  validFrom: "January 1, 2024",
  validUntil: "March 31, 2024",
  status: "active" as const,
};

export default function DigitalPass() {
  return (
    <PageTransition className="min-h-screen bg-background">
      <Header isLoggedIn userName="John Doe" />

      <main className="container py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-3xl font-bold mb-2">Your Digital Bus Pass</h1>
          <p className="text-muted-foreground">
            Show this pass to the bus driver for verification.
          </p>
        </motion.div>

        {/* Digital Pass Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="max-w-md mx-auto"
        >
          <Card className="overflow-hidden shadow-elevated border-0">
            {/* Header with gradient */}
            <div className="gradient-primary p-6 text-primary-foreground relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="5" cy="5" r="1" fill="currentColor" />
                  </pattern>
                  <rect width="100" height="100" fill="url(#grid)" />
                </svg>
              </div>

              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <motion.div
                      whileHover={{ rotate: 10 }}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/20"
                    >
                      <Bus className="h-5 w-5" />
                    </motion.div>
                    <span className="text-lg font-bold">BusPass</span>
                  </div>
                  <StatusBadge
                    status={passData.status}
                    className="bg-primary-foreground/20 text-primary-foreground"
                  />
                </div>

                <div className="mb-4">
                  <p className="text-sm opacity-80">Student Name</p>
                  <p className="text-2xl font-bold">{passData.studentName}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-xs opacity-80">Student ID</p>
                    <p className="font-medium">{passData.studentId}</p>
                  </div>
                  <div className="h-8 w-px bg-primary-foreground/30" />
                  <div>
                    <p className="text-xs opacity-80">Pass ID</p>
                    <p className="font-medium">{passData.id}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <CardContent className="p-6">
              <div className="flex flex-col items-center mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="p-4 bg-card rounded-xl border shadow-card"
                >
                  <QRCodeSVG
                    value={`BUSPASS:${passData.id}`}
                    size={160}
                    level="H"
                    includeMargin
                    bgColor="transparent"
                    fgColor="hsl(222, 47%, 11%)"
                  />
                </motion.div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Scan for verification
                </p>
              </div>

              {/* Pass Details */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Route</p>
                    <p className="font-medium">{passData.route}</p>
                    <p className="text-sm text-muted-foreground">
                      Pickup: {passData.pickupPoint}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Validity Period</p>
                    <p className="font-medium">
                      {passData.validFrom} - {passData.validUntil}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <Button variant="outline" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" className="flex-1">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-md mx-auto mt-8"
        >
          <Card className="border shadow-card">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">How to Use</h3>
              <ul className="space-y-3">
                {[
                  "Show this digital pass to the bus driver when boarding",
                  "The QR code can be scanned for quick verification",
                  "Keep your pass accessible on your phone",
                  "Report any issues to the transport office",
                ].map((instruction, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                      {i + 1}
                    </span>
                    <span className="text-sm text-muted-foreground">{instruction}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </PageTransition>
  );
}
