# DESIGN.md

# Portfolio Website Design Specification
Version: 1.0

---

# Objective

Build a modern personal portfolio website using **Next.js (App Router)** inspired by high-end creative portfolios such as Devanta Ebison, Locomotive, Cuberto, and Bruno Simon.

The website should feel premium, editorial, minimalistic, bold, and highly visual.

DO NOT copy the reference pixel-by-pixel.
Use it only as design inspiration.

The portfolio must look like something created by a professional product designer or frontend engineer.

---

# Tech Stack

Framework:
- Next.js 15 (App Router)
- TypeScript

Styling:
- Tailwind CSS
- CSS Variables
- Framer Motion
- Lenis Smooth Scroll
- GSAP (optional)

Icons:
- Lucide React

Deployment:
- Vercel

---

# Global Design Language

Style Keywords

- Minimal
- Editorial
- Brutalist
- Swiss Design
- Modern
- Premium
- Experimental
- Apple-level polish
- Interactive

Avoid

- Bootstrap look
- Material UI look
- Default Tailwind examples
- Rounded cards everywhere
- Gradient overload
- Generic SaaS appearance

---

# Color Palette

Primary Background

#0A0A0A

Secondary Background

#111111

Text Primary

#F5F5F5

Text Secondary

#9D9D9D

Accent

#D6FF00

Secondary Accent

#FF5C8D

Blue Accent

#65EFFF

Orange Accent

#FF9E3D

Grid Background

#E9E3DD

Border

rgba(255,255,255,.08)

Hover

rgba(255,255,255,.05)

---

# Typography

Hero Font

Bebas Neue

Alternative

Anton

Heading Weight

900

Body Font

Inter

Alternative

Manrope

Letter spacing

Very tight

Hero line-height

0.85

Section title

Uppercase

Large

Bold

---

# Layout

Use a 12-column responsive grid.

Container width

1400px

Spacing

Desktop

120px between sections

Tablet

80px

Mobile

64px

---

# Navbar

Transparent

Fixed

Blur background on scroll

Left

Logo

Right

Navigation

Work

About

Projects

Experience

Contact

Hover

Underline animation

Scroll animation

Navbar becomes smaller after scrolling.

---

# Hero Section

Very large typography.

Example

FULL STACK
ENGINEER

or

BACKEND
DEVELOPER

Height

100vh

Text should occupy almost entire viewport width.

Below title

Two columns

Left

Small introduction

Right

Professional summary

CTA button

Outlined

Arrow animation

Hover effect

---

# Hero Image

Large rounded rectangle

Approximately 60% viewport height

Background

Light beige

Overlay grid

Thin grey grid lines

Center

Portrait image

Black & white

Side profile

Large scale

Floating colorful labels around image.

---

# Floating Labels

Create floating cards around portrait.

Examples

Backend Development

Cloud Architecture

.NET

Node.js

Microservices

REST API

GraphQL

Docker

Kubernetes

Azure

AWS

PostgreSQL

Redis

DevOps

System Design

Each label

Random rotation

-15deg to +15deg

Bright color

Shadow

Rounded rectangle

Hover

Lift animation

---

# Background Grid

Image container uses

Fine square grid

Very subtle

Looks like Figma grid.

---

# Sections

Hero

About

Experience

Projects

Skills

Tech Stack

Testimonials

Contact

Footer

Every section has huge heading.

Example

ABOUT

PROJECTS

EXPERIENCE

CONTACT

---

# About Section

Editorial layout.

Large paragraph.

Side note cards.

Statistics

3+

Years

20+

Projects

100%

Commitment

---

# Experience Timeline

Vertical timeline.

Animated on scroll.

Each item

Year

Company

Position

Description

Hover expands.

---

# Projects

Use alternating layout.

Project 1

Image left

Text right

Project 2

Image right

Text left

Every project

Huge thumbnail

Rounded corners

Hover zoom

Project info

Role

Stack

Description

Buttons

GitHub

Live Demo

Case Study

---

# Skills

Marquee animation.

Infinite scrolling.

Technologies

.NET

C#

ASP.NET Core

Next.js

TypeScript

Docker

PostgreSQL

