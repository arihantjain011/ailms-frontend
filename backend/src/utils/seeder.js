
import pool from '../config/database.js';
import { createUser } from '../models/User.js';
import { createCourse } from '../models/Course.js';
import { createLesson } from '../models/Lesson.js';
import { createEnrollment } from '../models/Enrollment.js';

export const mockCourses = [
    {
        id: 1,
        title: "Mastering React & Framer Motion",
        instructor: "Aditya Sharma",
        description: "Learn how to build stunning, high-performance web applications with advanced animations.",
        long_description: "This comprehensive course takes you from React fundamentals to advanced animation techniques using Framer Motion.",
        price: 89.99,
        rating: 4.8,
        reviews_count: 1240,
        students_count: 12000,
        duration: "18h 30m",
        lessons_count: 42,
        level: "Intermediate",
        category: "Development",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        what_you_learn: [
            "Build production-ready React applications from scratch",
            "Master advanced Framer Motion animation techniques",
            "Implement complex gesture-based interactions",
            "Create smooth, performant animations with 60fps"
        ],
        requirements: [
            "Basic knowledge of JavaScript and HTML/CSS",
            "Familiarity with React fundamentals"
        ],
        curriculum: [
            { title: "Getting Started with React 19", lessons: [
                { id: 1, title: "Course Introduction & Setup", duration: "12:00" },
                { id: 2, title: "Understanding JSX Syntax", duration: "18:00" },
                { id: 3, title: "Components & Props Deep Dive", duration: "25:00" },
                { id: 4, title: "State Management Basics", duration: "22:00" },
            ]},
            { title: "Advanced Hooks", lessons: [
                { id: 5, title: "useState & useEffect Mastery", duration: "28:00" },
                { id: 6, title: "useContext for Global State", duration: "20:00" },
                { id: 7, title: "Custom Hooks Creation", duration: "35:00" },
                { id: 8, title: "useReducer for Complex State", duration: "30:00" },
            ]},
            { title: "Framer Motion Fundamentals", lessons: [
                { id: 9, title: "Introduction to Framer Motion", duration: "15:00" },
                { id: 10, title: "Basic Animations & Transitions", duration: "22:00" },
                { id: 11, title: "Spring Animations", duration: "18:00" },
                { id: 12, title: "Gesture Animations", duration: "25:00" },
            ]},
            { title: "Advanced Animation Techniques", lessons: [
                { id: 13, title: "Layout Animations with AnimatePresence", duration: "28:00" },
                { id: 14, title: "Shared Element Transitions", duration: "32:00" },
                { id: 15, title: "Scroll-Based Animations", duration: "35:00" },
                { id: 16, title: "Building Complex Animation Sequences", duration: "40:00" },
            ]},
            { title: "Performance Optimization", lessons: [
                { id: 17, title: "React.memo & useMemo", duration: "20:00" },
                { id: 18, title: "Optimizing Animation Performance", duration: "25:00" },
                { id: 19, title: "Code Splitting & Lazy Loading", duration: "22:00" },
            ]}
        ]
    },
    {
        id: 2,
        title: "UI/UX Design for SaaS Products",
        instructor: "Sneha Patel",
        description: "Deep dive into product design principles that matter for modern software companies.",
        long_description: "Master the art of designing SaaS products that users love.",
        price: 74.99,
        rating: 4.9,
        reviews_count: 890,
        students_count: 8000,
        duration: "12h 15m",
        lessons_count: 28,
        level: "All Levels",
        category: "Design",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        what_you_learn: [
            "Apply design thinking methodology",
            "Conduct effective user research",
            "Build comprehensive design systems",
            "Design intuitive dashboards"
        ],
        requirements: [
            "No prior design experience required",
            "Figma installed on your computer"
        ],
        curriculum: [
            { title: "Design Thinking Fundamentals", lessons: [
                { id: 1, title: "What is Design Thinking?", duration: "15:00" },
                { id: 2, title: "Empathize & Define Stages", duration: "22:00" },
                { id: 3, title: "Ideate & Prototype", duration: "28:00" },
                { id: 4, title: "Testing & Iteration", duration: "20:00" },
            ]},
            { title: "UI Design Principles", lessons: [
                { id: 5, title: "Visual Hierarchy & Layout", duration: "25:00" },
                { id: 6, title: "Color Theory for Digital Products", duration: "30:00" },
                { id: 7, title: "Typography Fundamentals", duration: "22:00" },
                { id: 8, title: "Spacing & Grid Systems", duration: "18:00" },
            ]},
            { title: "User Research Methods", lessons: [
                { id: 9, title: "Conducting User Interviews", duration: "25:00" },
                { id: 10, title: "Creating User Personas", duration: "20:00" },
                { id: 11, title: "User Journey Mapping", duration: "28:00" },
                { id: 12, title: "Usability Testing Basics", duration: "22:00" },
            ]},
            { title: "Figma Mastery", lessons: [
                { id: 13, title: "Figma Interface Overview", duration: "15:00" },
                { id: 14, title: "Auto Layout & Components", duration: "35:00" },
                { id: 15, title: "Prototyping Interactions", duration: "28:00" },
                { id: 16, title: "Design Systems Setup", duration: "40:00" },
            ]}
        ]
    },
    {
        id: 3,
        title: "Advanced Tailwind CSS Techniques",
        instructor: "Aditya Sharma",
        description: "Go beyond the basics and learn how to build complex layouts and custom design systems.",
        long_description: "Take your Tailwind CSS skills to the next level.",
        price: 49.99,
        rating: 4.7,
        reviews_count: 650,
        students_count: 5000,
        duration: "8h 45m",
        lessons_count: 22,
        level: "Advanced",
        category: "Development",
        thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        what_you_learn: [
            "Master Tailwind CSS configuration",
            "Build scalable design systems",
            "Implement advanced responsive design",
            "Create complex animations"
        ],
        requirements: [
            "Basic understanding of HTML and CSS",
            "Familiarity with Tailwind CSS fundamentals"
        ],
        curriculum: [
            { title: "Tailwind Configuration", lessons: [
                { id: 1, title: "Custom Configuration Deep Dive", duration: "20:00" },
                { id: 2, title: "Theme Extension & Customization", duration: "25:00" },
                { id: 3, title: "Plugins & Advanced Setup", duration: "18:00" },
            ]},
            { title: "Advanced Selectors", lessons: [
                { id: 4, title: "Pseudo-classes & Variants", duration: "22:00" },
                { id: 5, title: "Group Hover & Focus Within", duration: "18:00" },
                { id: 6, title: "Custom Arbitrary Values", duration: "15:00" },
            ]},
            { title: "Building Design Systems", lessons: [
                { id: 7, title: "Component Architecture", duration: "28:00" },
                { id: 8, title: "Multi-theme Setup", duration: "25:00" },
                { id: 9, title: "Dark Mode Implementation", duration: "22:00" },
            ]},
            { title: "Complex Layouts", lessons: [
                { id: 10, title: "Grid & Flexbox Patterns", duration: "30:00" },
                { id: 11, title: "Responsive Design Strategies", duration: "25:00" },
                { id: 12, title: "Animation with Tailwind", duration: "20:00" },
            ]}
        ]
    },
    {
        id: 4,
        title: "Full Stack Development with Next.js",
        instructor: "Rohan Desai",
        description: "Build robust full-stack applications with the latest features of Next.js.",
        long_description: "Master modern full-stack development with Next.js 14.",
        price: 99.99,
        rating: 4.9,
        reviews_count: 2100,
        students_count: 15000,
        duration: "24h 00m",
        lessons_count: 56,
        level: "Intermediate",
        category: "Development",
        thumbnail: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        what_you_learn: [
            "Build full-stack applications with Next.js 14",
            "Implement authentication with NextAuth",
            "Create RESTful APIs with Route Handlers",
            "Deploy applications to Vercel"
        ],
        requirements: [
            "JavaScript and React fundamentals",
            "Node.js installed on your machine"
        ],
        curriculum: [
            { title: "Next.js Fundamentals", lessons: [
                { id: 1, title: "Introduction to Next.js 14", duration: "15:00" },
                { id: 2, title: "Project Setup & Structure", duration: "20:00" },
                { id: 3, title: "File-Based Routing", duration: "25:00" },
                { id: 4, title: "Pages vs App Router", duration: "22:00" },
            ]},
            { title: "Server & Client Components", lessons: [
                { id: 5, title: "Understanding Server Components", duration: "28:00" },
                { id: 6, title: "Client Components Best Practices", duration: "25:00" },
                { id: 7, title: "Data Fetching Strategies", duration: "30:00" },
                { id: 8, title: "Streaming & Suspense", duration: "22:00" },
            ]},
            { title: "API Routes & Backend", lessons: [
                { id: 9, title: "Route Handlers", duration: "25:00" },
                { id: 10, title: "Database Integration with Prisma", duration: "35:00" },
                { id: 11, title: "Authentication with NextAuth", duration: "40:00" },
                { id: 12, title: "Error Handling & Validation", duration: "28:00" },
            ]},
            { title: "Deployment & Performance", lessons: [
                { id: 13, title: "Vercel Deployment", duration: "20:00" },
                { id: 14, title: "Caching & Revalidation", duration: "25:00" },
                { id: 15, title: "Performance Optimization", duration: "30:00" },
                { id: 16, title: "Monitoring & Analytics", duration: "18:00" },
            ]}
        ]
    },
    {
        id: 5,
        title: "Python for Data Science & Machine Learning",
        instructor: "Dr. Kavita Reddy",
        description: "Master Python programming and machine learning concepts for data analysis.",
        long_description: "A comprehensive journey from Python basics to building machine learning models.",
        price: 129.99,
        rating: 4.8,
        reviews_count: 3200,
        students_count: 25000,
        duration: "32h 15m",
        lessons_count: 84,
        level: "Beginner",
        category: "Data Science",
        thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        what_you_learn: [
            "Master Python programming from scratch",
            "Perform data analysis with Pandas and NumPy",
            "Create stunning visualizations",
            "Build machine learning models"
        ],
        requirements: [
            "No programming experience required",
            "Basic math knowledge"
        ],
        curriculum: [
            { title: "Python Basics", lessons: [
                { id: 1, title: "Python Installation & Setup", duration: "10:00" },
                { id: 2, title: "Variables & Data Types", duration: "20:00" },
                { id: 3, title: "Control Flow & Functions", duration: "25:00" },
                { id: 4, title: "Object-Oriented Programming", duration: "30:00" },
            ]},
            { title: "NumPy & Pandas", lessons: [
                { id: 5, title: "NumPy Arrays Deep Dive", duration: "35:00" },
                { id: 6, title: "Pandas DataFrames", duration: "40:00" },
                { id: 7, title: "Data Cleaning Techniques", duration: "30:00" },
                { id: 8, title: "Aggregation & Grouping", duration: "25:00" },
            ]},
            { title: "Data Visualization", lessons: [
                { id: 9, title: "Matplotlib Fundamentals", duration: "28:00" },
                { id: 10, title: "Seaborn for Statistical Plots", duration: "25:00" },
                { id: 11, title: "Interactive Charts with Plotly", duration: "30:00" },
            ]},
            { title: "Machine Learning Basics", lessons: [
                { id: 12, title: "Introduction to ML Concepts", duration: "25:00" },
                { id: 13, title: "Linear Regression", duration: "35:00" },
                { id: 14, title: "Classification Algorithms", duration: "40:00" },
                { id: 15, title: "Model Evaluation & Metrics", duration: "30:00" },
            ]}
        ]
    },
    {
        id: 6,
        title: "Digital Marketing Masterclass",
        instructor: "Vikram Singh",
        description: "Learn modern digital marketing strategies including SEO, social media, and paid advertising.",
        long_description: "A complete guide to digital marketing covering SEO, social media, and paid advertising.",
        price: 79.99,
        rating: 4.6,
        reviews_count: 1800,
        students_count: 18000,
        duration: "15h 30m",
        lessons_count: 38,
        level: "All Levels",
        category: "Marketing",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        what_you_learn: [
            "Master search engine optimization",
            "Create effective social media strategies",
            "Build and manage paid campaigns",
            "Develop content marketing plans"
        ],
        requirements: [
            "No prior marketing experience needed",
            "Basic computer skills"
        ],
        curriculum: [
            { title: "Marketing Fundamentals", lessons: [
                { id: 1, title: "Digital Marketing Landscape", duration: "15:00" },
                { id: 2, title: "Customer Persona Development", duration: "20:00" },
                { id: 3, title: "Marketing Funnel Basics", duration: "18:00" },
            ]},
            { title: "SEO Mastery", lessons: [
                { id: 4, title: "Keyword Research", duration: "25:00" },
                { id: 5, title: "On-Page SEO", duration: "30:00" },
                { id: 6, title: "Technical SEO", duration: "28:00" },
                { id: 7, title: "Link Building Strategies", duration: "22:00" },
            ]},
            { title: "Social Media Marketing", lessons: [
                { id: 8, title: "Content Strategy", duration: "20:00" },
                { id: 9, title: "Instagram & Facebook Marketing", duration: "25:00" },
                { id: 10, title: "LinkedIn for B2B", duration: "22:00" },
            ]},
            { title: "Paid Advertising", lessons: [
                { id: 11, title: "Google Ads Fundamentals", duration: "30:00" },
                { id: 12, title: "Facebook Ads Manager", duration: "35:00" },
                { id: 13, title: "Retargeting Strategies", duration: "25:00" },
            ]}
        ]
    },
    {
        id: 7,
        title: "Product Management Fundamentals",
        instructor: "Priya Kapoor",
        description: "Become an effective product manager with skills in strategy, roadmapping, and stakeholder management.",
        long_description: "Learn essential skills to become a successful product manager.",
        price: 69.99,
        rating: 4.7,
        reviews_count: 950,
        students_count: 7000,
        duration: "10h 45m",
        lessons_count: 26,
        level: "Beginner",
        category: "Business",
        thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        what_you_learn: [
            "Define product vision and strategy",
            "Conduct user research and create personas",
            "Build and prioritize product roadmaps",
            "Work effectively with engineering teams"
        ],
        requirements: [
            "No prior experience required",
            "Basic understanding of technology products"
        ],
        curriculum: [
            { title: "Product Management Overview", lessons: [
                { id: 1, title: "What is Product Management?", duration: "15:00" },
                { id: 2, title: "Product Manager Roles", duration: "20:00" },
                { id: 3, title: "Product Lifecycle", duration: "18:00" },
            ]},
            { title: "User Research & Personas", lessons: [
                { id: 4, title: "Customer Discovery", duration: "22:00" },
                { id: 5, title: "Creating User Personas", duration: "25:00" },
                { id: 6, title: "User Story Mapping", duration: "20:00" },
            ]},
            { title: "Roadmapping & Strategy", lessons: [
                { id: 7, title: "Product Strategy Frameworks", duration: "28:00" },
                { id: 8, title: "Building Product Roadmaps", duration: "30:00" },
                { id: 9, title: "Prioritization Techniques", duration: "25:00" },
            ]},
            { title: "Stakeholder Management", lessons: [
                { id: 10, title: "Working with Engineering", duration: "20:00" },
                { id: 11, title: "Communicating with Executives", duration: "18:00" },
            ]}
        ]
    },
    {
        id: 8,
        title: "Figma UI Design Complete Guide",
        instructor: "Mahesh Kumar",
        description: "Master Figma from basics to advanced prototyping and design systems.",
        long_description: "A complete guide to Figma covering everything from basic tools to advanced prototyping.",
        price: 59.99,
        rating: 4.9,
        reviews_count: 2200,
        students_count: 20000,
        duration: "14h 20m",
        lessons_count: 34,
        level: "All Levels",
        category: "Design",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        what_you_learn: [
            "Navigate and use Figma interface fluently",
            "Create professional UI designs from scratch",
            "Build reusable components and variants",
            "Create interactive prototypes"
        ],
        requirements: [
            "No prior Figma experience needed",
            "Figma account (free)"
        ],
        curriculum: [
            { title: "Figma Interface Overview", lessons: [
                { id: 1, title: "Getting Started with Figma", duration: "12:00" },
                { id: 2, title: "Tools & Navigation", duration: "18:00" },
                { id: 3, title: "Frames & Shapes", duration: "20:00" },
            ]},
            { title: "Components & Variants", lessons: [
                { id: 4, title: "Creating Reusable Components", duration: "25:00" },
                { id: 5, title: "Component Variants", duration: "22:00" },
                { id: 6, title: "Auto Layout Mastery", duration: "28:00" },
            ]},
            { title: "Prototyping", lessons: [
                { id: 7, title: "Basic Prototyping", duration: "20:00" },
                { id: 8, title: "Interactive Components", duration: "25:00" },
                { id: 9, title: "Smart Animate", duration: "22:00" },
            ]},
            { title: "Design Systems", lessons: [
                { id: 10, title: "Setting up Design Systems", duration: "30:00" },
                { id: 11, title: "Typography Scales", duration: "25:00" },
                { id: 12, title: "Color Systems", duration: "20:00" },
            ]}
        ]
    },
    {
        id: 9,
        title: "Node.js Backend Development",
        instructor: "Devika Nair",
        description: "Build scalable backend applications with Node.js, Express, and MongoDB.",
        long_description: "Master backend development with Node.js and Express.",
        price: 94.99,
        rating: 4.8,
        reviews_count: 1650,
        students_count: 14000,
        duration: "20h 45m",
        lessons_count: 48,
        level: "Intermediate",
        category: "Development",
        thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Subtle_Breakout_Whip_60fps.mp4",
        what_you_learn: [
            "Build RESTful APIs with Express.js",
            "Work with MongoDB and Mongoose ODM",
            "Implement JWT authentication",
            "Handle file uploads and processing"
        ],
        requirements: [
            "JavaScript fundamentals",
            "Basic understanding of HTTP requests"
        ],
        curriculum: [
            { title: "Node.js Basics", lessons: [
                { id: 1, title: "Node.js Introduction", duration: "15:00" },
                { id: 2, title: "NPM & Package Management", duration: "20:00" },
                { id: 3, title: "File System & Events", duration: "25:00" },
            ]},
            { title: "Express Framework", lessons: [
                { id: 4, title: "Express.js Setup", duration: "18:00" },
                { id: 5, title: "Routing & Middleware", duration: "28:00" },
                { id: 6, title: "REST API Design", duration: "30:00" },
            ]},
            { title: "Database Integration", lessons: [
                { id: 7, title: "MongoDB Fundamentals", duration: "25:00" },
                { id: 8, title: "Mongoose ODM", duration: "30:00" },
                { id: 9, title: "Data Modeling", duration: "28:00" },
            ]},
            { title: "Authentication & Security", lessons: [
                { id: 10, title: "JWT Authentication", duration: "35:00" },
                { id: 11, title: "Password Hashing & Security", duration: "25:00" },
                { id: 12, title: "Role-Based Access Control", duration: "30:00" },
            ]}
        ]
    },
    {
        id: 10,
        title: "Leadership & Team Management",
        instructor: "Riya Mehta",
        description: "Develop essential leadership skills to inspire and manage high-performing teams.",
        long_description: "Master the art of leadership and team management.",
        price: 54.99,
        rating: 4.7,
        reviews_count: 780,
        students_count: 6000,
        duration: "8h 30m",
        lessons_count: 20,
        level: "Intermediate",
        category: "Business",
        thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        what_you_learn: [
            "Develop your unique leadership style",
            "Build and motivate high-performing teams",
            "Communicate effectively at all levels",
            "Handle conflicts and difficult conversations"
        ],
        requirements: [
            "No prior leadership experience needed",
            "Desire to grow as a leader"
        ],
        curriculum: [
            { title: "Leadership Fundamentals", lessons: [
                { id: 1, title: "Leadership Styles", duration: "20:00" },
                { id: 2, title: "Building Trust & Credibility", duration: "25:00" },
                { id: 3, title: "Emotional Intelligence", duration: "22:00" },
            ]},
            { title: "Communication Skills", lessons: [
                { id: 4, title: "Effective Communication", duration: "18:00" },
                { id: 5, title: "Active Listening", duration: "15:00" },
                { id: 6, title: "Giving Feedback", duration: "20:00" },
            ]},
            { title: "Team Building", lessons: [
                { id: 7, title: "Hiring Great Teams", duration: "25:00" },
                { id: 8, title: "Motivating Your Team", duration: "22:00" },
                { id: 9, title: "Managing Conflict", duration: "20:00" },
            ]}
        ]
    },
    {
        id: 11,
        title: "iOS App Development with Swift",
        instructor: "Chetan Bhagat",
        description: "Create beautiful iOS applications using Swift and SwiftUI from scratch.",
        long_description: "Learn to build professional iOS apps from scratch using Swift and SwiftUI.",
        price: 109.99,
        rating: 4.8,
        reviews_count: 1100,
        students_count: 9000,
        duration: "22h 15m",
        lessons_count: 52,
        level: "Intermediate",
        category: "Development",
        thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
        what_you_learn: [
            "Master Swift programming language",
            "Build iOS apps with SwiftUI",
            "Understand iOS app architecture",
            "Work with APIs and networking"
        ],
        requirements: [
            "Mac computer with Xcode installed",
            "Basic programming knowledge helpful"
        ],
        curriculum: [
            { title: "Swift Basics", lessons: [
                { id: 1, title: "Swift Language Overview", duration: "20:00" },
                { id: 2, title: "Variables & Data Types", duration: "25:00" },
                { id: 3, title: "Control Flow & Functions", duration: "28:00" },
            ]},
            { title: "SwiftUI Fundamentals", lessons: [
                { id: 4, title: "SwiftUI Introduction", duration: "22:00" },
                { id: 5, title: "Views & Modifiers", duration: "30:00" },
                { id: 6, title: "State Management in SwiftUI", duration: "25:00" },
            ]},
            { title: "Building Real Apps", lessons: [
                { id: 7, title: "Todo App Project", duration: "45:00" },
                { id: 8, title: "Weather App with API", duration: "40:00" },
                { id: 9, title: "E-commerce App UI", duration: "55:00" },
            ]}
        ]
    },
    {
        id: 12,
        title: "Content Creation & Brand Building",
        instructor: "Ananya Gupta",
        description: "Build your personal brand and create engaging content across multiple platforms.",
        long_description: "Learn the secrets of successful content creators and how to build a personal brand.",
        price: 44.99,
        rating: 4.6,
        reviews_count: 560,
        students_count: 4000,
        duration: "6h 45m",
        lessons_count: 18,
        level: "Beginner",
        category: "Marketing",
        thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
        what_you_learn: [
            "Find your unique content niche",
            "Create a compelling personal brand",
            "Produce engaging content consistently",
            "Grow your audience on multiple platforms"
        ],
        requirements: [
            "No prior experience needed",
            "Smartphone for content creation"
        ],
        curriculum: [
            { title: "Finding Your Niche", lessons: [
                { id: 1, title: "Niche Research & Validation", duration: "20:00" },
                { id: 2, title: "Brand Identity Creation", duration: "25:00" },
            ]},
            { title: "Content Strategy", lessons: [
                { id: 3, title: "Content Planning", duration: "22:00" },
                { id: 4, title: "Writing Engaging Content", duration: "28:00" },
                { id: 5, title: "Video Content Creation", duration: "30:00" },
            ]},
            { title: "Platform Growth", lessons: [
                { id: 6, title: "YouTube Growth Strategies", duration: "25:00" },
                { id: 7, title: "Instagram Reels & Stories", duration: "20:00" },
                { id: 8, title: "Monetization Strategies", duration: "22:00" },
            ]}
        ]
    },
    {
        id: 13,
        title: "Advanced Cloud Architecture with AWS",
        instructor: "Ravi Verma",
