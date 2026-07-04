import { personalInfo } from "@/data/portfolio";
import OrbitingCircles from "@/components/OrbitingCircles";

const skills = personalInfo.skills;

const rings = [
  { skillNames: skills.slice(0, 5),  radiusVar: "--orbit-1", duration: 15, reverse: false, iconSize: 22 },
  { skillNames: skills.slice(5, 10), radiusVar: "--orbit-2", duration: 25, reverse: true,  iconSize: 22 },
  { skillNames: skills.slice(10, 14), radiusVar: "--orbit-3", duration: 35, reverse: false, iconSize: 22 },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent font-mono text-sm mb-3">About Me</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-8">
          A bit about myself
        </h2>

        <div className="flex flex-col md:flex-row md:items-center md:gap-12">
          <div className="space-y-4 md:w-1/2">
            <p className="text-muted leading-relaxed">{personalInfo.about}</p>
            <p className="text-muted leading-relaxed">
              {personalInfo.aboutExtended}
            </p>
          </div>

          <div className="mt-12 md:mt-0 md:w-1/2 flex justify-center">
            <OrbitingCircles rings={rings} />
          </div>
        </div>
      </div>
    </section>
  );
}
