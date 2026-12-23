
import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Building2,
  Users,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState(0);

  const servicesButtonRef = useRef(null);
  const dropdownRef = useRef(null);

  const navLinks = [
    { name: "Home", href: "/", type: "route" },
    { name: "About Us", href: "/about", type: "route" },
    { name: "Services", type: "dropdown" },
    { name: "Clients", href: "/#clients", type: "hash" },
    { name: "Projects", href: "/projects", type: "route" },
    { name: "Milestones", href: "/milestones", type: "route" },
    { name: "Careers", href: "/careers", type: "route" },
    { name: "Contact Us", href: "/contact", type: "route" },
    { name: "Learning Academy", href: "/lms", type: "route" },
  ];

  // All services in one dropdown
  const services = [
    {
      name: "Construction",
      description: "Construction and infrastructure services",
      href: "/services",
      icon: Building2,
    },
    {
      name: "Staffing (IT & Non IT)",
      description: "Professional workforce solutions",
      href: "/staffing",
      icon: Users,
    },
    {
      name: "Skill Development",
      description: "Training and workforce development solutions",
      href: "/skill-development",
      icon: GraduationCap,
    },
  ];

  // Position desktop dropdown below Services button
  const openDesktopDropdown = () => {
    if (servicesButtonRef.current) {
      const rect = servicesButtonRef.current.getBoundingClientRect();
      setDropdownPosition(rect.left);
      setDesktopServicesOpen(true);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        servicesButtonRef.current &&
        !servicesButtonRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDesktopServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center flex-shrink-0 hover:opacity-80 transition duration-300"
          >
            <img
              src="/logo.jpg"
              alt="LABOURBridge India Logo"
              loading="lazy"
              className="h-10 sm:h-12 w-auto object-contain mr-3"
            />

            <h1 className="text-lg sm:text-xl font-bold text-gray-800 leading-tight">
              LABOUR BRIDGES INDIA
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <div key={link.name}>

                {link.type === "route" && (
                  <Link
                    to={link.href}
                    className="text-gray-700 hover:text-yellow-500 px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200"
                    style={{
                      animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    {link.name}
                  </Link>
                )}

                {link.type === "hash" && (
                  <a
                    href={link.href}
                    className="text-gray-700 hover:text-yellow-500 px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200"
                    style={{
                      animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    {link.name}
                  </a>
                )}

                {link.type === "dropdown" && (
                  <button
                    ref={servicesButtonRef}
                    type="button"
                    onClick={() => {
                      if (desktopServicesOpen) {
                        setDesktopServicesOpen(false);
                      } else {
                        openDesktopDropdown();
                      }
                    }}
                    onMouseEnter={openDesktopDropdown}
                    aria-expanded={desktopServicesOpen}
                    className="flex items-center gap-1 text-gray-700 hover:text-yellow-500 px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200"
                  >
                    Services

                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${
                        desktopServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              className="p-2 rounded-md text-gray-700 hover:text-blue-500 hover:bg-gray-100 transition-all"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP SERVICES DROPDOWN */}
      {desktopServicesOpen && (
        <div
          ref={dropdownRef}
          onMouseLeave={() => setDesktopServicesOpen(false)}
          className="hidden lg:block fixed top-16 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-[9999] overflow-hidden"
          style={{
            left: `${dropdownPosition}px`,
          }}
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.name}
                to={service.href}
                onClick={() => setDesktopServicesOpen(false)}
                className="flex items-center gap-3 px-5 py-4 hover:bg-yellow-50 transition-all duration-200 group"
              >
                <div className="p-2 rounded-lg bg-yellow-100 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white transition-all">
                  <Icon size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-yellow-600">
                    {service.name}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {service.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* MOBILE SIDEBAR */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={closeMobileMenu}
          />

          {/* Sidebar */}
          <div className="fixed top-0 right-0 h-full w-72 sm:w-80 bg-white shadow-2xl z-50 lg:hidden">
            <div className="flex flex-col h-full">

              {/* Sidebar Header */}
              <div className="flex items-center justify-between p-3 border-b border-gray-200 min-h-[60px]">
                <Link
                  to="/"
                  onClick={closeMobileMenu}
                  className="flex items-center min-w-0"
                >
                  <img
                    src="/logo.jpg"
                    alt="LABOURBridge India Logo"
                    className="h-8 w-auto object-contain mr-3"
                  />

                  <div>
                    <h2 className="text-sm font-bold text-gray-800">
                      LABOUR BRIDGES
                    </h2>
                    <p className="text-xs text-blue-600 font-medium">
                      INDIA
                    </p>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                  className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Navigation */}
              <div className="flex-1 px-4 py-6 overflow-y-auto">
                <nav className="space-y-2">
                  {navLinks.map((link) => (
                    <div key={link.name}>

                      {link.type === "route" && (
                        <Link
                          to={link.href}
                          onClick={closeMobileMenu}
                          className="block px-4 py-3 text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-lg transition-all"
                        >
                          {link.name}
                        </Link>
                      )}

                      {link.type === "hash" && (
                        <a
                          href={link.href}
                          onClick={closeMobileMenu}
                          className="block px-4 py-3 text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-lg transition-all"
                        >
                          {link.name}
                        </a>
                      )}

                      {link.type === "dropdown" && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileServicesOpen((prev) => !prev)
                            }
                            aria-expanded={mobileServicesOpen}
                            className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-lg transition-all"
                          >
                            Services

                            <ChevronDown
                              size={18}
                              className={`transition-transform duration-200 ${
                                mobileServicesOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {mobileServicesOpen && (
                            <div className="ml-4 mt-2 pl-3 border-l-2 border-yellow-400">
                              {services.map((service) => {
                                const Icon = service.icon;

                                return (
                                  <Link
                                    key={service.name}
                                    to={service.href}
                                    onClick={closeMobileMenu}
                                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:text-blue-500 hover:bg-gray-50 rounded-lg transition-all"
                                  >
                                    <Icon size={17} />
                                    {service.name}
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
