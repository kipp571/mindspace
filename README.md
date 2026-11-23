# MindSpace starter

A responsive React + TypeScript + Vite foundation for the MindSpace mental wellness platform.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```powershell
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build check
```powershell
npm run build
```

## Current prototype
- Responsive MindSpace dashboard and navigation
- Interactive daily check-in modal
- Stressor category selection
- Psychology in Real Life learning catalogue preview
- Self-care module preview
- Journal interface (session-only prototype)
- Support and crisis information placeholder

## Important implementation notes
This is the frontend foundation only. The current check-in and journal interactions are in-memory and are not securely persisted. Do not enter real sensitive or identifying health information into this prototype.

Before public launch, add Supabase authentication, PostgreSQL tables, Row Level Security, consent and deletion workflows, a professionally reviewed crisis pathway, verified local support contacts, and professionally reviewed educational content. Screening instruments must be implemented only after checking permissions, validated translations and scoring requirements.

MindSpace is an educational wellbeing platform, not a diagnostic or treatment service. The interface intentionally avoids AI-driven features.
