import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Users,
  MapPin,
  Calendar,
  Clock,
  BookOpen,
  Award
} from "lucide-react";
import { pengurus, classStructure } from "@/data/mockData";

const ClassStructure = () => {
  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <Badge variant="secondary" className="mb-2">Struktur Kelas</Badge>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            {classStructure.className}
          </h1>
          <p className="text-muted-foreground mt-2">
            Tahun Ajaran {classStructure.academicYear}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Class Details Card */}
            <Card className="glass-card animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Detail Kelas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Wali Kelas</p>
                      <p className="font-semibold">{classStructure.homeroom}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Ruang Kelas</p>
                      <p className="font-semibold">{classStructure.room}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Jadwal</p>
                      <p className="font-semibold">{classStructure.schedule}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10 text-warning">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Siswa</p>
                      <p className="font-semibold">{classStructure.totalStudents} students</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Class Officers */}
            <Card className="glass-card animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Pengurus Kelas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {classStructure.officers.map((officer, index) => {
                    const student = pengurus.find(s => s.id === officer.studentId);
                    return (
                      <div
                        key={officer.role}
                        className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-muted/50 to-muted p-4 transition-all hover:shadow-md"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                            {student?.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{student?.name}</p>
                            <Badge variant="secondary" className="mt-1">
                              {officer.role}
                            </Badge>
                          </div>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground">
                          NIS: {student?.studentId}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Academic Calendar */}
            <Card className="glass-card animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Kalender Semester
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-sm font-medium text-foreground">Semester Pertama</p>
                    <p className="text-sm text-muted-foreground">Juli - Desember 2025</p>
                  </div>
                  {/* <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-sm font-medium text-foreground">Second Semester</p>
                    <p className="text-sm text-muted-foreground">Jan 2025 - Jun 2025</p>
                  </div> */}
                  {/* <div className="rounded-lg bg-primary/10 p-3 border border-primary/20">
                    <p className="text-sm font-medium text-primary">Current Week</p>
                    <p className="text-sm text-muted-foreground">Week 15 of 22</p>
                  </div> */}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card animate-fade-in">
              <CardHeader>
                <CardTitle>Website Credit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Dibuat Oleh</span>
                    <span className="font-semibold">lovable AI</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Dihandle Oleh</span>
                    <span className="font-semibold">Zaky Fardhan</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Base Code</span>
                    <span className="font-semibold">HTML, CSS, TypeScript, React, Vite</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ClassStructure;
