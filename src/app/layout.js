// app/layout.js
import "../assets/styles/globals.css";
import "../assets/styles/custom.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "yet-another-react-lightbox/styles.css";
import ClientLayout from "./ClientLayout"; 

export const metadata = {
  title: "MESICH Projects & Solutions Pvt. Ltd. | E-Tender, GeM & Business Solutions",
  description:
    "MESICH Projects & Solutions Pvt. Ltd. provides professional E-Tender Solutions, GeM Registration & Support, Hospitality & Tourism Services, and Parivahan Services across India. Trusted partner for government and business solutions.",

  keywords: [
    "MESICH",
    "MESICH Projects & Solutions",
    "E Tender Solutions",
    "Government Tender Services",
    "GeM Registration",
    "GeM Support",
    "Government e Marketplace",
    "Hospitality Services",
    "Tourism Services",
    "Parivahan Services",
    "Business Solutions India",
    "Tender Consultancy",
    "GST Services",
    "Government Procurement",
    "India Tender Services",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
