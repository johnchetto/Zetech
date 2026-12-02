"""
============================================================
 ZETECH — John Ndegwa Macharia · journey_summary.py
============================================================
 A small Python program that prints my journey at Zetech
 University, my four programming languages, and a thank-you
 note to my parents: Lucy Njeri & Joseph Macharia.

 Run it with:
     python3 journey_summary.py

 Author : John Ndegwa Macharia
 School : Zetech University
 Stack  : HTML · CSS · JavaScript · Python
============================================================
"""

from __future__ import annotations

import sys
import time
from dataclasses import dataclass, field
from typing import List


# ------------------------------------------------------------
# 1. ANSI COLOUR — with a safe fallback for Windows cmd
# ------------------------------------------------------------
class Colour:
    """Terminal colours. If the terminal can't handle them, they become empty strings."""

    _enabled = sys.stdout.isatty() and sys.platform != "win32"

    GOLD   = "\033[38;5;220m" if _enabled else ""
    NAVY   = "\033[38;5;68m"  if _enabled else ""
    WHITE  = "\033[97m"       if _enabled else ""
    DIM    = "\033[90m"       if _enabled else ""
    BOLD   = "\033[1m"        if _enabled else ""
    RESET  = "\033[0m"        if _enabled else ""


# ------------------------------------------------------------
# 2. DATA MODELS
# ------------------------------------------------------------
@dataclass
class Skill:
    name: str
    note: str
    level: int  # 0 – 100


@dataclass
class Milestone:
    when: str
    what: str
    story: str


@dataclass
class Student:
    full_name: str
    university: str
    mother: str
    father: str
    skills: List[Skill]         = field(default_factory=list)
    milestones: List[Milestone] = field(default_factory=list)


# ------------------------------------------------------------
# 3. THE DATA — my real journey
# ------------------------------------------------------------
JOHN = Student(
    full_name  = "John Ndegwa Macharia",
    university = "Zetech University",
    mother     = "Lucy Njeri",
    father     = "Joseph Macharia",
    skills = [
        Skill("HTML",       "The skeleton — where I began.",              92),
        Skill("CSS",        "The beauty — where content becomes art.",    88),
        Skill("JavaScript", "The motion — where pages come alive.",       82),
        Skill("Python",     "The logic — where problems get solved.",     80),
    ],
    milestones = [
        Milestone(
            "Day One",
            "The gate at Zetech",
            "I stood at the gate with a bag, a notebook and a chest full of "
            "butterflies. I did not know a single line of code. I promised "
            "myself I would not waste this chance."
        ),
        Milestone(
            "Year One",
            "HTML & CSS — giving shape to ideas",
            "My first page was ugly. But it was mine, and it loaded. I learned "
            "that structure comes first and beauty second."
        ),
        Milestone(
            "Year Two",
            "JavaScript — making things move",
            "The moment a button I built actually DID something, I was hooked. "
            "JavaScript taught me that logic is a kind of poetry."
        ),
        Milestone(
            "Year Three",
            "Python — learning to think clearly",
            "Python slowed me down in the best way. Break big problems into "
            "small, honest steps. That is how you build things that matter."
        ),
        Milestone(
            "Now",
            "Approaching graduation",
            "Portfolio ready, confidence earned, and a folder full of projects "
            "only I know the late nights behind."
        ),
    ],
)


# ------------------------------------------------------------
# 4. PRINTING HELPERS
# ------------------------------------------------------------
def typewriter(text: str, delay: float = 0.015, colour: str = "") -> None:
    """Print text character by character (a little terminal magic)."""
    end = Colour.RESET if colour else ""
    for ch in text:
        sys.stdout.write(colour + ch + end)
        sys.stdout.flush()
        time.sleep(delay)
    print()


def rule(char: str = "─", length: int = 62) -> None:
    print(Colour.DIM + (char * length) + Colour.RESET)


def heading(title: str) -> None:
    print()
    rule("═")
    print(f"{Colour.GOLD}{Colour.BOLD}  {title}{Colour.RESET}")
    rule("═")
    print()


def progress_bar(level: int, width: int = 30) -> str:
    """Return a neat text-based progress bar."""
    filled = int(width * level / 100)
    empty  = width - filled
    bar    = "█" * filled + "░" * empty
    return f"{Colour.GOLD}{bar}{Colour.RESET}  {level:>3}%"


