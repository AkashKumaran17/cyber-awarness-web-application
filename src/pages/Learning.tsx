import { useState } from 'react';
import { Play, BookOpen, ExternalLink } from 'lucide-react';
import { learningResources } from '../lib/data';

export function Learning() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(learningResources.map(r => r.category)))];

  const filteredResources = selectedCategory === 'All'
    ? learningResources
    : learningResources.filter(r => r.category === selectedCategory);

  const handleResourceClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <BookOpen className="h-16 w-16 text-cyan-400 glow" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">Learning Resources</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Curated collection of educational videos on ethical hacking, networking, and cybersecurity
          </p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/50 border-glow'
                    : 'bg-gray-800/50 text-gray-400 border border-cyan-500/30 hover:bg-cyan-500/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => {
            const youtubeUrl = `https://www.youtube.com/watch?v=${resource.youtubeId}`;

            return (
              <div
                key={resource.id}
                onClick={() => handleResourceClick(youtubeUrl)}
              className="bg-gray-900/50 border border-cyan-500/30 rounded-lg overflow-hidden hover:border-cyan-400 transition-all duration-300 cursor-pointer group border-glow transform hover:scale-[1.02]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={resource.thumbnailUrl}
                    alt={resource.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://img.youtube.com/vi/${resource.youtubeId}/maxresdefault.jpg`;
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="bg-red-600 rounded-full p-4 group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 text-white fill-white" />
                    </div>
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-1 bg-black/80 text-cyan-400 text-xs rounded-full border border-cyan-500/30">
                      {resource.category}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-cyan-400 mb-2 line-clamp-2 group-hover:text-cyan-300 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-3 mb-3">
                    {resource.description}
                  </p>
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-2 text-green-400 text-sm font-semibold hover:text-green-300 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Watch on YouTube</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <p>No resources found for this category.</p>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-6">
            <h2 className="text-xl font-bold text-cyan-400 mb-4">Learning Path</h2>
            <ol className="space-y-3">
              {[
                'Start with Cybersecurity Fundamentals',
                'Learn Network Security Basics',
                'Study Ethical Hacking Techniques',
                'Practice with Real-World Scenarios',
                'Stay Updated with Latest Threats'
              ].map((step, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-300 text-sm">
                  <span className="flex-shrink-0 w-6 h-6 bg-cyan-500/20 border border-cyan-500/30 rounded-full flex items-center justify-center text-cyan-400 text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-xl font-bold text-green-400 mb-4">Study Tips</h2>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Take notes while watching tutorials</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Practice hands-on in safe environments</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Join online communities and forums</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Set up a home lab for experimentation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Pursue certifications to validate skills</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
