from pathlib import Path
import textwrap


OUTPUT = Path(__file__).resolve().parents[1] / "public" / "materials"

MATERIALS = {
    "classes-1-10-mathematics-fractions.pdf": {
        "title": "Fractions: quick notes",
        "class": "CLASSES 1-10 | MATHEMATICS",
        "sections": [
            ("Key idea", "A fraction represents equal parts of a whole. In 3/8, 3 is the numerator and 8 is the denominator."),
            ("Equivalent fractions", "Fractions can look different and have the same value. For example, 1/2 = 2/4."),
            ("Adding like fractions", "When denominators match, add the numerators and keep the denominator: 3/8 + 2/8 = 5/8."),
            ("Try it", "Add 2/7 + 4/7. Answer: 6/7."),
            ("Practice", "1) Write an equivalent fraction for 2/3.  2) Add 1/5 + 3/5."),
        ],
    },
    "classes-1-10-science-force-motion.pdf": {
        "title": "Force and motion",
        "class": "CLASSES 1-10 | SCIENCE",
        "sections": [
            ("Force", "A force is a push or pull. It can change an object's motion, direction, or shape."),
            ("Speed", "Speed tells us how much distance is covered in a given time. Speed = distance / time."),
            ("Units", "Distance is commonly measured in metres and time in seconds. Speed is then measured in metres per second (m/s)."),
            ("Worked example", "A student travels 120 metres in 20 seconds. Speed = 120 / 20 = 6 m/s."),
            ("Practice", "How far does an object travel in 10 seconds at 4 m/s? Answer: 40 metres."),
        ],
    },
    "classes-11-12-science-newtons-law.pdf": {
        "title": "Newton's second law",
        "class": "CLASSES 11-12 | SCIENCE",
        "sections": [
            ("Law", "The net force on an object equals its mass multiplied by its acceleration."),
            ("Equation", "F = m x a. Force is measured in newtons (N), mass in kilograms (kg), and acceleration in m/s^2."),
            ("Worked example", "For a 2 kg object accelerating at 3 m/s^2, F = 2 x 3 = 6 N."),
            ("Remember", "Use the net force and keep units consistent before substituting values."),
            ("Practice", "Find the force on a 5 kg object accelerating at 2 m/s^2. Answer: 10 N."),
        ],
    },
    "classes-11-12-commerce-accounting-equation.pdf": {
        "title": "The accounting equation",
        "class": "CLASSES 11-12 | COMMERCE",
        "sections": [
            ("Core relationship", "Assets = Liabilities + Owner's capital. This relationship is the basis of double-entry accounting."),
            ("Assets", "Resources controlled by a business, such as cash, equipment, or inventory."),
            ("Liabilities and capital", "Liabilities are amounts owed to others. Capital is the owner's claim in the business."),
            ("Worked example", "If assets are Rs 70,000 and liabilities are Rs 20,000, owner's capital is Rs 50,000."),
            ("Practice", "Assets are Rs 90,000 and capital is Rs 55,000. Liabilities = Rs 35,000."),
        ],
    },
}


def pdf_escape(value: str) -> str:
    value = value.encode("ascii", "replace").decode("ascii")
    return value.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def make_pdf(title: str, class_label: str, sections: list[tuple[str, str]]) -> bytes:
    commands = ["0.09 0.20 0.36 rg"]

    def draw(text: str, x: int, y: int, size: int, font: str = "F1", color: str = "0.09 0.20 0.36") -> None:
        commands.append(f"{color} rg BT /{font} {size} Tf {x} {y} Td ({pdf_escape(text)}) Tj ET")

    draw("MJ CLASSES | SAMPLE REVISION SHEET", 52, 805, 9, "F2", "0.91 0.36 0.15")
    draw(title, 52, 758, 25, "F2")
    draw(class_label, 52, 730, 10, "F2", "0.08 0.46 0.67")
    commands.append("0.91 0.36 0.15 RG 52 711 m 543 711 l S")
    y = 680
    for heading, body in sections:
        draw(heading, 52, y, 13, "F2", "0.08 0.46 0.67")
        y -= 20
        for line in textwrap.wrap(body, width=83):
            draw(line, 52, y, 11, "F1", "0.16 0.20 0.27")
            y -= 16
        y -= 14
    draw("Independent demo material; not an official MJ Classes handout.", 52, 67, 9, "F1", "0.38 0.42 0.48")
    draw("Confirm current syllabus details with the institute.", 52, 52, 9, "F1", "0.38 0.42 0.48")
    stream = ("\n".join(commands) + "\n").encode("ascii")
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>",
        b"<< /Length " + str(len(stream)).encode("ascii") + b" >>\nstream\n" + stream + b"endstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    ]
    output = bytearray(b"%PDF-1.4\n% MJ Classes demo study sheet\n")
    offsets = [0]
    for index, obj in enumerate(objects, start=1):
        offsets.append(len(output))
        output.extend(f"{index} 0 obj\n".encode("ascii"))
        output.extend(obj)
        output.extend(b"\nendobj\n")
    xref = len(output)
    output.extend(f"xref\n0 {len(offsets)}\n0000000000 65535 f \n".encode("ascii"))
    for offset in offsets[1:]:
        output.extend(f"{offset:010d} 00000 n \n".encode("ascii"))
    output.extend(
        f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode("ascii")
    )
    return bytes(output)


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for filename, material in MATERIALS.items():
        target = OUTPUT / filename
        target.write_bytes(make_pdf(material["title"], material["class"], material["sections"]))
        print(f"Created {target.relative_to(OUTPUT.parent.parent)}")


if __name__ == "__main__":
    main()
