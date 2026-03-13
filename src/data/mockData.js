export const mockCourses = [
    {
        id: 1,
        title: "Mastering React & Framer Motion",
        instructor_name: "Aditya Sharma",
        instructor_avatar: "https://i.pravatar.cc/150?u=aditya",
        instructor_bio: "Senior Frontend Engineer with 10+ years of experience in React and Motion design.",
        description: "Learn how to build stunning, high-performance web applications with advanced animations.",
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
                { id: 4, title: "State Management Basics", duration: "22:00" }
            ]},
            { title: "Advanced Hooks", lessons: [
                { id: 5, title: "useState & useEffect Mastery", duration: "28:00" },
                { id: 6, title: "useContext for Global State", duration: "20:00" },
                { id: 7, title: "Custom Hooks Creation", duration: "35:00" }
            ]},
            { title: "Framer Motion Fundamentals", lessons: [
                { id: 8, title: "Introduction to Framer Motion", duration: "15:00" },
                { id: 9, title: "Basic Animations & Transitions", duration: "22:00" },
                { id: 10, title: "Spring Animations", duration: "18:00" }
            ]}
        ]
    },
    {
        id: 2,
        title: "UI/UX Design for SaaS Products",
        instructor_name: "Sneha Patel",
        instructor_avatar: "https://i.pravatar.cc/150?u=sneha",
        instructor_bio: "Product Designer specializing in SaaS and Enterprise applications.",
        description: "Deep dive into product design principles that matter for modern software companies.",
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
            "Apply design thinking methodology to product challenges",
            "Conduct effective user research and create personas",
            "Build comprehensive design systems in Figma",
            "Design intuitive dashboards and admin interfaces"
        ],
        requirements: [
            "No prior design experience required",
            "Figma (free) installed on your computer"
        ],
        curriculum: [
            { title: "Design Thinking Fundamentals", lessons: [
                { id: 1, title: "What is Design Thinking?", duration: "15:00" },
                { id: 2, title: "Empathize & Define Stages", duration: "22:00" },
                { id: 3, title: "Ideate & Prototype", duration: "28:00" }
            ]},
            { title: "UI Design Principles", lessons: [
                { id: 4, title: "Visual Hierarchy & Layout", duration: "25:00" },
                { id: 5, title: "Color Theory for Digital Products", duration: "30:00" },
                { id: 6, title: "Typography Fundamentals", duration: "22:00" }
            ]},
            { title: "Figma Mastery", lessons: [
                { id: 7, title: "Figma Interface Overview", duration: "15:00" },
                { id: 8, title: "Auto Layout & Components", duration: "35:00" },
                { id: 9, title: "Prototyping Interactions", duration: "28:00" }
            ]}
        ]
    },
    {
        id: 3,
        title: "Advanced Tailwind CSS Techniques",
        instructor_name: "Aditya Sharma",
        description: "Go beyond the basics and learn how to build complex layouts and custom design systems.",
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
            "Master Tailwind CSS configuration and customization",
            "Build scalable design systems from scratch",
            "Implement advanced responsive design patterns",
            "Create complex animations with Tailwind"
        ],
        requirements: [
            "Basic understanding of HTML and CSS",
            "Familiarity with Tailwind CSS fundamentals"
        ],
        curriculum: [
            { title: "Tailwind Configuration", lessons: [
                { id: 1, title: "Custom Configuration Deep Dive", duration: "20:00" },
                { id: 2, title: "Theme Extension & Customization", duration: "25:00" },
                { id: 3, title: "Plugins & Advanced Setup", duration: "18:00" }
            ]},
            { title: "Advanced Selectors", lessons: [
                { id: 4, title: "Pseudo-classes & Variants", duration: "22:00" },
                { id: 5, title: "Group Hover & Focus Within", duration: "18:00" },
                { id: 6, title: "Custom Arbitrary Values", duration: "15:00" }
            ]}
        ]
    },
    {
        id: 4,
        title: "Full Stack Development with Next.js",
        instructor_name: "Rohan Desai",
        description: "Build robust full-stack applications with the latest features of Next.js.",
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
            "Build full-stack applications with Next.js 14 App Router",
            "Implement authentication with NextAuth.js",
            "Create RESTful APIs with Route Handlers",
            "Deploy applications to Vercel"
        ],
        requirements: [
            "JavaScript and React fundamentals",
            "Basic understanding of HTML/CSS"
        ],
        curriculum: [
            { title: "Next.js Fundamentals", lessons: [
                { id: 1, title: "Introduction to Next.js 14", duration: "15:00" },
                { id: 2, title: "Project Setup & Structure", duration: "20:00" },
                { id: 3, title: "File-Based Routing", duration: "25:00" }
            ]},
            { title: "Server & Client Components", lessons: [
                { id: 4, title: "Understanding Server Components", duration: "28:00" },
                { id: 5, title: "Client Components Best Practices", duration: "25:00" },
                { id: 6, title: "Data Fetching Strategies", duration: "30:00" }
            ]}
        ]
    },
    {
        id: 5,
        title: "Python for Data Science & Machine Learning",
        instructor_name: "Dr. Kavita Reddy",
        description: "Master Python programming and machine learning concepts for data analysis.",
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
            "Create stunning visualizations with Matplotlib and Seaborn",
            "Build machine learning models with scikit-learn"
        ],
        requirements: [
            "No programming experience required",
            "Basic math knowledge (high school level)"
        ],
        curriculum: [
            { title: "Python Basics", lessons: [
                { id: 1, title: "Python Installation & Setup", duration: "10:00" },
                { id: 2, title: "Variables & Data Types", duration: "20:00" },
                { id: 3, title: "Control Flow & Functions", duration: "25:00" }
            ]},
            { title: "NumPy & Pandas", lessons: [
                { id: 4, title: "NumPy Arrays Deep Dive", duration: "35:00" },
                { id: 5, title: "Pandas DataFrames", duration: "40:00" },
                { id: 6, title: "Data Cleaning Techniques", duration: "30:00" }
            ]}
        ]
    },
    {
        id: 6,
        title: "Digital Marketing Masterclass",
        instructor_name: "Vikram Singh",
        description: "Learn modern digital marketing strategies including SEO, social media, and paid advertising.",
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
            "Master search engine optimization (SEO)",
            "Create effective social media strategies",
            "Build and manage paid advertising campaigns",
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
                { id: 3, title: "Marketing Funnel Basics", duration: "18:00" }
            ]},
            { title: "SEO Mastery", lessons: [
                { id: 4, title: "Keyword Research", duration: "25:00" },
                { id: 5, title: "On-Page SEO", duration: "30:00" },
                { id: 6, title: "Technical SEO", duration: "28:00" }
            ]}
        ]
    },
    {
        id: 7,
        title: "Product Management Fundamentals",
        instructor_name: "Priya Kapoor",
        description: "Become an effective product manager with skills in strategy, roadmapping, and stakeholder management.",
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
            "Write effective user stories and requirements"
        ],
        requirements: [
            "No prior experience required",
            "Basic understanding of technology products"
        ],
        curriculum: [
            { title: "Product Management Overview", lessons: [
                { id: 1, title: "What is Product Management?", duration: "15:00" },
                { id: 2, title: "Product Manager Roles & Responsibilities", duration: "20:00" },
                { id: 3, title: "Product Lifecycle", duration: "18:00" }
            ]},
            { title: "User Research & Personas", lessons: [
                { id: 4, title: "Customer Discovery", duration: "22:00" },
                { id: 5, title: "Creating User Personas", duration: "25:00" },
                { id: 6, title: "User Story Mapping", duration: "20:00" }
            ]}
        ]
    },
    {
        id: 8,
        title: "Figma UI Design Complete Guide",
        instructor_name: "Mahesh Kumar",
        description: "Master Figma from basics to advanced prototyping and design systems.",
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
            "Master auto layout for responsive designs"
        ],
        requirements: [
            "No prior Figma experience needed",
            "A computer with internet access"
        ],
        curriculum: [
            { title: "Figma Interface Overview", lessons: [
                { id: 1, title: "Getting Started with Figma", duration: "12:00" },
                { id: 2, title: "Tools & Navigation", duration: "18:00" },
                { id: 3, title: "Frames & Shapes", duration: "20:00" }
            ]},
            { title: "Components & Variants", lessons: [
                { id: 4, title: "Creating Reusable Components", duration: "25:00" },
                { id: 5, title: "Component Variants", duration: "22:00" },
                { id: 6, title: "Auto Layout Mastery", duration: "28:00" }
            ]}
        ]
    },
    {
        id: 9,
        title: "Node.js Backend Development",
        instructor_name: "Devika Nair",
        description: "Build scalable backend applications with Node.js, Express, and MongoDB.",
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
                { id: 3, title: "File System & Events", duration: "25:00" }
            ]},
            { title: "Express Framework", lessons: [
                { id: 4, title: "Express.js Setup", duration: "18:00" },
                { id: 5, title: "Routing & Middleware", duration: "28:00" },
                { id: 6, title: "REST API Design", duration: "30:00" }
            ]}
        ]
    },
    {
        id: 10,
        title: "Leadership & Team Management",
        instructor_name: "Riya Mehta",
        description: "Develop essential leadership skills to inspire and manage high-performing teams.",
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
                { id: 3, title: "Emotional Intelligence", duration: "22:00" }
            ]},
            { title: "Communication Skills", lessons: [
                { id: 4, title: "Effective Communication", duration: "18:00" },
                { id: 5, title: "Active Listening", duration: "15:00" },
                { id: 6, title: "Giving Feedback", duration: "20:00" }
            ]}
        ]
    },
    {
        id: 11,
        title: "iOS App Development with Swift",
        instructor_name: "Chetan Bhagat",
        description: "Create beautiful iOS applications using Swift and SwiftUI from scratch.",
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
                { id: 3, title: "Control Flow & Functions", duration: "28:00" }
            ]},
            { title: "SwiftUI Fundamentals", lessons: [
                { id: 4, title: "SwiftUI Introduction", duration: "22:00" },
                { id: 5, title: "Views & Modifiers", duration: "30:00" },
                { id: 6, title: "State Management in SwiftUI", duration: "25:00" }
            ]}
        ]
    },
    {
        id: 12,
        title: "Content Creation & Brand Building",
        instructor_name: "Ananya Gupta",
        description: "Build your personal brand and create engaging content across multiple platforms.",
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
                { id: 2, title: "Brand Identity Creation", duration: "25:00" }
            ]},
            { title: "Content Strategy", lessons: [
                { id: 3, title: "Content Planning", duration: "22:00" },
                { id: 4, title: "Writing Engaging Content", duration: "28:00" },
                { id: 5, title: "Video Content Creation", duration: "30:00" }
            ]}
        ]
    },
    {
        id: 13,
        title: "Advanced Cloud Architecture with AWS",
        instructor_name: "Ravi Verma",
        description: "Learn to design, deploy, and manage scalable cloud infrastructure using Amazon Web Services.",
        price: 119.99,
        rating: 4.9,
        reviews_count: 1450,
        students_count: 10000,
        duration: "28h 15m",
        lessons_count: 60,
        level: "Advanced",
        category: "Development",
        thumbnail: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        what_you_learn: [
            "Design highly available AWS architectures",
            "Implement secure AWS environments",
            "Deploy scalable applications on AWS",
            "Master EC2, S3, Lambda, and more"
        ],
        requirements: [
            "Basic understanding of networking",
            "Familiarity with IT concepts"
        ],
        curriculum: [
            { title: "AWS Core Services", lessons: [
                { id: 1, title: "AWS Overview & Global Infrastructure", duration: "25:00" },
                { id: 2, title: "EC2 & Instance Types", duration: "35:00" },
                { id: 3, title: "S3 Storage Solutions", duration: "30:00" }
            ]},
            { title: "VPC & Networking", lessons: [
                { id: 4, title: "VPC Architecture Design", duration: "40:00" },
                { id: 5, title: "Subnets & Routing", duration: "35:00" },
                { id: 6, title: "Security Groups & NACLs", duration: "30:00" }
            ]}
        ]
    },
    {
        id: 14,
        title: "Data Engineering & Pipelines",
        instructor_name: "Meera Joshi",
        description: "Master modern data engineering by building robust ETL pipelines using Python, SQL, and Apache Spark.",
        price: 139.99,
        rating: 4.7,
        reviews_count: 800,
        students_count: 6000,
        duration: "18h 45m",
        lessons_count: 40,
        level: "Intermediate",
        category: "Data Science",
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        what_you_learn: [
            "Build scalable ETL pipelines",
            "Master Python for data engineering",
            "Work with Apache Spark",
            "Design data warehouses"
        ],
        requirements: [
            "Python programming basics",
            "SQL knowledge helpful"
        ],
        curriculum: [
            { title: "Data Engineering Concepts", lessons: [
                { id: 1, title: "Data Engineering Landscape", duration: "20:00" },
                { id: 2, title: "Data Warehousing", duration: "25:00" },
                { id: 3, title: "Data Lakes vs Warehouses", duration: "22:00" }
            ]},
            { title: "Building Pipelines with Python", lessons: [
                { id: 4, title: "Python for Data Engineering", duration: "30:00" },
                { id: 5, title: "Pandas & NumPy for ETL", duration: "35:00" },
                { id: 6, title: "Airflow Fundamentals", duration: "40:00" }
            ]}
        ]
    },
    {
        id: 15,
        title: "Cybersecurity Fundamentals",
        instructor_name: "Arjun Nair",
        description: "A comprehensive introduction to cybersecurity, covering threat modeling, network security, and risk management.",
        price: 89.99,
        rating: 4.8,
        reviews_count: 2100,
        students_count: 17000,
        duration: "12h 30m",
        lessons_count: 32,
        level: "Beginner",
        category: "Security",
        thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=800",
        video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        what_you_learn: [
            "Understand cybersecurity fundamentals",
            "Identify common threats and vulnerabilities",
            "Implement network security measures",
            "Perform vulnerability assessments"
        ],
        requirements: [
            "Basic computer skills",
            "Understanding of networking concepts helpful"
        ],
        curriculum: [
            { title: "Cybersecurity Basics", lessons: [
                { id: 1, title: "Introduction to Cybersecurity", duration: "15:00" },
                { id: 2, title: "Common Threats & Attack Vectors", duration: "25:00" },
                { id: 3, title: "Security Frameworks", duration: "20:00" }
            ]},
            { title: "Network Security", lessons: [
                { id: 4, title: "Network Fundamentals", duration: "22:00" },
                { id: 5, title: "Firewalls & IDS/IPS", duration: "28:00" },
                { id: 6, title: "VPN & Encryption", duration: "25:00" }
            ]}
        ]
    }
];

export const testimonials = [
    {
        id: 1,
        name: "Esha Gupta",
        role: "Product Designer @ Figma",
        avatar: "https://i.pravatar.cc/150?u=esha",
        content: "The quality of courses here is unmatched. The platform is sleek, fast, and the content is very practical for modern design workflows."
    },
    {
        id: 2,
        name: "Jayesh Shah",
        role: "Senior Frontend Engineer",
        avatar: "https://i.pravatar.cc/150?u=jayesh",
        content: "I've tried many LMS platforms, but this one stands out for its UX and the depth of the technical content. Truly professional."
    },
    {
        id: 3,
        name: "Sakshi Verma",
        role: "Full Stack Developer",
        avatar: "https://i.pravatar.cc/150?u=sakshi",
        content: "The instructors are world-class and the projects are incredibly practical. I landed my dream job after completing just two courses!"
    },
    {
        id: 4,
        name: "Manish Tiwari",
        role: "Startup Founder",
        avatar: "https://i.pravatar.cc/150?u=manish",
        content: "The flexibility of learning on my own schedule while maintaining high quality instruction is exactly what I needed."
    }
];
