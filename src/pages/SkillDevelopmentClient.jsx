
import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Star,
  Users,
  Building2,
  ShieldCheck,
  Clock,
} from "lucide-react";

// Hotel brand logos
const hotels = [
  {
    name: "Marriott International",
    logo: "https://imgs.search.brave.com/4WZrSiG8CtOr-mriqNpKwXsRC73I3Dl4yzyprnm8IX4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL21hcnJp/b3R0LWludGVybmF0/aW9uYWwzNjExLmpw/Zw",
  },
  {
    name: "Hilton Hotels",
    logo: "https://imgs.search.brave.com/BxOF0H8i9tkiLdXHFlb4PH0bZT-xf5Mzm5yweWsZKLI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL2hpbHRv/bi1ob3RlbHMtcmVz/b3J0czQyMDcuanBn",
  },
  {
    name: "Hyatt Hotels",
    logo: "https://imgs.search.brave.com/TQW36i_2TKuDDSYxHW1I-3J7gMTm24xX3O-tQ-ahbmU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/bG9vay5uZXQvd3At/Y29udGVudC91cGxv/YWRzLzIwMjIvMTEv/SHlhdHQtTG9nby5w/bmc",
  },
  {
    name: "Four Seasons",
    logo: "https://imgs.search.brave.com/rDU_oJSniUx5E0Xa0ZHwmTrgRUTiuSSh9d-_48fYlz8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL2ZvdXIt/c2Vhc29ucy1ob3Rl/bC1zdC1sb3Vpcy1o/b3RlbDc4MDUubG9n/b3dpay5jb20ud2Vi/cA",
  },
  {
    name: "Taj Hotels",
    logo: "https://imgs.search.brave.com/wSDRQjbGbYqmkTC4xcQb3F8uZ1_Pbc5SXryxBU5ZGnE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzEzLzEvdGFqLXBh/bGFjZS1ob3RlbC1s/b2dvLXBuZ19zZWVr/bG9nby0xMzU0MDEu/cG5n",
  },
  {
    name: "The Oberoi",
    logo: "https://imgs.search.brave.com/4L8cgW6jem_aVr118ieTU_4C0KWshrhTxQzXLwmTyh8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb21w/YW55bG9nb3Mub3Jn/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI1/LzA0L09IUi0yMDE5/LTMwMHgxODIuanBn",
  },


  // UAE Hotels
  {
    name: "Burj Al Arab",
    logo: "https://imgs.search.brave.com/j6UELfTqEhbGHce_AJwNmkg4OfM9HwEKPLqdXCOMBp8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kMXlq/am5weDBwNTNzOC5j/bG91ZGZyb250Lm5l/dC9zdHlsZXMvbG9n/by10aHVtYm5haWwv/czMvMDAxMy8zNjAz/L2JyYW5kLmdpZj9p/dG9rPVQzTEdxTHM2.gif",
  },
  {
    name: "Atlantis The Royal",
    logo: "https://imgs.search.brave.com/NBSyt2x2hdpzGsV0Qr2INv7mtm9iqQk847_tWrduGTg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjMv/MDkvQXRsYW50aXMt/VGhlLVJveWFsLUVt/YmxlbS01MDB4Mjgx/LnBuZw",
  },
  {
    name: "Emirates Palace",
    logo: "https://imgs.search.brave.com/o3g-tWyAOn1JsvISGWsWIiUXVfzsDRJOsvCW_OEegnQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL2VtaXJh/dGVzLXBhbGFjZS1h/YnUtZGhhYmk5NzI1/LmxvZ293aWsuY29t/LndlYnA",
  },
  {
    name: "Jumeirah Beach Hotel",
    logo: "https://imgs.search.brave.com/Hl7-X2iwgK3J5_9ItSUroGPC9nPB4Q6fLqIKtMoKawA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzE3LzEvanVtZWly/YWgtbG9nby1wbmdf/c2Vla2xvZ28tMTcw/MTk3LnBuZw",
  },
 
  // UK Hotels
  {
    name: "The Ritz London",
    logo: "https://imgs.search.brave.com/r6-zSyjDt8i6GLoZFjYZmnJIgE8zOkDwFT0FvYl1nBI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ncmFu/ZGhvdGVsc29mdGhl/d29ybGQuY29tL2xv/Z28vbG9uZG9uLWhv/dGVsLXJpdHotbG9n/by5qcGc",
  },
  {
    name: "The Savoy",
    logo: "https://imgs.search.brave.com/dDweGdsEZ_j3r5tFkI9oeifgZIV2iaK-F1lCYI9t6Qo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZGFIMTV4azhV/L3RoZW1lL2Rhcmsv/bG9nby5zdmc_Yz0x/YnhpZDY0TXVwN2Fj/emV3U0FZTVgmdD0x/NzkwOTc4MjY2MzIz",
  },
  {
    name: "Claridge's",
    logo: "https://www.google.com/s2/favicons?domain=claridges.co.uk&sz=128",
  },
  {
    name: "The Dorchester",
    logo: "https://imgs.search.brave.com/60CunVQBTwvMALl5DF7h6pHE9oreFmip2emXoIEIvbc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ncmFu/ZGhvdGVsc29mdGhl/d29ybGQuY29tL2xv/Z28vbG9uZG9uLXRo/ZS1kb3JjaGVzdGVy/LWxvZ28uanBn",
  },
  {
    name: "The Balmoral",
    logo: "https://www.google.com/s2/favicons?domain=roccofortehotels.com&sz=128",
  },



  
];

