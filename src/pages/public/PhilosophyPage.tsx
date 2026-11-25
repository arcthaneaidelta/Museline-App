import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { ArrowRight, Sparkles, Heart, Sun, Feather } from 'lucide-react';

export const PhilosophyPage: React.FC = () => {
  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        {/* Editorial Header */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
            The Core Ethos
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#243B32] leading-tight">
            Restoring the balance of modern care.
          </h1>
          <p className="text-base sm:text-xl font-light text-[#747E68] max-w-2xl mx-auto leading-relaxed">
            Women give endlessly to families, careers, and communities. No Empty Cup exists to make sure your own reservoir is replenished first.
          </p>
        </div>

        {/* Featured Image */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="rounded-2xl overflow-hidden shadow-sm aspect-[16/9]">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1600&q=80"
              alt="Calm morning wellness"
              className="w-full h-full object-cover filter saturate-[0.92]"
            />
          </div>
        </div>

        {/* Editorial Essay / Principles */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-[#30332E]">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#243B32]">
              The Paradox of Modern Self-Care
            </h2>
            <p className="text-base leading-relaxed text-[#747E68]">
              In today's fast-moving world, wellness is too often packaged as another burdensome to-do list: another habit to track, an extra chore to squeeze between responsibilities, or a fleeting luxury reserved only for special occasions.
            </p>
            <p className="text-base leading-relaxed text-[#747E68]">
              We believe true wellbeing is not an afterthought or an emergency response to burnout. It is an ongoing, steady rhythm of somatic nourishment, nervous system down-regulation, and intentional pauses in peaceful spaces.
            </p>
          </div>

          <div className="p-8 bg-[#EFECE3]/70 rounded-2xl border border-[#EFECE3] space-y-4">
            <h3 className="font-serif text-xl font-normal text-[#243B32]">
              Three Guiding Foundations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              <div className="space-y-2">
                <Sun className="w-5 h-5 text-[#C8A995]" />
                <h4 className="font-serif text-lg font-medium text-[#243B32]">Respect for Pace</h4>
                <p className="text-xs text-[#747E68]">Rest cannot be hurried. Our practitioners curate time unhurriedly.</p>
              </div>
              <div className="space-y-2">
                <Heart className="w-5 h-5 text-[#C8A995]" />
                <h4 className="font-serif text-lg font-medium text-[#243B32]">Independent Craft</h4>
                <p className="text-xs text-[#747E68]">We champion independent practitioners with deep personal mastery.</p>
              </div>
              <div className="space-y-2">
                <Feather className="w-5 h-5 text-[#C8A995]" />
                <h4 className="font-serif text-lg font-medium text-[#243B32]">Radical Space</h4>
                <p className="text-xs text-[#747E68]">Creating physical and mental stillness without guilt or compromise.</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#243B32]">
              Why Independent Practitioners Matter
            </h2>
            <p className="text-base leading-relaxed text-[#747E68]">
              Unlike large commercial spa chains where appointments are transactional and rushed, independent practitioners pour their heart, clinical knowledge, and genuine empathy into every session. By providing a unified digital ecosystem for these professionals, No Empty Cup elevates independent care across the United Kingdom.
            </p>
          </div>

          {/* CTA Box */}
          <div className="pt-8 text-center">
            <Link
              to="/join"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              <span>Join No Empty Cup</span>
              <ArrowRight className="w-4 h-4 text-[#C8A995]" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
