import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { GALLERY_TILES } from "../data/goa";


export function CampusGallerySection() {
  const [selectedTile, setSelectedTile] = useState(GALLERY_TILES[0]);
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function openTile(tile) {
    setSelectedTile(tile);
    setIsOpen(true);
  }

  return (
    <section id="campus" className="section bg-muted">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Campus &amp; Student Life</div>
            <h2 className="display-title">Life at the Verna campus.</h2>
          </div>
        </div>

        <p className="body-copy gallery-intro">Explore the transit campus in Verna. The university plans digital classrooms, laboratories, a smart library and recreation areas for its proposed campus.</p>
        <div className="gallery-grid goa-gallery">
          {GALLERY_TILES.map((tile) => (
            <button
              key={tile.title}
              type="button"
              onClick={() => openTile(tile)}
              className="block w-full text-left cursor-pointer gallery-tile"
              aria-label={`View ${tile.title}`}
            >
              <img src={tile.image} alt={tile.alt} loading="lazy" />
              <span className="gallery-caption">
                {tile.title}
                <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        <dialog
          ref={dialogRef}
          className="gallery-dialog" aria-label={selectedTile.title}
          onCancel={() => setIsOpen(false)}
          onClick={(event) => {
            if (event.target === dialogRef.current) {
              setIsOpen(false);
            }
          }}
        >
          <img src={selectedTile.image} alt={selectedTile.alt} />
          <div className="gallery-dialog-footer">
            <span>{selectedTile.title}</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring border border-primary-foreground/50 text-primary-foreground bg-transparent rounded-sm hover:bg-primary-foreground/10 shadow-none h-9 w-9 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
              aria-label="Close photo"
            >
              <X size={24} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </dialog>
      </div>
    </section>
  );
}