// Reusable hotel card
const HotelCard = ({ hotel }) => {
  const [imageError, setImageError] = React.useState(false);

  return (
    <div className="flex-shrink-0 w-[190px] h-[110px] mx-3 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-yellow-500 transition-all duration-300 flex items-center justify-center p-5">
      {!imageError ? (
        <img
          src={hotel.logo}
          alt={`${hotel.name} logo`}
          loading="lazy"
          onError={() => setImageError(true)}
          className="max-w-full max-h-full object-contain"
        />
      ) : (
        <span className="text-center text-sm font-bold text-gray-700">
          {hotel.name}
        </span>
      )}
    </div>
  );
};

// Left to right carousel

const HotelCarousel = () => {
  return (
    <div className="overflow-hidden w-full py-4">
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            duration: 35,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop",
          },
        }}
      >
        {[...hotels, ...hotels].map((hotel, index) => (
          <HotelCard
            key={`${hotel.name}-${index}`}
            hotel={hotel}
          />
        ))}
      </motion.div>
    </div>
  );
};




// Main section
const HotelClientsSection = () => {
  const features = [
    {
      icon: <Clock size={28} />,
      title: "Timely Deployment",
      description:
        "We ensure trained hospitality staff are deployed on schedule to meet your operational requirements.",
    },
    {
      icon: <Star size={28} />,
      title: "Quality Assurance",
      description:
        "Our focus on service standards helps hotels maintain excellent guest experiences.",
    },
    {
      icon: <Users size={28} />,
      title: "Skilled Workforce",
      description:
        "Access dependable professionals for housekeeping, front office, food service and more.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Compliance Excellence",
      description:
        "We emphasize responsible workforce management and applicable employment compliance.",
    },
  ];

  return (
    <section className="bg-gray-50 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}
        <div className="text-center mb-12">
          <span className="text-yellow-600 font-semibold uppercase tracking-widest text-sm">
            Hospitality Workforce Solutions
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">
            Hospitality Industry Leaders
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5 text-base md:text-lg">
            LABOUR BRIDGES INDIA is committed to supporting the hospitality
            industry with reliable, skilled and professional workforce
            solutions.
          </p>
        </div>

        {/* Hotel Carousels */}
        <div className="space-y-3">
          <HotelCarousel />
         
        </div>

      

     

      </div>
    </section>
  );
};

export default HotelClientsSection;
