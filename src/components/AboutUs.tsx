import Reveal from "./Reveal";

export default function AboutUs() {
    return (
        <div className="mx-auto max-w-6xl px-6 py-20 bg-white text-black items-center text-center md:rounded-lg">
            <Reveal><h2 className="text-2xl font-bold">ΣΧΕΤΙΚΑ ΜΕ ΕΜΑΣ</h2></Reveal>
            <Reveal className="mt-4 text-lg text-black/80">
                Στο Barberholic, προσφέρουμε επαγγελματικές υπηρεσίες κουρέματος και περιποίησης γενειάδας. Η ομάδα μας αποτελείται από έμπειρους και ταλαντούχους κουρείς που είναι αφοσιωμένοι στην τέχνη τους. Χρησιμοποιούμε μόνο τα καλύτερα προϊόντα και εργαλεία για να εξασφαλίσουμε ότι κάθε πελάτης φεύγει από το κατάστημά μας με ένα χαμόγελο και ένα τέλειο look.
            </Reveal>
        </div>
    );
}