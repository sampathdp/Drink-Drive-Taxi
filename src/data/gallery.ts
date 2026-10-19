export type GalleryCategory = "drivers" | "events";

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export const galleryCategories: { value: GalleryCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "drivers", label: "Our Drivers" },
  { value: "events", label: "Weddings & Events" },
];

/** CLIENT PHOTOS — real drivers and event vehicles (number plates blurred). */
export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/driver-white-suv-night.jpg",
    alt: "Designated driver standing beside a customer's white SUV at night",
    caption: "Night driver service — getting you home safely",
    category: "drivers",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/gallery/wedding-car-bmw.jpg",
    alt: "White BMW sedan decorated with pink and white flowers for a wedding",
    caption: "Wedding car with a professional driver",
    category: "events",
    width: 1125,
    height: 1483,
  },
  {
    src: "/images/gallery/driver-sedan-night.jpg",
    alt: "Uniformed driver with arms crossed beside a dark sedan at night",
    caption: "Drink and drive service in Colombo",
    category: "drivers",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/gallery/driver-corporate.jpg",
    alt: "Driver with ID badge standing in front of a white Suzuki car",
    caption: "Corporate driver service",
    category: "drivers",
    width: 720,
    height: 960,
  },
  {
    src: "/images/gallery/wedding-car-byd.jpg",
    alt: "White BYD SUV with a flower bouquet on the bonnet, parked by the sea",
    caption: "Hotel and event driver arrangements",
    category: "events",
    width: 1349,
    height: 1503,
  },
  {
    src: "/images/gallery/driver-white-suv.jpg",
    alt: "Driver in a white shirt leaning against a white SUV",
    caption: "Personal driver for your own vehicle",
    category: "drivers",
    width: 1204,
    height: 1600,
  },
];
