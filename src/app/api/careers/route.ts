import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Extract form data
    const careerType = formData.get('careerType') as string;
    const fullName = formData.get('fullName') as string;
    const middleName = formData.get('middleName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const nationality = formData.get('nationality') as string;
    const dateOfBirth = formData.get('dateOfBirth') as string;
    const country = formData.get('country') as string;
    const city = formData.get('city') as string;
    
    // Page-specific fields
    const universityName = formData.get('universityName') as string;
    const educationQualification = formData.get('educationQualification') as string;
    const specialization = formData.get('specialization') as string;
    const gpa = formData.get('gpa') as string;
    const linkedinLink = formData.get('linkedinLink') as string;
    
    // Fresh Graduates specific fields
    const graduationYear = formData.get('graduationYear') as string;
    
    // Cooperative Training specific fields
    const educationLevel = formData.get('educationLevel') as string;
    const startDate = formData.get('startDate') as string;
    const endDate = formData.get('endDate') as string;
    const jobTitle = formData.get('jobTitle') as string;
    
    // Experienced Professionals specific fields
    const experience = formData.get('experience') as string;
    
    // Files
    const cv = formData.get('cv') as File;
    const letter = formData.get('letter') as File;
    
    // Validate required fields
    const requiredFields = [
      'careerType', 'fullName', 'middleName', 'lastName', 'email', 'phone',
      'nationality', 'dateOfBirth', 'country', 'city', 'universityName',
      'educationQualification', 'specialization', 'gpa', 'cv'
    ];
    
    for (const field of requiredFields) {
      if (!formData.get(field)) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }
    
    // Validate career type specific fields
    if (careerType === 'Fresh Graduates') {
      if (!graduationYear) {
        return NextResponse.json(
          { error: 'Missing required field: graduationYear' },
          { status: 400 }
        );
      }
    } else if (careerType === 'Cooperative Training') {
      if (!educationLevel || !startDate || !endDate) {
        return NextResponse.json(
          { error: 'Missing required fields for Cooperative Training' },
          { status: 400 }
        );
      }
    } else if (careerType === 'Experienced Professionals') {
      if (!experience || !jobTitle) {
        return NextResponse.json(
          { error: 'Missing required fields for Experienced Professionals' },
          { status: 400 }
        );
      }
    }
    
    // Validate file types
    if (cv && !['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(cv.type)) {
      return NextResponse.json(
        { error: 'Invalid CV file type. Only PDF and DOC files are allowed.' },
        { status: 400 }
      );
    }
    
    if (letter && !['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(letter.type)) {
      return NextResponse.json(
        { error: 'Invalid letter file type. Only PDF and DOC files are allowed.' },
        { status: 400 }
      );
    }
    
    // Here you would typically send the data to your backend service
    // For now, we'll just log the data and return success
    
    // console.log('Career Application Received:', {
    //   careerType,
    //   personalInfo: {
    //     fullName,
    //     middleName,
    //     lastName,
    //     email,
    //     phone,
    //     nationality,
    //     dateOfBirth,
    //     country,
    //     city
    //   },
    //   education: {
    //     universityName,
    //     educationQualification,
    //     specialization,
    //     gpa,
    //     graduationYear,
    //     educationLevel
    //   },
    //   experience: {
    //     experience,
    //     jobTitle
    //   },
    //   training: {
    //     startDate,
    //     endDate
    //   },
    //   links: {
    //     linkedinLink
    //   },
    //   files: {
    //     cv: cv ? cv.name : null,
    //     letter: letter ? letter.name : null
    //   }
    // });
    
    // In a real application, you would:
    // 1. Save the files to a storage service (AWS S3, Google Cloud Storage, etc.)
    // 2. Send the data to your backend API or database
    // 3. Send confirmation emails
    // 4. Log the application for HR review
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Application submitted successfully',
        applicationId: `APP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Error processing career application:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 