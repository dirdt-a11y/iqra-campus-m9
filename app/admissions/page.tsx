"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, GraduationCap } from "lucide-react";

interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  program: string;
}

export default function AdmissionsInquiryPage() {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: "",
    email: "",
    phone: "",
    program: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.program) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      program: "",
    });
    setIsSubmitted(false);
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-slate-50/70 dark:bg-slate-950 p-4 sm:p-6 lg:p-8">
      <Card className="w-full max-w-md shadow-lg border-slate-200/80 dark:border-slate-800">
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <GraduationCap className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">
            Admissions Inquiry
          </CardTitle>
          <CardDescription>
            Take the next step in your academic journey. Fill out the form below
            and an admissions advisor will reach out shortly.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold">Inquiry Received</h3>
                <p className="text-sm text-muted-foreground">
                  Thank you,{" "}
                  <span className="font-medium text-foreground">
                    {formData.fullName}
                  </span>
                  . We have sent program details for{" "}
                  <span className="font-medium text-foreground">
                    {formData.program}
                  </span>{" "}
                  to <span className="underline">{formData.email}</span>.
                </p>
              </div>
              <Button variant="outline" onClick={handleReset} className="mt-2">
                Submit Another Inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Jane Doe"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jane.doe@example.com"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              {/* Program Select */}
              <div className="space-y-2">
                <Label htmlFor="program">Program of Interest</Label>
                <Select
                  required
                  value={formData.program}
                  onValueChange={(value) =>
                    setFormData({ ...formData, program: value ?? "" })
                  }
                >
                  <SelectTrigger id="program" className="w-full">
                    <SelectValue placeholder="Select a program" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Computer Science">
                      Computer Science
                    </SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting || !formData.program}
              >
                {isSubmitting ? "Submitting..." : "Request Information"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}