Redis

Azure

RabbitMQ

GraphQL

Node.js

---

# Tech Stack

Grid layout

Square cards

Glass effect

Hover

Glow

Rotate

Scale

---

# Contact

Minimal.

Large CTA

Let's Build Something Great

Email button

LinkedIn

GitHub

Resume download

---

# Footer

Large logo

Navigation

Copyright

Social icons

---

# Animation

Framer Motion

Page fade

Section reveal

Text stagger

Image reveal

Label floating

Button hover

Cursor interaction

Scroll progress

Use smooth easing.

Nothing should feel abrupt.

---

# Hover Effects

Buttons

Scale

Arrow slides

Cards

Lift

Shadow

Image

Zoom

Text

Color transition

Labels

Rotate slightly

---

# Motion

Use

easeInOut

Duration

0.5~0.8s

Page transitions

Fade

Slide

Blur

---

# Responsive

Desktop

Hero title occupies almost entire width.

Tablet

Reduce font size.

Mobile

Stack columns vertically.

Floating labels become fewer.

Maintain visual hierarchy.

---

# Accessibility

Semantic HTML

Proper heading hierarchy

Keyboard navigation

ARIA labels

Reduced motion support

---

# Performance

Lazy load images

Use next/image

Dynamic imports

Optimize fonts

Avoid layout shift

Use server components when possible

---

# Folder Structure

app/

components/

components/ui/

components/layout/

components/sections/

lib/

hooks/

styles/

public/images/

public/icons/

---

# Components

Navbar

Hero

FloatingLabels

GridBackground

About

Experience

Projects

ProjectCard

Skills

Marquee

TechStack

Contact

Footer

Button

Container

SectionTitle

AnimatedText

---

# Visual Rules

Everything must breathe.

Whitespace is luxury.

Large typography.

Few words.

High contrast.

Strong composition.

Editorial feel.

Do not overuse gradients.

Do not use neumorphism.

Do not create generic startup landing pages.

Aim for a portfolio worthy of Awwwards.

---

# Image Style

Portrait

Black & White

High contrast

Soft shadow

Rounded container

Grid background

Floating colorful stickers

---

# Cursor

Desktop only.

Custom cursor

Circle outline

Hover enlarges

Magnetic buttons

---

# Scroll

Smooth scrolling

Section snapping is NOT required.

Reveal animations should trigger once.

---

# Design Inspiration

- Devanta Ebison
- Cuberto
- Locomotive
- Awwwards
- Apple
- Figma
- Linear
- Stripe

Never directly copy.
Only capture overall feeling.

---

# Design Philosophy

The website should feel visually rich, modern, and interactive.

Avoid large empty spaces.

Every section should contain supporting visual elements that guide the user's attention.

The design should create the feeling of an award-winning creative portfolio while maintaining readability.

----


## Visual Style

The interface should feel:

- Creative
- Energetic
- Modern
- Interactive
- Premium
- Colorful but balanced

Avoid:

- Empty sections
- Huge blank backgrounds
- Plain layouts
- Generic templates

----

## Floating Elements

Use decorative floating objects throughout the website.

Examples

- Tech stack badges
- Small icons
- Colored circles
- Abstract shapes
- Lines
- Dots
- Grid decorations

These elements should animate slowly.

They should never distract from the content.


-----

## Skills

Display skills inside colorful cards.

Each card contains

- Icon
- Skill name
- Short description

Cards should have

- Hover effect
- Glow
- Shadow
- Border animation
- Tilt animation

## Background Pattern

Use a subtle Graph Paper Grid (Square Grid) as the primary background pattern.

Grid specifications:

- Thin 1px lines
- Grid size between 24px and 40px
- Very low opacity
- Visible but not distracting
- Used behind hero images, cards, and selected sections

The grid should resemble premium editorial layouts and graph paper notebooks.

Combine it with:

- Soft gradients
- Noise texture
- Blur effects

Do not use a plain solid background.

# Expected Result

The final website should immediately communicate:

Premium

Creative

Modern

Professional

Confident

Minimal

Interactive

The first impression should make visitors think:

"This developer is experienced and pays attention to design quality."
