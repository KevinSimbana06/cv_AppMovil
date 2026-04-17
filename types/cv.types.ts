export interface PersonalInfo{
    fullName: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
}

export interface Experience{
    id: string;
    company: string;
    position: string;
    startDate: Date;
    endDate: Date;
    description: string;
}

export interface Education{
    id: string;
    institution: string;
    degree: string;
    field: string;
    graduationYear: string;
}

export interface CVData{
    personalInfo: PersonalInfo;
    experiences: Experience[];
    education: Education[];
}