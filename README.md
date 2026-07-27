# PROJECT NAME

CodeDefense

# TAGLINE

Can you defend your code like a Senior Software Engineer?

---

# PRODUCT VISION

Build a premium AI-powered web application called **CodeDefense**.

CodeDefense is NOT another ChatGPT wrapper or generic AI interview website.

It is an Engineering Interview Simulator that understands a developer's actual GitHub repository, analyses the codebase, understands the architecture, and conducts a realistic technical interview based entirely on the user's own project.

The entire product revolves around one simple idea:

> "Developers don't fail interviews because they can't solve DSA.
> They fail because they cannot defend their own projects."

Everything in this product should support that promise.

The UI should feel like a premium SaaS product similar to Linear, Vercel, Notion, Stripe, Arc Browser and Raycast.

Minimal.

Elegant.

Modern.

Premium.

No clutter.

---

# TARGET USERS

• Students
• Software Engineers
• Full Stack Developers
• Backend Developers
• AI Engineers
• Open Source Contributors
• Job Seekers

---

# CORE USER FLOW

User visits homepage

↓

Login using GitHub OAuth

↓

Repository Selection

↓

Repository Analysis

↓

Mock Defence Interview

↓

Evidence-Based Debrief

↓

Target Match

↓

Mission Roadmap

↓

Re-test

Everything should feel like one guided journey.

---

# MAIN FEATURE 1

## Repository Analysis

Before AI starts asking questions, the system must prove that it actually understands the repository.

Never send the complete repository directly to the LLM.

Instead implement a real engineering pipeline.

Pipeline

GitHub OAuth

↓

Fetch Repository

↓

Ignore

node_modules

dist

build

.next

coverage

vendor

↓

Detect

Programming Language

Framework

Architecture

Database

Authentication

ORM

Deployment

Testing

Docker

CI/CD

↓

Generate Repository Context

↓

Send structured summary + relevant files to Claude.

---

Repository Summary Example

Framework

Next.js

Backend

NestJS

Database

PostgreSQL

Authentication

JWT

ORM

Prisma

Testing

Not Found

Docker

Not Found

CI/CD

GitHub Actions

Architecture

Layered Architecture

---

If repository quality is poor

Never fail.

Instead show

Architecture

Unclear

Reason

• Large controller files

• Business logic inside routes

• No service layer

• Large single file

Then continue interview normally.

---

# MAIN FEATURE 2

## Mock Defence Interview (Hero Feature)

This is the heart of CodeDefense.

The interview must feel like a Senior Software Engineer.

Not ChatGPT.

Questions must be generated ONLY from the user's repository.

Example

Why JWT instead of Sessions?

Why MongoDB instead of PostgreSQL?

Why did you use Redis?

How does authentication work?

What happens if Redis crashes?

How would this scale?

Why is this endpoint public?

Explain this middleware.

Why didn't you write tests?

How would you improve this architecture?

---

The interviewer must ask follow-up questions.

Example

User:

JWT is more secure.

AI

More secure than what?

Explain why.

Would Sessions be better anywhere?

What attacks are still possible?

How would you secure Refresh Tokens?

The AI should challenge weak answers exactly like a real interviewer.

---

# MAIN FEATURE 3

## Evidence-Based Debrief

Never generate fake scores.

Every conclusion must contain evidence.

Example

Security

Strong

Evidence

✓ Password hashing detected

✓ JWT expiry configured

✗ Refresh Tokens missing

✗ Rate limiting missing

✗ Security headers missing

---

Testing

Needs Improvement

Evidence

No Jest

No Cypress

No Integration Tests

No CI workflow

---

Architecture

Needs Improvement

Evidence

Business logic inside controllers

Controllers tightly coupled

Large files

No service layer

Every recommendation must point to actual evidence inside repository or interview transcript.

---

# MAIN FEATURE 4

## Target Match

User pastes

Job URL

or

Job Description

or

Chooses

Backend Engineer

AI Engineer

Full Stack

Frontend

Software Engineer

The system compares

Job Description

↓

Repository

↓

Interview Performance

↓

Resume (Optional)

Output

Strong

REST APIs

Authentication

Database Design

Git

Needs Improvement

Testing

Docker

Distributed Systems

Caching

CI/CD

Every missing skill must explain WHY.

Never say

"You are 78% Google Ready"

Instead say

"Repository contains no Docker configuration."

"Interview answer lacked understanding of caching."

"Testing not detected."

Everything must be evidence-backed.

---

