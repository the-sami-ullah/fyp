// Mock user database
const MOCK_USERS = [
  {
    id: '1',
    name: 'John Patient',
    email: 'patient@osteox.com',
    password: 'Patient@123',
    role: 'Patient',
    avatar: '👨',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Dr. Sarah Clinician',
    email: 'clinician@osteox.com',
    password: 'Clinician@123',
    role: 'Clinician',
    avatar: '👩‍⚕️',
    specialization: 'Radiology',
    licenseNumber: 'LIC-12345',
    hospital: 'City Hospital',
    createdAt: '2024-01-10T09:00:00Z',
  },
  {
    id: '3',
    name: 'Dr. Ahmed Researcher',
    email: 'researcher@osteox.com',
    password: 'Researcher@123',
    role: 'Researcher',
    avatar: '🔬',
    institution: 'UET Lahore',
    researchArea: 'Medical Imaging AI',
    createdAt: '2024-01-05T14:30:00Z',
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@osteox.com',
    password: 'Admin@123',
    role: 'Admin',
    avatar: '👑',
    createdAt: '2024-01-01T08:00:00Z',
  },
];

// Mock token generation
const generateToken = (user: any) => {
  return `mock-jwt-token-${user.id}-${Date.now()}`;
};

// Mock refresh token
const generateRefreshToken = (user: any) => {
  return `mock-refresh-token-${user.id}-${Date.now()}`;
};

// Mock login function
export const mockLogin = async (email: string, password: string, role: string) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const user = MOCK_USERS.find(
    u => u.email === email && u.password === password && u.role === role
  );

  if (!user) {
    throw new Error('Invalid email, password, or role');
  }

  // Remove password from user object before returning
  const { password: _, ...userWithoutPassword } = user;

  return {
    token: generateToken(user),
    refreshToken: generateRefreshToken(user),
    user: userWithoutPassword,
  };
};

// Mock register function
export const mockRegister = async (userData: any) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Check if user already exists
  const existingUser = MOCK_USERS.find(u => u.email === userData.email);
  
  if (existingUser) {
    throw new Error('User with this email already exists');
  }

  // Create new user
  const newUser = {
    id: String(MOCK_USERS.length + 1),
    name: userData.name,
    email: userData.email,
    password: userData.password,
    role: userData.role,
    avatar: getAvatarForRole(userData.role),
    createdAt: new Date().toISOString(),
  };

  // Add to mock database (in memory)
  MOCK_USERS.push(newUser);

  // Return success without password
  const { password: _, ...userWithoutPassword } = newUser;

  return {
    success: true,
    message: 'Registration successful! Please login.',
    user: userWithoutPassword,
  };
};

// Helper function to get avatar based on role
const getAvatarForRole = (role: string): string => {
  switch (role) {
    case 'Patient': return '👨';
    case 'Clinician': return '👩‍⚕️';
    case 'Researcher': return '🔬';
    case 'Admin': return '👑';
    default: return '👤';
  }
};

// Mock logout function
export const mockLogout = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return { success: true };
};

// Mock get profile
export const mockGetProfile = async (token: string) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Extract user ID from mock token
  const match = token.match(/mock-jwt-token-(\d+)/);
  if (!match) throw new Error('Invalid token');
  
  const userId = match[1];
  const user = MOCK_USERS.find(u => u.id === userId);
  
  if (!user) throw new Error('User not found');
  
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

// Mock refresh token
export const mockRefreshToken = async (refreshToken: string) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const match = refreshToken.match(/mock-refresh-token-(\d+)/);
  if (!match) throw new Error('Invalid refresh token');
  
  const userId = match[1];
  const user = MOCK_USERS.find(u => u.id === userId);
  
  if (!user) throw new Error('User not found');
  
  return {
    token: generateToken(user),
  };
};