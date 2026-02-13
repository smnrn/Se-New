const validator = require('validator');

const sanitizeString = (str) => {
  if (!str) return '';
  return validator.trim(validator.escape(String(str)));
};

const sanitizeStringNoEscape = (str) => {
  if (!str) return '';
  return validator.trim(String(str));
};

const standardizeEmail = (email) => {
  if (!email) return '';
  return validator.normalizeEmail(email.trim().toLowerCase());
};

const standardizeContactNumber = (contact) => {
  if (!contact) return '';
  const cleaned = contact.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  return contact;
};

const standardizeSSS = (sss) => {
  if (!sss) return '';
  const cleaned = sss.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 2)}-${cleaned.slice(2, 9)}-${cleaned.slice(9)}`;
  }
  return sss;
};

const standardizeName = (name) => {
  if (!name) return '';
  return name.trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

const standardizeDate = (date) => {
  if (!date) return null;
  const parsed = new Date(date);
  return isNaN(parsed.getTime()) ? null : parsed.toISOString();
};

const cleanPersonalInfo = (data) => {
  return {
    firstName: standardizeName(data.firstName),
    middleName: standardizeName(data.middleName),
    lastName: standardizeName(data.lastName),
    email: standardizeEmail(data.email),
    contactNo: standardizeContactNumber(data.contactNo),
    birthdate: standardizeDate(data.birthdate),
    age: data.age ? String(data.age).trim() : '',
    gender: sanitizeStringNoEscape(data.gender),
    citizenship: standardizeName(data.citizenship),
    civilStatus: sanitizeStringNoEscape(data.civilStatus),
    sssNo: standardizeSSS(data.sssNo),
    tinNo: sanitizeStringNoEscape(data.tinNo),
    philhealthNo: sanitizeStringNoEscape(data.philhealthNo),
    pagibigNo: sanitizeStringNoEscape(data.pagibigNo),
    presentProvince: standardizeName(data.presentProvince),
    presentCity: standardizeName(data.presentCity),
    presentBarangay: standardizeName(data.presentBarangay),
    presentHouseNo: sanitizeStringNoEscape(data.presentHouseNo),
    provincialProvince: standardizeName(data.provincialProvince),
    provincialCity: standardizeName(data.provincialCity),
    provincialBarangay: standardizeName(data.provincialBarangay),
    provincialHouseNo: sanitizeStringNoEscape(data.provincialHouseNo),
    birthPlace: standardizeName(data.birthPlace),
    height: sanitizeStringNoEscape(data.height),
    weight: sanitizeStringNoEscape(data.weight),
    bloodType: sanitizeStringNoEscape(data.bloodType),
    facebookName: sanitizeStringNoEscape(data.facebookName),
    idPhoto: data.idPhoto
  };
};

const cleanFamilyBackground = (data) => {
  return {
    fatherFirstName: standardizeName(data.fatherFirstName),
    fatherMiddleName: standardizeName(data.fatherMiddleName),
    fatherLastName: standardizeName(data.fatherLastName),
    fatherOccupation: standardizeName(data.fatherOccupation),
    motherFirstName: standardizeName(data.motherFirstName),
    motherMiddleName: standardizeName(data.motherMiddleName),
    motherLastName: standardizeName(data.motherLastName),
    motherOccupation: standardizeName(data.motherOccupation),
    spouseFirstName: standardizeName(data.spouseFirstName),
    spouseMiddleName: standardizeName(data.spouseMiddleName),
    spouseLastName: standardizeName(data.spouseLastName),
    spouseOccupation: standardizeName(data.spouseOccupation),
    emergencyContactName: standardizeName(data.emergencyContactName),
    emergencyContactRelationship: standardizeName(data.emergencyContactRelationship),
    emergencyContactNumber: standardizeContactNumber(data.emergencyContactNumber),
    emergencyContactAddress: sanitizeStringNoEscape(data.emergencyContactAddress)
  };
};

const cleanEducationalBackground = (data) => {
  return {
    elementarySchool: standardizeName(data.elementarySchool),
    elementaryYearGraduated: sanitizeStringNoEscape(data.elementaryYearGraduated),
    highSchool: standardizeName(data.highSchool),
    highSchoolYearGraduated: sanitizeStringNoEscape(data.highSchoolYearGraduated),
    college: standardizeName(data.college),
    collegeYearGraduated: sanitizeStringNoEscape(data.collegeYearGraduated),
    collegeDegree: sanitizeStringNoEscape(data.collegeDegree),
    vocationalSchool: standardizeName(data.vocationalSchool),
    vocationalYearGraduated: sanitizeStringNoEscape(data.vocationalYearGraduated),
    vocationalCourse: sanitizeStringNoEscape(data.vocationalCourse)
  };
};

const cleanEmploymentEntry = (entry) => {
  return {
    companyName: standardizeName(entry.companyName),
    position: sanitizeStringNoEscape(entry.position),
    dateFrom: standardizeDate(entry.dateFrom),
    dateTo: standardizeDate(entry.dateTo),
    salary: sanitizeStringNoEscape(entry.salary),
    reasonForLeaving: sanitizeStringNoEscape(entry.reasonForLeaving)
  };
};

const cleanEmploymentBackground = (data) => {
  const employment = Array.isArray(data.employment) 
    ? data.employment.map(cleanEmploymentEntry)
    : [];
  
  return { employment };
};

const cleanCharacterReference = (ref) => {
  return {
    name: standardizeName(ref.name),
    occupation: sanitizeStringNoEscape(ref.occupation),
    contactNumber: standardizeContactNumber(ref.contactNumber),
    address: sanitizeStringNoEscape(ref.address)
  };
};

const cleanOtherInformation = (data) => {
  const references = Array.isArray(data.characterReferences)
    ? data.characterReferences.map(cleanCharacterReference)
    : [];

  return {
    characterReferences: references,
    criminalRecord: sanitizeStringNoEscape(data.criminalRecord),
    crimeDetails: sanitizeStringNoEscape(data.crimeDetails),
    healthIssues: sanitizeStringNoEscape(data.healthIssues),
    healthIssueDetails: sanitizeStringNoEscape(data.healthIssueDetails),
    twoYearsCommitment: data.twoYearsCommitment,
    dataPrivacyConsent: data.dataPrivacyConsent
  };
};

const cleanApplicationData = (formData) => {
  const cleaned = {
    personalInfo: {},
    familyBackground: {},
    educationalBackground: {},
    employmentBackground: { employment: [] },
    otherInformation: { characterReferences: [] }
  };

  if (formData.personalInfo) {
    cleaned.personalInfo = cleanPersonalInfo(formData.personalInfo);
  }

  if (formData.familyBackground) {
    cleaned.familyBackground = cleanFamilyBackground(formData.familyBackground);
  }

  if (formData.educationalBackground) {
    cleaned.educationalBackground = cleanEducationalBackground(formData.educationalBackground);
  }

  if (formData.employmentBackground) {
    cleaned.employmentBackground = cleanEmploymentBackground(formData.employmentBackground);
  }

  if (formData.otherInformation) {
    cleaned.otherInformation = cleanOtherInformation(formData.otherInformation);
  }

  return cleaned;
};

const validateCleanedData = (cleanedData) => {
  const errors = [];
  const personal = cleanedData.personalInfo;

  if (!personal.firstName) errors.push('First name is required');
  if (!personal.email || !validator.isEmail(personal.email)) {
    errors.push('Valid email is required');
  }
  if (!personal.contactNo) errors.push('Contact number is required');
  if (!personal.birthdate) errors.push('Birthdate is required');
  if (!personal.gender) errors.push('Gender is required');

  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  sanitizeString,
  sanitizeStringNoEscape,
  standardizeEmail,
  standardizeContactNumber,
  standardizeSSS,
  standardizeName,
  standardizeDate,
  cleanPersonalInfo,
  cleanFamilyBackground,
  cleanEducationalBackground,
  cleanEmploymentBackground,
  cleanOtherInformation,
  cleanApplicationData,
  validateCleanedData
};
