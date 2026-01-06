import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Heart, Calendar } from "lucide-react";
import { galleryPhotos } from "@/data/mockData";

const Gallery = () => {
  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <Badge variant="secondary" className="mb-2">Memori Kelas</Badge>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Galeri Kelas
          </h1>
          <p className="text-muted-foreground mt-2 flex items-center gap-2">
            <Camera className="h-4 w-4" />
            Momen dan memori dari kelas kami
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryPhotos.map((photo, index) => (
            <Card
              key={photo.id}
              className="glass-card overflow-hidden group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <Badge variant="secondary" className="mb-2">
                    <Heart className="h-3 w-3 mr-1" />
                    Memory
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-1">{photo.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{photo.description}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {photo.date}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State Message */}
        {galleryPhotos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Camera className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold text-foreground">No photos yet</h3>
            <p className="text-muted-foreground">Class memories will appear here</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Gallery;
