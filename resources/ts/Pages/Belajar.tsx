import * as motion from "motion/react-client"
import type { MotionStyle, Variants } from "motion/react"

export default function PortfolioSkills() {
    return (
        <div style={container}>
            <h2 style={heading}>Skills & Expertise</h2>
            <p style={subheading}>Technologies and methodologies I work with</p>
            <div style={gridContainer}>
                {skillGroups.map((group, i) => (
                    <SkillCard 
                        key={group.title}
                        title={group.title}
                        skills={group.skills}
                        hueA={colors[i]?.[0] ?? 200}
                        hueB={colors[i]?.[1] ?? 400}
                        index={i}
                    />
                ))}
            </div>
        </div>
    )
}

interface SkillCardProps {
    title: string
    skills: string[]
    hueA: number
    hueB: number
    index: number
}

function SkillCard({ title, skills, hueA, hueB, index }: SkillCardProps) {
    const background = `linear-gradient(135deg, ${hue(hueA)}, ${hue(hueB)})`

    return (
        <motion.div
            style={cardContainer as MotionStyle}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.3 }}
            custom={index}
        >
            <motion.div 
                style={card as MotionStyle} 
                variants={cardVariants}
                custom={index}
                whileHover="hover"
            >
                <div style={{ ...cardHeader, background }} />
                <div style={cardContent}>
                    <h3 style={cardTitle}>{title}</h3>
                    <ul style={skillList}>
                        {skills.map((skill, i) => (
                            <motion.li 
                                key={i} 
                                style={skillItem}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 + i * 0.05 }}
                                viewport={{ once: true }}
                            >
                                <span style={bullet}>•</span>
                                {skill}
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </motion.div>
        </motion.div>
    )
}

const cardVariants: Variants = {
    offscreen: {
        y: 50,
        opacity: 0,
    },
    onscreen: (i: number) => ({
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            bounce: 0.4,
            duration: 0.8,
            delay: i * 0.1,
        },
    }),
    hover: {
        y: -10,
        transition: {
            type: "spring",
            bounce: 0.6,
            duration: 0.3,
        },
    },
}

const hue = (h: number) => `hsl(${h}, 70%, 55%)`

/**
 * ==============   Styles   ================
 */

const container: React.CSSProperties = {
    margin: "0 auto",
    maxWidth: 1200,
    padding: "80px 20px",
    width: "100%",
}

const heading: React.CSSProperties = {
    fontSize: 42,
    fontWeight: 700,
    textAlign: "center",
    marginBottom: 12,
    color: "#1a1a1a",
}

const subheading: React.CSSProperties = {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 60,
    color: "#666",
}

const gridContainer: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 30,
    maxWidth: 1000,
    margin: "0 auto",
}

const cardContainer: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "stretch",
}

const card: React.CSSProperties = {
    width: "100%",
    minHeight: 280,
    display: "flex",
    flexDirection: "column",
    borderRadius: 16,
    background: "#ffffff",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 20px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    cursor: "pointer",
}

const cardHeader: React.CSSProperties = {
    height: 8,
    width: "100%",
}

const cardContent: React.CSSProperties = {
    padding: 28,
    flex: 1,
}

const cardTitle: React.CSSProperties = {
    fontSize: 22,
    fontWeight: 600,
    marginBottom: 20,
    color: "#1a1a1a",
}

const skillList: React.CSSProperties = {
    listStyle: "none",
    padding: 0,
    margin: 0,
}

const skillItem: React.CSSProperties = {
    fontSize: 15,
    color: "#4a4a4a",
    marginBottom: 12,
    lineHeight: 1.5,
    display: "flex",
    alignItems: "flex-start",
}

const bullet: React.CSSProperties = {
    color: "#999",
    marginRight: 12,
    fontSize: 18,
}

/**
 * ==============   Data   ================
 */

const skillGroups = [
    {
        title: "Backend",
        skills: ["PHP (Laravel, CodeIgniter)", "RESTful API Development"],
    },
    {
        title: "Database",
        skills: ["MySQL / MariaDB", "Perancangan", "Normalisasi", "Query Optimization"],
    },
    {
        title: "Frontend Dasar",
        skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Bootstrap"],
    },
    {
        title: "Metodologi",
        skills: ["Clean Code", "Software Development Life Cycle (SDLC)"],
    },
    {
        title: "Design",
        skills: ["Figma", "Corel Draw"],
    },
]

const colors: [number, number][] = [
    [220, 260], // Backend - Blue to Purple
    [280, 320], // Database - Purple to Magenta
    [160, 200], // Frontend - Cyan to Blue
    [40, 80],   // Metodologi - Orange to Yellow
    [320, 360], // Design - Magenta to Red
]