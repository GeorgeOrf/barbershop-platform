import Reveal from "./Reveal";

const HIGHLIGHTS = [
    { title: "Έμπειροι κουρείς", text: "Ομάδα αφοσιωμένη στην τέχνη της." },
    { title: "Ποιοτικά προϊόντα", text: "Τα καλύτερα προϊόντα και εργαλεία." },
    { title: "Online κράτηση", text: "Κλείστε το ραντεβού σας χωρίς λογαριασμό." },
];

export default function AboutUs() {
    return (
        <section className="mx-auto max-w-6xl bg-white px-6 py-20 text-center text-black md:rounded-lg">
            <Reveal>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-black/50">Σχετικά με εμάς</p>
                <h2 className="mt-3 text-3xl font-black md:text-5xl">Η τέχνη του κουρέματος</h2>
                <div className="mx-auto mt-6 h-1 w-16 bg-black" />
            </Reveal>

            <Reveal className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-black/70">
                Στο Barberholic, προσφέρουμε επαγγελματικές υπηρεσίες κουρέματος και περιποίησης γενειάδας. Η ομάδα μας αποτελείται από έμπειρους και ταλαντούχους κουρείς που είναι αφοσιωμένοι στην τέχνη τους. Χρησιμοποιούμε μόνο τα καλύτερα προϊόντα και εργαλεία για να εξασφαλίσουμε ότι κάθε πελάτης φεύγει από το κατάστημά μας με ένα χαμόγελο και ένα τέλειο look.
            </Reveal>

            <div className="mt-14 grid divide-y divide-black/10 border-y border-black/10 md:grid-cols-3 md:divide-x md:divide-y-0">
                {HIGHLIGHTS.map((item, i) => (
                    <Reveal key={item.title} delay={i * 0.15} className="px-6 py-8">
                        <h3 className="font-bold uppercase tracking-widest">{item.title}</h3>
                        <p className="mt-2 text-black/60">{item.text}</p>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}