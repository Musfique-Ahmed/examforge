"use client";

import { useState } from "react";
import { User, Bell, Database, Trash2, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";

export function SettingsView() {
  const { toast } = useToast();
  const [name, setName] = useState("Mushfiq S.");
  const [email, setEmail] = useState("mushfiq@example.edu");
  const [emailNotif, setEmailNotif] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [examReminders, setExamReminders] = useState(true);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-serif font-semibold tracking-tight">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your account and preferences.
        </p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            <CardTitle className="text-base">Profile</CardTitle>
          </div>
          <CardDescription>
            Your display name and email.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Display name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <Button
            onClick={() =>
              toast({ title: "Profile saved", variant: "success" })
            }
          >
            Save changes
          </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            <CardTitle className="text-base">Notifications</CardTitle>
          </div>
          <CardDescription>
            Choose what we notify you about.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow
            title="Email notifications"
            desc="Receive updates about your practice packs via email."
            checked={emailNotif}
            onChange={setEmailNotif}
          />
          <Separator />
          <SettingRow
            title="Weekly progress digest"
            desc="A summary of your weekly preparation progress."
            checked={weeklyDigest}
            onChange={setWeeklyDigest}
          />
          <Separator />
          <SettingRow
            title="Exam reminders"
            desc="Get reminded as your exam date approaches."
            checked={examReminders}
            onChange={setExamReminders}
          />
        </CardContent>
      </Card>

      {/* AI */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <CardTitle className="text-base">AI Generation</CardTitle>
          </div>
          <CardDescription>
            Configure how ExamForge generates questions for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Question detail level</p>
              <p className="text-xs text-muted-foreground">
                Default detail level for new practice packs.
              </p>
            </div>
            <Badge variant="muted">Detailed</Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Source confidence</p>
              <p className="text-xs text-muted-foreground">
                Show confidence indicators on detected topics.
              </p>
            </div>
            <Badge variant="success">Always on</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Data */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-primary" />
            <CardTitle className="text-base">Data</CardTitle>
          </div>
          <CardDescription>
            Manage your locally stored data.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Clear all practice data</p>
              <p className="text-xs text-muted-foreground">
                Removes all practice packs and resets demo data.
              </p>
            </div>
            <Button
              variant="outline"
              className="gap-1.5 text-destructive hover:text-destructive"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.localStorage.clear();
                  window.location.reload();
                }
              }}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SettingRow({
  title,
  desc,
  checked,
  onChange,
}: {
  title: string;
  desc: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}