import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingForm } from "@/components/booking/BookingForm";
import { VehicleIllustration } from "@/components/vehicles/VehicleIllustration";

export function BookingSection() {
  return (
    <section className="booking-sec bg-texture-dark" id="book" aria-labelledby="booking-title">
      <div className="booking-sec__panel bg-lines-primary" aria-hidden="true" />
      <div className="booking-sec__notch" aria-hidden="true" />
      <div className="booking-sec__car" aria-hidden="true" data-anim="fade-left" data-anim-duration="1.4">
        <VehicleIllustration shape="executive" livery="white" />
      </div>
      <div className="container booking-sec__grid">
        <div className="booking-sec__spacer" />
        <div>
          <SectionHeading sub="Online Booking" title="Book your driver now!" tone="light" id="booking-title" anim="fade-up" />
          <div data-anim="fade-up" data-anim-delay="200">
            <BookingForm tone="dark" idPrefix="home-booking" />
          </div>
        </div>
      </div>
    </section>
  );
}
