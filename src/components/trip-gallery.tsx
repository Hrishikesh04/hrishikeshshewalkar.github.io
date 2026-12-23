import { useState } from "react";
import { ArrowLeft, ArrowRight, Expand, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { internationalPhotos } from "@/lib/portfolio-data";

export function TripGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto =
    selectedIndex === null ? null : (internationalPhotos[selectedIndex] ?? null);

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null
        ? 0
        : (current + internationalPhotos.length - 1) % internationalPhotos.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null ? 0 : (current + 1) % internationalPhotos.length,
    );
  };

  return (
    <>
      <div className="mt-10 grid items-start gap-6 md:grid-cols-3">
        {internationalPhotos.map((photo, index) => (
          <figure
            key={photo.title}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
          >
            <button
              type="button"
              aria-label={`Open photo: ${photo.title}`}
              onClick={() => setSelectedIndex(index)}
              className="group relative block w-full cursor-pointer text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="flex aspect-[3/4] items-center justify-center overflow-hidden bg-panel">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-panel-line bg-panel px-3 py-2 text-xs font-semibold text-signal shadow-float">
                <Expand className="size-3.5" aria-hidden="true" /> View photo
              </span>
            </button>
            <figcaption className="p-6">
              <h3 className="text-xl font-bold tracking-tight">{photo.title}</h3>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-primary">
                <MapPin className="size-3.5" aria-hidden="true" /> {photo.location}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <Dialog
        open={selectedPhoto !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        {selectedPhoto && selectedIndex !== null ? (
          <DialogContent
            className="max-h-[94vh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto border-panel-line bg-panel p-4 text-panel-foreground shadow-panel sm:p-6"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") showPrevious();
              if (event.key === "ArrowRight") showNext();
            }}
          >
            <DialogHeader className="pr-10 text-left">
              <DialogTitle className="text-xl text-panel-foreground sm:text-2xl">
                {selectedPhoto.title}
              </DialogTitle>
              <DialogDescription className="flex items-center gap-1.5 text-panel-muted">
                <MapPin className="size-3.5 text-signal" aria-hidden="true" />{" "}
                {selectedPhoto.location}
              </DialogDescription>
            </DialogHeader>
            <div className="flex min-h-64 items-center justify-center overflow-hidden rounded-2xl bg-panel-line/10">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                decoding="async"
                className="max-h-[62vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p aria-live="polite" className="max-w-2xl text-sm leading-6 text-panel-muted">
                {selectedPhoto.caption}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <span className="mr-2 font-mono text-xs text-panel-muted">
                  {selectedIndex + 1} / {internationalPhotos.length}
                </span>
                <Button
                  type="button"
                  variant="soft"
                  size="icon"
                  onClick={showPrevious}
                  aria-label="Previous trip photo"
                >
                  <ArrowLeft aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="soft"
                  size="icon"
                  onClick={showNext}
                  aria-label="Next trip photo"
                >
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}