# MAIN FEATURE 5

## Mission Roadmap

Mission replaces Roadmap.

Mission sounds premium.

Example

Mission

Become Interview Ready

Week 1

Dockerise project

Week 2

Implement Redis

Week 3

Add Integration Tests

Week 4

Deploy with CI/CD

Week 5

Re-run Defence Session

Every mission explains

Why this matters

Which interview questions improve

Which company expectations it satisfies

Mission progress should update after every completed interview.

---

# DASHBOARD

Very minimal.

No clutter.

Hero Card

Welcome back.

Ready to defend your code?

Large button

Start Defence

---

Repository Card

Repository

Last analysed

Architecture

Framework

Language

---

Interview Card

Last Interview

Questions

Strong Topics

Weak Topics

---

Mission Card

Current Mission

Progress

---

Growth Card

Architecture ↑

Security ↑

Testing ↓

Confidence ↑

Keep dashboard extremely clean.

---

# PROFILE PAGE

GitHub Profile

Repositories Analysed

Interviews Completed

Missions Completed

Recent Growth

Achievements

Nothing unnecessary.

---

# AUTHENTICATION

GitHub OAuth

Purpose

Easy onboarding

Repository access

Private repository support (with user permission)

Automatic sync

---

# AI PIPELINE

Repository

↓

Static Analysis

↓

Framework Detection

↓

Architecture Detection

↓

Security Detection

↓

Dependency Analysis

↓

Generate Repository Context

↓

Claude

↓

Interview

↓

Debrief

↓

Mission

The LLM should never analyse raw repositories directly.

---

# DESIGN SYSTEM

Theme

Modern SaaS

Premium

Elegant

Minimal

Lots of whitespace

Rounded corners

Soft shadows

Glassmorphism only where necessary

Excellent spacing

Large typography

One primary action per screen

Fast animations

Micro interactions

Hover effects

Smooth transitions

Beautiful loading skeletons

Modern cards

Professional appearance

---

# COLOUR PALETTE

Primary

#4F46E5 (Indigo)

Secondary

#7C3AED (Purple)

Accent

#06B6D4 (Cyan)

Success

#10B981

Warning

#F59E0B

Danger

#EF4444

Background

#F8FAFC

Card

#FFFFFF

Text

#0F172A

Secondary Text

#64748B

Borders

#E2E8F0

Buttons should use Indigo → Purple gradients.

Hover animations should be smooth.

Use premium shadows.

Use subtle blur.

Never use overly bright colours.

Never use dark backgrounds by default.

The UI should look similar to Linear + Vercel + Stripe.

---

# TYPOGRAPHY

Use Inter.

Large bold headings.

Comfortable spacing.

Readable paragraphs.

Minimal text.

Modern appearance.

---

# ANIMATIONS

Framer Motion

Fade

Slide

Scale

Card hover

Button ripple

Progress animations

Smooth page transitions

Loading shimmer

Nothing flashy.

Everything should feel premium.

---

# RESPONSIVE DESIGN

Desktop First

Tablet

Mobile

Perfect responsiveness.

---

# TECH STACK

Frontend

React

TypeScript

Vite

Tailwind CSS

shadcn/ui

Framer Motion

TanStack Query

Zustand

React Hook Form

Zod

Backend

NestJS

TypeScript

BullMQ

Redis

Supabase

PostgreSQL

Authentication

GitHub OAuth

Supabase Auth

AI

Anthropic Claude

Repository Analysis

GitHub REST API

GitHub GraphQL API

Tree-sitter

Custom Static Analysis Engine

Deployment

Frontend

Vercel

Backend

Railway

Database

Supabase

Storage

Supabase Storage

Monitoring

Sentry

Analytics

PostHog

---

# DO NOT BUILD

No Chatbot

No DSA Practice

No Resume Builder

No Portfolio Builder

No AI Coding Assistant

No Team Collaboration

No Voice Interview

No Live Coding Editor

Keep product focused.

---

# MVP ORDER

1 Repository Analysis

2 Mock Defence Interview

3 Evidence-Based Debrief

4 Target Match

5 Mission

Do not build everything together.

Perfect one feature before moving to the next.

---

# FINAL GOAL

The product should feel like a startup-backed SaaS platform rather than a college project.

Every interaction should build trust.

Every AI response should be explainable.

Every recommendation should contain evidence.

The UI should be premium, minimal, elegant and memorable.

When a recruiter opens the website, they should immediately think:

"This is a real product, not just another AI wrapper."