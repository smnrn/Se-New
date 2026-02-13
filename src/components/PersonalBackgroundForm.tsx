import { useState, useEffect } from "react";
import { User, Mail, Phone, Calendar, MapPin, Home, Users, Heart, Facebook, Upload, CheckCircle2, ArrowLeft, Languages, Briefcase } from "lucide-react";
import { getProvinces, getCitiesByProvince, getBarangaysByCity } from "../data/philippineLocations";
import { ProgressStepper } from "./ProgressStepper";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { format, differenceInYears } from "date-fns";
import { PersonalBackgroundData } from "../App";
import { SampleGuideModal } from "./SampleGuideModal";
import idPhotoExampleImg from "figma:asset/05f0922574b312d6c6aa140edc0888f49fb3c534.png";

interface PersonalBackgroundFormProps {
  onNext: () => void;
  onStepClick?: (step: number) => void;
  maxPageReached?: number;
  onBackToWelcome: () => void;
  data: PersonalBackgroundData;
  setData: (data: PersonalBackgroundData) => void;
}

export function PersonalBackgroundForm({ onNext, onStepClick, maxPageReached, onBackToWelcome, data, setData }: PersonalBackgroundFormProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [showAgeWarningModal, setShowAgeWarningModal] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attemptedNext, setAttemptedNext] = useState(false);
  
  // Calculate age from birthdate
  const calculateAge = (birthDate: Date) => {
    const today = new Date();
    return differenceInYears(today, birthDate).toString();
  };

  // Calculate date ranges for age restrictions (18-45 years old)
  const today = new Date();
  const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
  const minDate = new Date(today.getFullYear() - 45, today.getMonth(), today.getDate());

  // Handle birthdate change with automatic age calculation and age validation
  const handleBirthdateChange = (date: Date | undefined) => {
    if (date) {
      const age = calculateAge(date);
      const ageNumber = parseInt(age);
      
      if (ageNumber > 45) {
        setShowAgeWarningModal(true);
        setData({ ...data, birthdate: undefined, age: "" });
      } else {
        setData({ ...data, birthdate: date, age });
        // Clear error when valid date is selected
        if (errors.birthdate) {
          setErrors({ ...errors, birthdate: "" });
        }
      }
    } else {
      setData({ ...data, birthdate: date });
    }
  };
  
  const isFormValid = () => {
    // Check all required fields marked with asterisks
    return (
      data.firstName.trim() !== "" &&
      data.lastName.trim() !== "" &&
      data.birthdate !== undefined &&
      data.gender.trim() !== "" &&
      data.birthPlace.trim() !== "" &&
      data.height.trim() !== "" &&
      data.weight.trim() !== "" &&
      data.email.trim() !== "" &&
      data.contactNo.trim() !== "" &&
      data.facebookName.trim() !== "" &&
      data.presentProvince.trim() !== "" &&
      data.presentCity.trim() !== "" &&
      data.presentBarangay.trim() !== "" &&
      data.permanentProvince.trim() !== "" &&
      data.permanentCity.trim() !== "" &&
      data.permanentBarangay.trim() !== "" &&
      data.citizenship.trim() !== "" &&
      data.civilStatus.trim() !== "" &&
      data.sssNo.trim() !== ""
    );
  };

  const formatContactNumber = (value: string) => {
    const digits = value.replace(/\D/g, '');
    
    if (digits.length <= 3) {
      return digits;
    } else if (digits.length <= 6) {
      return `${digits.slice(0, 3)} ${digits.slice(3)}`;
    } else {
      return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 10)}`;
    }
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatContactNumber(e.target.value);
    setData({ ...data, contactNo: formatted });
  };

  const religions = [
    "N/A",
    "Roman Catholic",
    "Islam",
    "Iglesia ni Cristo",
    "Philippine Independent Church",
    "Seventh-day Adventist",
    "Bible Baptist Church",
    "United Church of Christ in the Philippines",
    "Jehovah's Witnesses",
    "Church of Christ",
    "Born Again Christian",
    "Other"
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/jpg")) {
      setData({ ...data, idPhoto: file });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/jpg")) {
      setData({ ...data, idPhoto: file });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!data.firstName.trim()) newErrors.firstName = "First name is required";
    
    if (!data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!data.contactNo.trim()) {
      newErrors.contactNo = "Contact number is required";
    } else if (data.contactNo.replace(/\s/g, '').length !== 10) {
      newErrors.contactNo = "Contact number must be 10 digits";
    }
    
    if (!data.birthdate) newErrors.birthdate = "Date of birth is required";
    if (!data.gender.trim()) newErrors.gender = "Gender is required";
    
    if (!data.citizenship.trim()) {
      newErrors.citizenship = "Nationality is required";
    }
    
    if (!data.civilStatus.trim()) newErrors.civilStatus = "Civil status is required";
    
    if (!data.sssNo.trim()) {
      newErrors.sssNo = "SSS number is required";
    } else if (!/^\d{2}-\d{7}-\d{1}$/.test(data.sssNo) && !/^\d{10}$/.test(data.sssNo)) {
      newErrors.sssNo = "SSS format: XX-XXXXXXX-X or 10 digits";
    }
    
    if (!data.presentProvince.trim()) newErrors.presentProvince = "Present province is required";
    if (!data.presentCity.trim()) newErrors.presentCity = "Present city is required";
    if (!data.presentBarangay.trim()) newErrors.presentBarangay = "Present barangay is required";
    if (!data.permanentProvince.trim()) newErrors.permanentProvince = "Provincial province is required";
    if (!data.permanentCity.trim()) newErrors.permanentCity = "Provincial city is required";
    if (!data.permanentBarangay.trim()) newErrors.permanentBarangay = "Provincial barangay is required";
    if (!data.birthPlace.trim()) newErrors.birthPlace = "Birth place is required";
    if (!data.height.trim()) newErrors.height = "Height is required";
    if (!data.weight.trim()) newErrors.weight = "Weight is required";
    if (!data.facebookName.trim()) newErrors.facebookName = "Facebook name is required";
    if (!data.idPhoto) newErrors.idPhoto = "ID photo is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Helper function to clear error for a specific field
  const clearError = (fieldName: string) => {
    if (errors[fieldName]) {
      setErrors({ ...errors, [fieldName]: "" });
    }
  };

  // State for provinces, cities, and barangays
  const [provinces, setProvinces] = useState<string[]>([]);
  const [presentCities, setPresentCities] = useState<string[]>([]);
  const [presentBarangays, setPresentBarangays] = useState<string[]>([]);
  const [permanentCities, setPermanentCities] = useState<string[]>([]);
  const [permanentBarangays, setPermanentBarangays] = useState<string[]>([]);

  // Fetch provinces on component mount
  useEffect(() => {
    const provinceList = getProvinces();
    setProvinces(provinceList);
  }, []);

  // Fetch present address cities when province changes
  useEffect(() => {
    if (data.presentProvince) {
      const cityList = getCitiesByProvince(data.presentProvince);
      setPresentCities(cityList);
      // Clear city and barangay if the selected city is not in the new list
      if (data.presentCity && !cityList.includes(data.presentCity)) {
        setData({ ...data, presentCity: "", presentBarangay: "" });
      }
    } else {
      setPresentCities([]);
    }
  }, [data.presentProvince]);

  // Fetch present address barangays when city changes
  useEffect(() => {
    if (data.presentProvince && data.presentCity) {
      const barangayList = getBarangaysByCity(data.presentProvince, data.presentCity);
      setPresentBarangays(barangayList);
      // Clear barangay if the selected barangay is not in the new list
      if (data.presentBarangay && !barangayList.includes(data.presentBarangay)) {
        setData({ ...data, presentBarangay: "" });
      }
    } else {
      setPresentBarangays([]);
    }
  }, [data.presentProvince, data.presentCity]);

  // Fetch permanent address cities when province changes
  useEffect(() => {
    if (data.permanentProvince) {
      const cityList = getCitiesByProvince(data.permanentProvince);
      setPermanentCities(cityList);
      // Clear city and barangay if the selected city is not in the new list
      if (data.permanentCity && !cityList.includes(data.permanentCity)) {
        setData({ ...data, permanentCity: "", permanentBarangay: "" });
      }
    } else {
      setPermanentCities([]);
    }
  }, [data.permanentProvince]);

  // Fetch permanent address barangays when city changes
  useEffect(() => {
    if (data.permanentProvince && data.permanentCity) {
      const barangayList = getBarangaysByCity(data.permanentProvince, data.permanentCity);
      setPermanentBarangays(barangayList);
      // Clear barangay if the selected barangay is not in the new list
      if (data.permanentBarangay && !barangayList.includes(data.permanentBarangay)) {
        setData({ ...data, permanentBarangay: "" });
      }
    } else {
      setPermanentBarangays([]);
    }
  }, [data.permanentProvince, data.permanentCity]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            {/* Go Back Button */}
            <button
              onClick={onBackToWelcome}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-gray-600 hover:bg-gray-50 transition-all shadow-sm border border-gray-200 hover:border-[#d2a63c]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Home</span>
            </button>

            {/* Sample Guide Button */}
            <SampleGuideModal currentStep={1} />
          </div>

          {/* Progress Stepper */}
          <ProgressStepper currentStep={1} onStepClick={onStepClick} maxPageReached={maxPageReached} />
        </div>

        {/* Main Form Container */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-[#d2a63c] via-[#e0b451] to-[#d2a63c] px-8 py-6">
            <h1 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
              <User className="w-6 h-6" />
              Personal Information Form
            </h1>
            <p className="text-center text-white/90 mt-1 text-sm">Please fill out all required fields</p>
          </div>

          {/* Form Content */}
          <div className="p-8">
            <div className="space-y-6">
              {/* Full Name */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#d2a63c]" />
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={`${data.firstName} ${data.middleName} ${data.lastName}`.trim()}
                  onChange={(e) => {
                    const parts = e.target.value.split(' ');
                    setData({ 
                      ...data, 
                      firstName: parts[0] || '', 
                      middleName: parts[1] || '', 
                      lastName: parts.slice(2).join(' ') || '' 
                    });
                    // Clear error when user starts typing
                    if (parts[0] && errors.firstName) {
                      clearError('firstName');
                    }
                  }}
                  placeholder="Juan Dela Cruz"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>

              {/* Email and Contact Number */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#d2a63c]" />
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => {
                      setData({ ...data, email: e.target.value });
                      if (e.target.value.trim() && errors.email) {
                        clearError('email');
                      }
                    }}
                    placeholder="juan.delacruz@email.com"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#d2a63c]" />
                    Contact Number <span className="text-red-600">*</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 text-gray-700 font-medium text-sm">
                      +63
                    </div>
                    <input
                      type="text"
                      value={data.contactNo}
                      onChange={(e) => {
                        handleContactChange(e);
                        if (e.target.value.trim() && errors.contactNo) {
                          clearError('contactNo');
                        }
                      }}
                      placeholder="912 345 6789"
                      maxLength={12}
                      className="flex-1 px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                  {errors.contactNo && <p className="text-red-500 text-sm mt-1">{errors.contactNo}</p>}
                </div>
              </div>

              {/* Date of Birth and Gender */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#d2a63c]" />
                    Date of Birth <span className="text-red-600">*</span>
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 text-left flex items-center justify-between hover:border-[#d2a63c] focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all outline-none">
                        <span className={data.birthdate ? "text-gray-900" : "text-gray-400 text-sm"}>
                          {data.birthdate ? format(data.birthdate, "dd/MM/yyyy") : "dd/mm/yyyy"}
                        </span>
                        <Calendar className="w-4 h-4 text-[#d2a63c]" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-white" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={data.birthdate}
                        onSelect={handleBirthdateChange}
                        initialFocus
                        fromDate={minDate}
                        toDate={maxDate}
                        defaultMonth={maxDate}
                      />
                    </PopoverContent>
                  </Popover>
                  {errors.birthdate && <p className="text-red-500 text-sm mt-1">{errors.birthdate}</p>}
                </div>

                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#d2a63c]" />
                    Gender <span className="text-red-600">*</span>
                  </label>
                  <Select value={data.gender} onValueChange={(value) => { 
                    setData({ ...data, gender: value });
                    if (value && errors.gender) clearError('gender');
                  }}>
                    <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
                </div>
              </div>

              {/* Nationality and Civil Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                    <Home className="w-4 h-4 text-[#d2a63c]" />
                    Nationality <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={data.citizenship}
                    onChange={(e) => setData({ ...data, citizenship: e.target.value })}
                    placeholder="Filipino"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                  />
                  {errors.citizenship && <p className="text-red-500 text-sm mt-1">{errors.citizenship}</p>}
                </div>

                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#d2a63c]" />
                    Civil Status <span className="text-red-600">*</span>
                  </label>
                  <Select value={data.civilStatus} onValueChange={(value) => setData({ ...data, civilStatus: value })}>
                    <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="Single">Single</SelectItem>
                      <SelectItem value="Married">Married</SelectItem>
                      <SelectItem value="Widowed">Widowed</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.civilStatus && <p className="text-red-500 text-sm mt-1">{errors.civilStatus}</p>}
                </div>
              </div>

              {/* SSS Number */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#d2a63c]" />
                  SSS Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={data.sssNo}
                  onChange={(e) => setData({ ...data, sssNo: e.target.value })}
                  placeholder="Enter SSS number"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                />
                {errors.sssNo && <p className="text-red-500 text-sm mt-1">{errors.sssNo}</p>}
              </div>

              {/* Present Address */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#d2a63c]" />
                  Present Address <span className="text-red-600">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <Select value={data.presentProvince} onValueChange={(value) => {
                      setData({ ...data, presentProvince: value });
                      if (value && errors.presentProvince) clearError('presentProvince');
                    }}>
                      <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                        <SelectValue placeholder="Select province" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {provinces.map((province) => (
                          <SelectItem key={province} value={province}>
                            {province}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.presentProvince && <p className="text-red-500 text-sm mt-1">{errors.presentProvince}</p>}
                  </div>
                  <div>
                    <Select value={data.presentCity} onValueChange={(value) => {
                      setData({ ...data, presentCity: value });
                      if (value && errors.presentCity) clearError('presentCity');
                    }}>
                      <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                        <SelectValue placeholder="Select city" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {presentCities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.presentCity && <p className="text-red-500 text-sm mt-1">{errors.presentCity}</p>}
                  </div>
                  <div>
                    <Select value={data.presentBarangay} onValueChange={(value) => {
                      setData({ ...data, presentBarangay: value });
                      if (value && errors.presentBarangay) clearError('presentBarangay');
                    }}>
                      <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                        <SelectValue placeholder="Select barangay" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {presentBarangays.map((barangay) => (
                          <SelectItem key={barangay} value={barangay}>
                            {barangay}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.presentBarangay && <p className="text-red-500 text-sm mt-1">{errors.presentBarangay}</p>}
                  </div>
                </div>
              </div>

              {/* Permanent Address */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#d2a63c]" />
                  Permanent Address <span className="text-red-600">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <Select value={data.permanentProvince} onValueChange={(value) => {
                      setData({ ...data, permanentProvince: value });
                      if (value && errors.permanentProvince) clearError('permanentProvince');
                    }}>
                      <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                        <SelectValue placeholder="Select province" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {provinces.map((province) => (
                          <SelectItem key={province} value={province}>
                            {province}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.permanentProvince && <p className="text-red-500 text-sm mt-1">{errors.permanentProvince}</p>}
                  </div>
                  <div>
                    <Select value={data.permanentCity} onValueChange={(value) => {
                      setData({ ...data, permanentCity: value });
                      if (value && errors.permanentCity) clearError('permanentCity');
                    }}>
                      <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                        <SelectValue placeholder="Select city" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {permanentCities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.permanentCity && <p className="text-red-500 text-sm mt-1">{errors.permanentCity}</p>}
                  </div>
                  <div>
                    <Select value={data.permanentBarangay} onValueChange={(value) => {
                      setData({ ...data, permanentBarangay: value });
                      if (value && errors.permanentBarangay) clearError('permanentBarangay');
                    }}>
                      <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                        <SelectValue placeholder="Select barangay" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {permanentBarangays.map((barangay) => (
                          <SelectItem key={barangay} value={barangay}>
                            {barangay}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.permanentBarangay && <p className="text-red-500 text-sm mt-1">{errors.permanentBarangay}</p>}
                  </div>
                </div>
              </div>

              {/* Birth Place */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#d2a63c]" />
                  Birth Place <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={data.birthPlace}
                  onChange={(e) => setData({ ...data, birthPlace: e.target.value })}
                  placeholder="Region, Province, City"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                />
                {errors.birthPlace && <p className="text-red-500 text-sm mt-1">{errors.birthPlace}</p>}
              </div>

              {/* Height and Weight */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                    Height (cm) <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    value={data.height}
                    onChange={(e) => setData({ ...data, height: e.target.value })}
                    placeholder="175"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                  />
                  {errors.height && <p className="text-red-500 text-sm mt-1">{errors.height}</p>}
                </div>

                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                    Weight (kg) <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    value={data.weight}
                    onChange={(e) => setData({ ...data, weight: e.target.value })}
                    placeholder="70"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                  />
                  {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight}</p>}
                </div>
              </div>

              {/* Religion, Facebook, Dialect, Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                    Religion
                  </label>
                  <Select value={data.religion} onValueChange={(value) => setData({ ...data, religion: value })}>
                    <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                      <SelectValue placeholder="Select religion" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      {religions.map((rel) => (
                        <SelectItem key={rel} value={rel}>
                          {rel}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                    <Facebook className="w-4 h-4 text-[#d2a63c]" />
                    Facebook Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={data.facebookName}
                    onChange={(e) => setData({ ...data, facebookName: e.target.value })}
                    placeholder="Juan Dela Cruz"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                  />
                  {errors.facebookName && <p className="text-red-500 text-sm mt-1">{errors.facebookName}</p>}
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                  <Languages className="w-4 h-4 text-[#d2a63c]" />
                  Dialect Spoken
                </label>
                <input
                  type="text"
                  value={data.dialectSpoken}
                  onChange={(e) => setData({ ...data, dialectSpoken: e.target.value })}
                  placeholder="Tagalog, Cebuano, etc."
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                />
              </div>

              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <label className="text-sm font-semibold text-[#1d1912] block mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#d2a63c]" />
                  Skills
                </label>
                <input
                  type="text"
                  value={data.skills}
                  onChange={(e) => setData({ ...data, skills: e.target.value })}
                  placeholder="Emergency response, communication, customer service"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                />
              </div>

              {/* 2x2 ID Photo Section */}
              <div className="bg-gradient-to-br from-[#d2a63c]/10 to-[#e0b451]/10 border-2 border-[#d2a63c] rounded-2xl p-8 mt-8">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-[#1d1912] mb-2 flex items-center justify-center gap-2">
                    <Upload className="w-5 h-5 text-[#d2a63c]" />
                    2x2 ID Photo (within 6 months)<span className="text-red-600">*</span>
                  </h3>
                  <p className="text-sm text-gray-600">
                    Example of acceptable ID photo format:
                  </p>
                </div>

                {/* Example Image */}
                <div className="flex justify-center mb-6">
                  <img 
                    src={idPhotoExampleImg} 
                    alt="Example ID Photo Format" 
                    className="max-w-full h-auto rounded-lg shadow-lg border-4 border-white"
                  />
                </div>

                {/* Upload Area */}
                <div className="flex justify-center">
                  <div
                    className={`border-3 border-dashed rounded-2xl p-8 text-center w-full max-w-md transition-all ${
                      isDragging
                        ? "border-[#d2a63c] bg-[#d2a63c]/10 scale-105"
                        : "border-gray-400 bg-white hover:border-[#d2a63c] hover:bg-[#d2a63c]/5"
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    {data.idPhoto ? (
                      <div className="relative">
                        <img 
                          src={URL.createObjectURL(data.idPhoto)} 
                          alt="ID Photo" 
                          className="w-40 h-40 object-cover rounded-lg mx-auto mb-4 border-2 border-[#d2a63c]"
                        />
                        <button
                          onClick={() => setData({ ...data, idPhoto: undefined })}
                          className="text-sm text-red-600 hover:text-red-700 font-semibold bg-white px-4 py-2 rounded-lg border border-red-300 hover:bg-red-50 transition-all"
                        >
                          Remove Photo
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-[#d2a63c] mx-auto mb-3" />
                        <p className="text-gray-700 mb-2 font-medium">
                          Drag and Drop
                        </p>
                        <p className="text-gray-500 text-sm mb-4">or</p>
                        <label className="inline-block">
                          <input
                            type="file"
                            accept="image/jpeg,.jpg"
                            onChange={handleFileChange}
                            className="hidden"
                          />
                          <span className="px-8 py-3 bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-white rounded-lg cursor-pointer hover:from-[#c39640] hover:to-[#b89043] transition-all inline-block font-semibold shadow-md hover:shadow-lg">
                            Browse Files
                          </span>
                        </label>
                        <p className="text-gray-500 text-xs mt-4">JPG only • Max 3MB</p>
                      </>
                    )}
                  </div>
                </div>
                {errors.idPhoto && <p className="text-red-500 text-sm mt-1">{errors.idPhoto}</p>}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t-2 border-gray-200">
              <button
                onClick={onBackToWelcome}
                className="px-6 py-3 rounded-lg bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50 hover:border-[#d2a63c] transition-all font-semibold flex items-center gap-2 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>

              <button 
                onClick={() => {
                  setAttemptedNext(true);
                  if (validateForm()) {
                    onNext();
                  }
                }}
                className="px-10 py-3 rounded-lg bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-white hover:from-[#c39640] hover:to-[#b89043] disabled:bg-gray-300 disabled:cursor-not-allowed transition-all font-bold shadow-md hover:shadow-lg"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Age Warning Modal */}
      {showAgeWarningModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center space-y-6">
              <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              
              <h2 className="text-[#1d1912] text-2xl font-bold">Age Requirement Not Met</h2>
              
              <p className="text-[#1d1912] text-lg leading-relaxed">
                We sincerely apologize, but applicants must be <strong>45 years old or below</strong> to be eligible for this position.
              </p>
              
              <p className="text-[#4a3f2a] text-base">
                This requirement was stated in the <strong>Data Privacy Notice</strong> under the <strong>Application Requirements</strong> section.
              </p>

              <button
                onClick={() => setShowAgeWarningModal(false)}
                className="mt-6 px-10 py-3 rounded-lg bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-white hover:from-[#c39640] hover:to-[#b89043] transition-all font-bold shadow-lg w-full"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}