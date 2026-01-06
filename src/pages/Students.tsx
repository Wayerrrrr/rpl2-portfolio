import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Mail, User } from "lucide-react";
import { students } from "@/data/mockData";

const Students = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.includes(searchQuery)
  );

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <Badge variant="secondary" className="mb-2">List Siswa/i</Badge>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            List Siswa/i
          </h1>
          <p className="text-muted-foreground mt-2">
            Lihat dan cari siswa/i yang ada di kelas X RPL 2
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md animate-fade-in">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Cari berdasarkan Nama atau NIS"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Students Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredStudents.map((student, index) => (
            <Card
              key={student.id}
              className="glass-card animate-scale-in overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardContent className="p-0">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-6 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold shadow-lg">
                    {student.name.split(" ").map(n => n[0]).join("")}
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground">{student.name}</h3>
                    <p className="text-sm text-muted-foreground">{student.studentId}</p>
                  </div>

                  {student.role && (
                    <Badge variant="secondary" className="w-full justify-center">
                      {student.role}
                    </Badge>
                  )}

                  <div className="space-y-2 pt-2 border-t border-border">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{student.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>NIS: {student.studentId}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No students found matching your search.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Students;
