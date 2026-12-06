from manim import *

config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.frame_rate = 30
config.background_color = "#0B1220"

ORANGE_ = "#F59E0B"
GRUEN_ = "#34D399"

class Zeitachse(Scene):
    def construct(self):
        achse = NumberLine(x_range=[0, 24, 6], length=7.4, include_numbers=False, color=GREY_B, stroke_width=4, tick_size=0.12)
        achse.shift(DOWN * 1.6)
        beschr = VGroup(*[Text(f"{h} h", font="Inter", weight=BOLD, color=GREY_B).scale(0.42).next_to(achse.n2p(h), DOWN, buff=0.25) for h in [0, 6, 12, 18, 24]])
        titel = Text("Wie lange dauert's?", font="Inter", weight=BOLD, color=WHITE).scale(0.75).move_to(UP * 2.6)

        y_e, y_n = 2.0, 0.95
        start_e, start_n = achse.n2p(0) + UP * y_e, achse.n2p(0) + UP * y_n
        echtzeit = Line(start_e, start_e + RIGHT * 0.04, stroke_width=34, color=GRUEN_)
        lab_e = Text("Echtzeit · 10 s", font="Inter", weight=BOLD, color=GRUEN_).scale(0.5).next_to(echtzeit, UP, buff=0.22).align_to(achse, LEFT)
        normal = Line(start_n, start_n + RIGHT * 0.001, stroke_width=34, color=ORANGE_)
        ziel = achse.n2p(24) + UP * y_n
        lab_n = Text("Normal · bis 1 Tag", font="Inter", weight=BOLD, color=ORANGE_).scale(0.5).next_to(start_n, UP, buff=0.22).align_to(achse, LEFT)

        self.add(achse, beschr, titel)
        self.play(GrowFromPoint(echtzeit, start_e), FadeIn(lab_e, shift=UP * 0.2), run_time=0.35)
        self.play(FadeIn(lab_n, shift=UP * 0.2), normal.animate.put_start_and_end_on(start_n, ziel), run_time=1.3, rate_func=rate_functions.ease_in_out_cubic)
        pfeil = DoubleArrow(start_e + DOWN * 0.35 + RIGHT * 0.1, ziel + UP * 0.35 + LEFT * 0.0, buff=0, color=WHITE, stroke_width=3, max_tip_length_to_length_ratio=0.04).set_opacity(0)
        self.wait(0.6)
