import os
import sys
import math
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, Image, Preformatted
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch

class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute and render total page count
    and consistent running headers and footers across all pages.
    """
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont('Times-Roman', 9)
        self.setFillColor(colors.HexColor('#2b2b2b'))
        
        # Page dimensions (A4: 595.27 x 841.89 pt)
        page_w = 595.27
        page_h = 841.89
        margin = 54.0
        
        # Running Header (Top Right)
        self.drawRightString(page_w - margin, page_h - 36, 'WEB TECHNOLOGY – MISSION: YOU')
        
        # Running Footer (Bottom Center)
        footer_str = f"Jeevan Elanthiraiyan | 310524104056 | Page {self._pageNumber}"
        self.drawCentredString(page_w / 2.0, 36, footer_str)
        self.restoreState()


def get_custom_styles():
    styles = getSampleStyleSheet()
    
    # Modify existing styles to avoid conflicts
    styles['Normal'].textColor = colors.HexColor('#1e293b')
    styles['Normal'].fontSize = 10
    styles['Normal'].leading = 14
    styles['Normal'].fontName = 'Times-Roman'
    
    # Custom Document Styles
    cover_title = ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=20,
        leading=24,
        alignment=1, # Center
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=12
    )
    
    cover_subtitle = ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=15,
        leading=18,
        alignment=1,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=25
    )

    cover_main = ParagraphStyle(
        'CoverMain',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=24,
        leading=28,
        alignment=1,
        textColor=colors.HexColor('#000000'),
        spaceAfter=10
    )

    cover_tagline = ParagraphStyle(
        'CoverTagline',
        parent=styles['Normal'],
        fontName='Times-Italic',
        fontSize=12,
        leading=16,
        alignment=1,
        textColor=colors.HexColor('#334155'),
        spaceAfter=40
    )

    h1_style = ParagraphStyle(
        'DocH1',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=14,
        leading=18,
        textColor=colors.HexColor('#2563eb'),
        spaceBefore=14,
        spaceAfter=8,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'DocH2',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#2563eb'),
        spaceBefore=10,
        spaceAfter=6,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#1e293b'),
        spaceAfter=8
    )

    bullet_style = ParagraphStyle(
        'DocBullet',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=10,
        leading=14,
        leftIndent=15,
        firstLineIndent=-10,
        textColor=colors.HexColor('#1e293b'),
        spaceAfter=4
    )

    code_label_style = ParagraphStyle(
        'CodeLabel',
        parent=styles['Normal'],
        fontName='Times-Italic',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#334155'),
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    code_block_style = ParagraphStyle(
        'CodeBlock',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=7.5,
        leading=9.5,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=10
    )

    meta_label = ParagraphStyle(
        'MetaLabel',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#0f172a')
    )

    meta_val = ParagraphStyle(
        'MetaVal',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#1e293b')
    )

    return {
        'cover_title': cover_title,
        'cover_subtitle': cover_subtitle,
        'cover_main': cover_main,
        'cover_tagline': cover_tagline,
        'h1': h1_style,
        'h2': h2_style,
        'body': body_style,
        'bullet': bullet_style,
        'code_label': code_label_style,
        'code_block': code_block_style,
        'meta_label': meta_label,
        'meta_val': meta_val
    }


def chunk_file_lines(filename, chunk_size=58):
    """
    Reads file content and returns chunks of (label, formatted_lines_string)
    """
    if not os.path.exists(filename):
        return []

    with open(filename, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    total = len(lines)
    chunks = []
    
    for i in range(0, total, chunk_size):
        start_line = i + 1
        end_line = min(i + chunk_size, total)
        chunk_lines = lines[i:end_line]
        
        # Format code without adding artificial numbers if not wanted, or format cleanly
        code_text = "".join(chunk_lines).rstrip()
        label = f"Code lines {start_line}–{end_line}"
        chunks.append((label, code_text))

    return chunks


def build_pdf():
    pdf_filename = "Assignment_2_Mission_You.pdf"
    doc = SimpleDocTemplate(
        pdf_filename,
        pagesize=A4,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    st = get_custom_styles()
    story = []

    # =========================================================================
    # PAGE 1: COVER PAGE
    # =========================================================================
    story.append(Spacer(1, 100))
    story.append(Paragraph("WEB TECHNOLOGY", st['cover_title']))
    story.append(Paragraph("ASSIGNMENT – II", st['cover_subtitle']))
    story.append(Spacer(1, 15))
    story.append(Paragraph("MISSION: YOU", st['cover_main']))
    story.append(Paragraph("Personal Identity and Technology Portfolio", st['cover_tagline']))
    story.append(Spacer(1, 60))

    # Metadata Table
    meta_data = [
        [Paragraph("NAME", st['meta_label']), Paragraph("Jeevan Elanthiraiyan", st['meta_val'])],
        [Paragraph("REG. NO", st['meta_label']), Paragraph("310524104056", st['meta_val'])],
        [Paragraph("DEPT", st['meta_label']), Paragraph("BE CSE", st['meta_val'])],
        [Paragraph("CLASS / YEAR", st['meta_label']), Paragraph("CSE-A / III Year", st['meta_val'])],
        [Paragraph("COLLEGE", st['meta_label']), Paragraph("Dhanalakshmi Srinivasan College of Engineering and Technology, Mamallapuram", st['meta_val'])],
    ]

    meta_table = Table(meta_data, colWidths=[130, 350])
    meta_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 10),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(meta_table)
    story.append(PageBreak())

    # =========================================================================
    # PAGE 2: PROJECT OVERVIEW & OBJECTIVES
    # =========================================================================
    story.append(Paragraph("MISSION: YOU", st['h1']))
    story.append(Paragraph(
        "Mission: You is a personal profile and technology portfolio webpage developed as part of the Web Technology "
        "Assignment 2 coursework. The core objective is to engineer an interactive, cybernetic-themed digital mission interface "
        "that showcases a student's personal profile, technical competencies, project archives, real-time JSON telemetry logs, "
        "and long-term career objectives in Computer Science & Engineering.",
        st['body']
    ))
    story.append(Paragraph(
        "While Assignment 1 focused primarily on static HTML5 semantic layout and CSS3 styling, Assignment 2 elevates the "
        "application into a fully interactive Dynamic HTML (DHTML) web application powered by Vanilla JavaScript (ES6+). "
        "The web application features client-side DOM manipulation, robust form validation with live feedback, structured "
        "exception handling (try...catch...finally), built-in JavaScript objects (Date, Math, Array, String), multiple event "
        "handling routines, dynamic color palette theme switching, real-time telemetry calculations, and JSON payload serialization.",
        st['body']
    ))
    
    story.append(Paragraph("Main sections of the website", st['h2']))
    story.append(Paragraph("• <b>Landing / Hero Section</b> – Introduces the Mission: You concept, featuring a live status indicator, real-time clock, UTC time sync, elapsed session uptime tracker, and accent color theme picker.", st['bullet']))
    story.append(Paragraph("• <b>Profile</b> – Presents personal identity details, an engineering mission briefing, and core technical focus areas in software engineering, AI, and cloud infrastructure.", st['bullet']))
    story.append(Paragraph("• <b>Capabilities</b> – Displays technical skill cards dynamically rendered and filtered using JavaScript DOM manipulation and Array routines.", st['bullet']))
    story.append(Paragraph("• <b>Missions</b> – Archives completed, developing, active, and ongoing project initiatives with interactive intelligence modal drawers for detailed specifications.", st['bullet']))
    story.append(Paragraph("• <b>Data Terminal (JSON Vault)</b> – Processes telemetry stats, provides live JSON syntax viewing, supports JSON.parse() deserialization, JSON.stringify() formatting, local storage persistence, downloadable file exports, and diagnostic try-catch exception testing.", st['bullet']))
    story.append(Paragraph("• <b>Objectives</b> – Presents short-term and long-term career trajectories using a structured timeline layout.", st['bullet']))
    story.append(Paragraph("• <b>Contact / Transmission Channel</b> – Enables visitors to transmit encrypted messages using client-side validated input fields, priority selectors, character counter, and security clearance math captchas.", st['bullet']))
    story.append(Paragraph("• <b>Footer</b> – Provides real-time project operational status and copyright information.", st['bullet']))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 3: HTML5 SEMANTIC STRUCTURE
    # =========================================================================
    story.append(Paragraph("HTML5 SEMANTIC STRUCTURE", st['h1']))
    story.append(Paragraph(
        "The webpage architecture is structured logically using modern HTML5 semantic elements. The <b>&lt;header&gt;</b> "
        "element houses the top telemetry status bar and the sticky main navigation bar (<b>&lt;nav&gt;</b>). The primary content "
        "is encapsulated inside a single <b>&lt;main&gt;</b> element, with distinct functional divisions partitioned using "
        "<b>&lt;section&gt;</b> containers.",
        st['body']
    ))
    story.append(Paragraph(
        "Individual modular items—such as identity panels, technical capability units, project mission dossiers, timeline milestones, "
        "and contact form cards—are encapsulated inside <b>&lt;article&gt;</b> tags. Using semantic HTML5 elements improves search engine "
        "optimization (SEO), enhances browser accessibility for assistive devices (screen readers), and ensures clean code maintainability.",
        st['body']
    ))
    
    story.append(Paragraph("Semantic elements used", st['h2']))
    story.append(Paragraph("• <b>&lt;header&gt;</b> – Top-level site container housing the telemetry HUD bar and main header navigation.", st['bullet']))
    story.append(Paragraph("• <b>&lt;nav&gt;</b> – Provides structured navigation links with scroll-spy highlighting across webpage sections.", st['bullet']))
    story.append(Paragraph("• <b>&lt;main&gt;</b> – Wraps the core primary content and functional sections of the single-page application.", st['bullet']))
    story.append(Paragraph("• <b>&lt;section&gt;</b> – Delimits discrete application sections: Profile, Capabilities, Missions, Data Terminal, Objectives, and Contact.", st['bullet']))
    story.append(Paragraph("• <b>&lt;article&gt;</b> – Encapsulates self-contained modular cards, telemetry panels, and timeline entries.", st['bullet']))
    story.append(Paragraph("• <b>&lt;form&gt;</b> – Formats the secure transmission contact form with custom validation attributes.", st['bullet']))
    story.append(Paragraph("• <b>&lt;footer&gt;</b> – Contains closing status tags, technologies list, and copyright metadata.", st['bullet']))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 4: CSS3 STYLING
    # =========================================================================
    story.append(Paragraph("CSS3 STYLING & DESIGN SYSTEM", st['h1']))
    story.append(Paragraph(
        "CSS3 provides Mission: You with a visually striking, futuristic cybernetic identity. The aesthetic design features a rich dark "
        "background (#050b14) coupled with luminous cyan, emerald, amber, and crimson accent highlights. Interface components utilize "
        "glassmorphism effects (backdrop-filter: blur), subtle borders, rounded corners, drop shadows, and responsive layouts.",
        st['body']
    ))
    story.append(Paragraph(
        "Layout distribution relies heavily on modern CSS Grid and Flexbox modules, guaranteeing fluid alignment across standard screen sizes "
        "without rigid hardcoded pixel constraints. Keyframe animations (@keyframes rotate, @keyframes sweep) add dynamic motion to the hero "
        "radar graphic, while CSS custom properties (:root variables) enable instantaneous runtime color theme switching.",
        st['body']
    ))

    story.append(Paragraph("Important CSS3 features demonstrated", st['h2']))
    story.append(Paragraph("• <b>CSS Custom Properties (Variables)</b> – Centralized design tokens (--cyan, --blue, --card, --border, --glow) for dynamic color theme mutation.", st['bullet']))
    story.append(Paragraph("• <b>CSS Grid Layout</b> – Used for multi-column page arrangements, telemetry stats grids, capabilities matrices, and timeline items.", st['bullet']))
    story.append(Paragraph("• <b>Flexbox Alignment</b> – Powering navigation bars, theme selector button groups, skill tag list pills, and contact layout rows.", st['bullet']))
    story.append(Paragraph("• <b>Glassmorphism & Backdrop Filters</b> – Applied to sticky navigation and modal backdrops (backdrop-filter: blur(12px)).", st['bullet']))
    story.append(Paragraph("• <b>Keyframe Animations & Transitions</b> – CSS @keyframes for circular radar sweeps, pulse indicators, hover card elevation, and glowing outline transitions.", st['bullet']))
    story.append(Paragraph("• <b>Custom Form & Input Styling</b> – Styled radio priority cards, animated focus indicators, and live validation status outlines.", st['bullet']))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 5: JAVASCRIPT & DHTML INTERACTION (ASSIGNMENT 2 FOCUS)
    # =========================================================================
    story.append(Paragraph("JAVASCRIPT & DHTML INTEGRATION", st['h1']))
    story.append(Paragraph(
        "JavaScript serves as the core interactive engine for Web Technology Assignment 2. Written in strict compliance with modern ES6+ "
        "standards ('use strict'), the codebase demonstrates all required criteria outlined in the course evaluation rubric.",
        st['body']
    ))

    story.append(Paragraph("Rubric Criteria Demonstrated in Script", st['h2']))
    story.append(Paragraph("1. <b>DOM Model & Dynamic Manipulation</b>: Element creation (document.createElement), DOM selection (querySelector, getElementById), innerHTML formatting, appendChild node insertion, classList toggling, and style attribute mutations.", st['bullet']))
    story.append(Paragraph("2. <b>Form Validation Suite</b>: Client-side validation using Regular Expressions for Name (/^[a-zA-Z\\s.'-]+$/), Email (RFC standard regex), mission directive dropdown, message character limits (10 to 500 chars), and Security Clearance Math Captchas. Inline DOM error messages update dynamically on blur and input events.", st['bullet']))
    story.append(Paragraph("3. <b>Exception Handling Suite (try...catch...finally)</b>: Safe JSON parsing, localStorage read/write error interception, graceful fallback recovery to default telemetry datasets, and an interactive diagnostic test harness demonstrating caught SyntaxError exceptions.", st['bullet']))
    story.append(Paragraph("4. <b>Built-in Objects</b>:", st['bullet']))
    story.append(Paragraph("    • <b>Date Object</b>: Powers the real-time telemetry HUD clock, UTC synchronization, and elapsed session uptime tracker (Date.now()).", st['bullet']))
    story.append(Paragraph("    • <b>Math Object</b>: Generates random Security Captchas (Math.random, Math.floor), random Transmission IDs (TX-XXXX), and rounds readiness analytics.", st['bullet']))
    story.append(Paragraph("    • <b>Array Methods</b>: Functional operations using .filter(), .map(), .reduce(), .find(), .forEach(), and .unshift().", st['bullet']))
    story.append(Paragraph("    • <b>String Utilities</b>: String padding (padStart), trimming (trim), case formatting (toUpperCase, toLowerCase), and slicing.", st['bullet']))
    story.append(Paragraph("5. <b>Event Handling Suite</b>: Demonstrates 7 distinct event types: submit (form handling), input (live counter & validation), blur (out-of-focus check), change (select choices), click (filter tabs, modal, theme switch), scroll (scroll-spy & progress bar), and keydown (Escape key accessibility).", st['bullet']))
    story.append(Paragraph("6. <b>Dynamic HTML (DHTML) & Theme Switching</b>: Dynamic CSS root variable mutation (style.setProperty), dynamic capabilities grid rendering based on category filter, modal drawer intel population, and toast notification HUD overlays.", st['bullet']))
    story.append(Paragraph("7. <b>JSON Operations & Storage Persistence</b>: Data serialization via JSON.stringify() with 2-space indentation, JSON.parse() telemetry deserialization, browser localStorage persistence, and downloadable .json file export blobs.", st['bullet']))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 6: RESPONSIVE DESIGN & CONTENT FEATURES
    # =========================================================================
    story.append(Paragraph("RESPONSIVE DESIGN", st['h1']))
    story.append(Paragraph(
        "Mission: You is engineered with a mobile-first responsive strategy to guarantee seamless readability and functionality across all display devices.",
        st['body']
    ))
    story.append(Paragraph("Responsive Breakpoints & Behaviors", st['h2']))
    story.append(Paragraph("• <b>Desktop View (>1000px)</b>: Expanded multi-column layout, side-by-side hero radar graphics, and horizontal top navigation.", st['bullet']))
    story.append(Paragraph("• <b>Tablet View (750px – 1000px)</b>: Hero section transforms into a centered single-column layout; card grids transition from 3 columns to 2 columns.", st['bullet']))
    story.append(Paragraph("• <b>Small Tablet / Mobile (<750px)</b>: Main navigation converts into a mobile menu toggle; contact form splits into single-column inputs.", st['bullet']))
    story.append(Paragraph("• <b>Compact Mobile (<520px)</b>: Single-column cards, full-width stacked buttons, enlarged touch targets, and compact font scale using clamp().", st['bullet']))

    story.append(Spacer(1, 10))
    story.append(Paragraph("CONTENT AND FEATURES", st['h1']))
    story.append(Paragraph("<b>Profile</b>: Introduces personal identity, engineering philosophy, subject details, and four core focus areas.", st['body']))
    story.append(Paragraph("<b>Capabilities</b>: Technical domain matrix filterable dynamically into Programming, Web Dev, AI/Data, Databases, Cloud, and Tools.", st['body']))
    story.append(Paragraph("<b>Missions</b>: Interactive project dossiers featuring status indicators, tech tags, and clickable intel modal windows.", st['body']))
    story.append(Paragraph("<b>Data Terminal</b>: Live JSON telemetry console with interactive storage parse/sync, export, reset, and exception test triggers.", st['body']))
    story.append(Paragraph("<b>Objectives</b>: Structured timeline detailing foundational goals (2026), system expansion (2027), industry deployment (2028), and long-term vision.", st['body']))
    story.append(Paragraph("<b>Contact</b>: Client-validated transmission form with priority toggles, character counter, math captcha, and toast notifications.", st['body']))
    story.append(PageBreak())

    # =========================================================================
    # SOURCE CODE SECTION: INDEX.HTML
    # =========================================================================
    story.append(Paragraph("INDEX.HTML – Source Code", st['h1']))
    html_chunks = chunk_file_lines("index.html", chunk_size=58)
    for label, code_text in html_chunks:
        story.append(Paragraph(label, st['code_label']))
        story.append(Preformatted(code_text, st['code_block']))
        story.append(Spacer(1, 4))
    story.append(PageBreak())

    # =========================================================================
    # SOURCE CODE SECTION: STYLE.CSS
    # =========================================================================
    story.append(Paragraph("STYLE.CSS – Source Code", st['h1']))
    css_chunks = chunk_file_lines("style.css", chunk_size=58)
    for label, code_text in css_chunks:
        story.append(Paragraph(label, st['code_label']))
        story.append(Preformatted(code_text, st['code_block']))
        story.append(Spacer(1, 4))
    story.append(PageBreak())

    # =========================================================================
    # SOURCE CODE SECTION: SCRIPT.JS
    # =========================================================================
    story.append(Paragraph("SCRIPT.JS – Source Code", st['h1']))
    js_chunks = chunk_file_lines("script.js", chunk_size=58)
    for label, code_text in js_chunks:
        story.append(Paragraph(label, st['code_label']))
        story.append(Preformatted(code_text, st['code_block']))
        story.append(Spacer(1, 4))
    story.append(PageBreak())

    # =========================================================================
    # OUTPUT / SCREENSHOTS SECTION
    # =========================================================================
    story.append(Paragraph("OUTPUT", st['h1']))
    story.append(Paragraph(
        "The following screenshots depict the live visual output and interactive interfaces of the Mission: You web application.",
        st['body']
    ))
    story.append(Spacer(1, 10))

    screenshot_files = [
        ("Hero & Landing Interface", "shot_hero.png"),
        ("Identity Database & Profile", "shot_profile.png"),
        ("Capabilities & Dynamic Filter Grid", "shot_capabilities.png"),
        ("Missions Project Archive", "shot_missions.png"),
        ("Data Terminal & JSON Vault Console", "shot_data_vault.png"),
        ("Objectives & Future Trajectory Timeline", "shot_objectives.png"),
        ("Contact & Transmission Terminal Form", "shot_contact.png")
    ]

    for title, filename in screenshot_files:
        if os.path.exists(filename):
            block = []
            block.append(Paragraph(f"<b>{title}</b>", st['h2']))
            block.append(Spacer(1, 6))
            # Width = 6.2 inches, height = 3.5 inches for crisp 16:9 ratio fit on A4
            img = Image(filename, width=6.2*inch, height=3.5*inch)
            block.append(img)
            block.append(Spacer(1, 15))
            story.append(KeepTogether(block))
            story.append(PageBreak())

    # =========================================================================
    # FINAL PAGE: PROJECT DETAILS
    # =========================================================================
    story.append(Paragraph("PROJECT DETAILS", st['h1']))
    story.append(Spacer(1, 15))

    proj_details = [
        [Paragraph("<b>Name:</b>", st['meta_label']), Paragraph("Jeevan Elanthiraiyan", st['meta_val'])],
        [Paragraph("<b>Register No.:</b>", st['meta_label']), Paragraph("310524104056", st['meta_val'])],
        [Paragraph("<b>Department:</b>", st['meta_label']), Paragraph("BE CSE", st['meta_val'])],
        [Paragraph("<b>Class / Year:</b>", st['meta_label']), Paragraph("CSE-A / III Year", st['meta_val'])],
        [Paragraph("<b>College:</b>", st['meta_label']), Paragraph("Dhanalakshmi Srinivasan College of Engineering and Technology, Mamallapuram", st['meta_val'])],
        [Paragraph("<b>Project Title:</b>", st['meta_label']), Paragraph("Mission: You – Interactive Cybernetic Portfolio & Web Technology Application (Assignment 2)", st['meta_val'])],
    ]

    proj_table = Table(proj_details, colWidths=[120, 360])
    proj_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 12),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(proj_table)

    # Build Document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"[SUCCESS] Document successfully created: {pdf_filename}")

if __name__ == "__main__":
    build_pdf()
