import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import StatCard from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Camera,
  GraduationCap,
  Image,
  ArrowRight
} from "lucide-react";
import { students, pengurus, classStructure, galleryPhotos } from "@/data/mockData";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center animate-slide-up">
            <Badge variant="secondary" className="mb-4">
              {classStructure.academicYear}
            </Badge>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Welcome to <span className="text-primary">{classStructure.className}</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Selamat datang di website kelas kami, kelas yang penuh dengan tawa dan cerita. Disini kamu bisa mencari tahu informasi tentang kelas kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/gallery">
                <Button variant="hero" size="xl">
                  <Camera className="h-5 w-5" />
                  Galeri Kelas
                </Button>
              </Link>
              <Link to="/students">
                <Button variant="outline" size="xl">
                  Lihat Siswa
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </section>

      {/* Stats Section */}
      <section className="container py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground">Informasi Kelas</h2>
          <p className="text-muted-foreground">Informasi utama tentang kelas kami.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Total Siswa"
            value={students.length}
            icon={<Users className="h-6 w-6" />}
            description="Siswa dan Siswi"
            trend="neutral"
          />
          <StatCard
            title="Pengurus Kelas"
            value={classStructure.officers.length}
            icon={<GraduationCap className="h-6 w-6" />}
            description="Ketua & Wakil, Sekretaris dan Bendahara Kelas"
            trend="neutral"
          />
          <StatCard
            title="Galeri Kelas"
            value={galleryPhotos.length}
            icon={<Image className="h-6 w-6" />}
            description="Memori/Kenangan Kelas Kami"
            trend="neutral"
          />
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="container pb-16">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Class Info Card */}
          <Card className="glass-card animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Informasi Kelas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Wali Kelas</p>
                  <p className="font-medium">{classStructure.homeroom}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ruang Kelas</p>
                  <p className="font-medium">{classStructure.room}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Jadwal Masuk</p>
                  <p className="font-medium">{classStructure.schedule}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Siswa</p>
                  <p className="font-medium">{classStructure.totalStudents}</p>
                </div>
              </div>
              <Link to="/class-structure">
                <Button variant="secondary" className="w-full mt-4">
                  Lihat Struktur Kelas
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Class Officers Card */}
          <Card className="glass-card animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Pengurus Kelas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {classStructure.officers.map((officer) => {
                  const student = pengurus.find(s => s.id === officer.studentId);
                  return (
                    <div
                      key={officer.role}
                      className="flex items-center justify-between rounded-lg bg-muted/50 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                          {student?.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{student?.name}</p>
                          <p className="text-sm text-muted-foreground">{officer.role}</p>
                        </div>
                      </div>
                      <Badge variant="outline">{student?.studentId}</Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
