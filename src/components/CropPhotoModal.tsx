import { useRef, useState, type PointerEvent } from "react";
import { motion } from "motion/react";
import { ImageIcon } from "./Icons";
import { ModalShell } from "./ModalShell";

interface CropPhotoModalProps {
  imageSrc: string;
  onCancel: () => void;
  onSave: (croppedDataUrl: string) => void;
  onClose: () => void;
}

const CROP_SIZE = 280;
const CIRCLE_RATIO = 0.78;

export function CropPhotoModal({
  imageSrc,
  onCancel,
  onSave,
  onClose,
}: CropPhotoModalProps) {
  const [zoom, setZoom] = useState(1.1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX - offset.x,
      y: e.clientY - offset.y,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const maxOffset = ((zoom - 1) * CROP_SIZE) / 2 + 40;
    const nextX = Math.max(
      -maxOffset,
      Math.min(maxOffset, e.clientX - dragStartRef.current.x),
    );
    const nextY = Math.max(
      -maxOffset,
      Math.min(maxOffset, e.clientY - dragStartRef.current.y),
    );
    setOffset({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  const handleSave = () => {
    const img = imgRef.current;
    if (!img || !img.naturalWidth || !img.naturalHeight) {
      onSave(imageSrc);
      return;
    }

    const outputSize = 300;
    const canvas = document.createElement("canvas");
    canvas.width = outputSize;
    canvas.height = outputSize;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      onSave(imageSrc);
      return;
    }

    const baseScale = Math.max(
      CROP_SIZE / img.naturalWidth,
      CROP_SIZE / img.naturalHeight,
    );
    const displayW = img.naturalWidth * baseScale * zoom;
    const displayH = img.naturalHeight * baseScale * zoom;

    const circleDiameter = CROP_SIZE * CIRCLE_RATIO;
    const ratio = outputSize / circleDiameter;
    const centerX = outputSize / 2 + offset.x * ratio;
    const centerY = outputSize / 2 + offset.y * ratio;

    ctx.drawImage(
      img,
      centerX - (displayW * ratio) / 2,
      centerY - (displayH * ratio) / 2,
      displayW * ratio,
      displayH * ratio,
    );

    try {
      onSave(canvas.toDataURL("image/png"));
    } catch {
      onSave(imageSrc);
    }
  };

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="crop-photo-title"
      className="pt-7 text-center"
    >
      <h2
        id="crop-photo-title"
        className="text-[18px] font-semibold tracking-[-0.015em] text-[#18181b]"
      >
        Crop your photo
      </h2>
      <p className="mt-1 text-[12px] leading-[1.45] text-[#71717a] max-w-[270px] mx-auto">
        For best results, use a PNG or JPG image at least 300 × 300px.
      </p>

      {/* Square Crop Viewport with Circular Mask Guide */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="mt-4 w-full max-w-[280px] aspect-square mx-auto rounded-[6px] overflow-hidden relative bg-neutral-900 cursor-grab active:cursor-grabbing select-none touch-none"
      >
        <img
          ref={imgRef}
          src={imageSrc}
          alt="Uploaded avatar to crop"
          draggable={false}
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
          }}
          className="w-full h-full object-cover pointer-events-none transition-transform duration-75 ease-out"
        />

        {/* Circular Crop Ring & Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-[78%] h-[78%] rounded-full border-[1.5px] border-white/95 shadow-[0_0_0_9999px_rgba(0,0,0,0.36)]" />
        </div>
      </div>

      {/* Zoom Slider */}
      <div className="mt-4 flex items-center gap-3 max-w-[280px] mx-auto">
        <ImageIcon className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
        <input
          type="range"
          min={1}
          max={2.5}
          step={0.05}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          aria-label="Zoom photo"
          className="crop-slider w-full"
        />
        <ImageIcon className="w-4 h-4 text-[#71717a] shrink-0" />
      </div>

      {/* Actions */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-[40px] rounded-[8px] text-[13px] font-medium text-[#52525b] hover:bg-neutral-100 bg-white transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <motion.button
          type="button"
          onClick={handleSave}
          whileHover={{ backgroundColor: "#27272a" }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.15 }}
          className="h-[40px] rounded-[8px] text-[13px] font-medium bg-[#18181b] text-white cursor-pointer"
        >
          Save Photo
        </motion.button>
      </div>
    </ModalShell>
  );
}