# ------------------------------------------------------------
# 5. SECTIONS
# ------------------------------------------------------------
def print_banner(student: Student) -> None:
    print()
    print(f"{Colour.GOLD}{Colour.BOLD}")
    print("  ╔══════════════════════════════════════════════════════╗")
    print("  ║                                                      ║")
    print("  ║        Z E T E C H   U N I V E R S I T Y             ║")
    print("  ║                                                      ║")
    print("  ║        My Journey — Class of Graduation              ║")
    print("  ║                                                      ║")
    print("  ╚══════════════════════════════════════════════════════╝")
    print(Colour.RESET)

    print(f"{Colour.WHITE}  Student    : {Colour.BOLD}{student.full_name}{Colour.RESET}")
    print(f"{Colour.WHITE}  University : {student.university}")
    print(f"{Colour.WHITE}  Mother     : {student.mother}")
    print(f"{Colour.WHITE}  Father     : {student.father}")
    print()


def print_milestones(student: Student) -> None:
    heading("THE ROAD SO FAR")
    for i, m in enumerate(student.milestones, start=1):
        print(f"  {Colour.GOLD}◆ {Colour.BOLD}{m.when}{Colour.RESET}  —  {m.what}")
        # wrap long story text politely
        words = m.story.split()
        line  = "     "
        for word in words:
            if len(line) + len(word) > 70:
                print(Colour.DIM + line + Colour.RESET)
                line = "     "
            line += word + " "
        if line.strip():
            print(Colour.DIM + line + Colour.RESET)
        print()


def print_skills(student: Student) -> None:
    heading("THE FOUR LANGUAGES OF MY JOURNEY")
    for s in student.skills:
        print(f"  {Colour.BOLD}{s.name:<12}{Colour.RESET}"
              f" {progress_bar(s.level)}")
        print(f"     {Colour.DIM}{s.note}{Colour.RESET}")
        print()


def print_quote() -> None:
    heading("A THOUGHT I CARRY WITH ME")
    typewriter(
        "      “I came to Zetech with nothing but hope.\n"
        "       I leave with skills, discipline, and a story worth telling.”",
        delay=0.008,
        colour=Colour.GOLD,
    )
    print(f"\n  {Colour.DIM}— John Ndegwa Macharia{Colour.RESET}\n")


def print_letter_to_parents(student: Student) -> None:
    heading("A LETTER TO MY PARENTS")

    message = (
        f"\n  Dearest Mum ({student.mother}) and Dad ({student.father}),\n\n"
        "  There are moments when words feel too small.\n"
        "  This is one of them.\n\n"
        "  Every assignment I submitted, every line of HTML I typed,\n"
        "  every CSS rule I refined, every JavaScript bug I fixed,\n"
        "  every Python function I wrote — every one of those small\n"
        "  victories belonged to you.\n\n"
        "  You woke before the sun. You stretched what little we had\n"
        "  so that it covered what seemed impossible. You prayed for me\n"
        "  when I did not even know I needed prayer.\n\n"
        "  This certificate is not mine. It is ours.\n"
        "  When they call the name John Ndegwa Macharia, I want you to\n"
        "  hear: the son of Lucy Njeri and Joseph Macharia — and he\n"
        "  made it because they believed in him.\n\n"
        "  Thank you, Mum. Thank you, Dad. I love you.\n"
    )

    typewriter(message, delay=0.004, colour=Colour.WHITE)

    print(f"{Colour.GOLD}{Colour.BOLD}")
    print("        With all my love and endless gratitude,")
    print(f"                    — {student.full_name}")
    print(Colour.RESET)
    print()


# ------------------------------------------------------------
# 6. MAIN
# ------------------------------------------------------------
def main() -> None:
    print_banner(JOHN)
    time.sleep(0.3)

    print_milestones(JOHN)
    time.sleep(0.3)

    print_skills(JOHN)
    time.sleep(0.3)

    print_quote()
    time.sleep(0.3)

    print_letter_to_parents(JOHN)

    rule("═")
    print(f"{Colour.GOLD}  Zetech University · HTML · CSS · JavaScript · Python{Colour.RESET}")
    print(f"{Colour.DIM}  © {time.gmtime().tm_year} · Built with love, and a lot of late nights.{Colour.RESET}")
    rule("═")
    print()


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n  (stopped)  — karibu tena. 👋\n")