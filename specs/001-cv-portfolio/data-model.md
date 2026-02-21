# Data Model: CV Portfolio

## CVData (Main Object)

- **profile**: `Profile`
- **experience**: `Array<ExperienceEntry>`
- **education**: `Array<EducationEntry>`
- **skills**: `Array<Skill>`
- **projects**: `Array<Project>`
- **contact**: `ContactInfo`

## Profile

- **name**: string (e.g., "Lam Tran")
- **title**: string (e.g., "Software Developer")
- **about**: string (Multi-line description)
- **avatar**: string (Path to image: `assets/profile.jpg`)

## ExperienceEntry

- **company**: string
- **role**: string
- **startDate**: date
- **endDate**: date
- **description**: Array<string> (Bullet points of achievements)

## EducationEntry

- **institution**: string
- **degree**: string
- **years**: string

## Skill

- **name**: string
- **level**: string (Optional: "Beginner", "Intermediate", "Advanced")

## Project

- **title**: string
- **description**: string
- **link**: string
- **techStack**: Array<string>

## ContactInfo

- **email**: string
- **phone**: string
- **linkedin**: string (URL)
- **github**: string (URL)
- **resumeDownload**: string (Path to PDF: `assets/cv.pdf`)
