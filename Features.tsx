
export default function Features() {
  const features = [
    {
      name: "Image",
      description: "Generate images with custom styles in the rich bloggers.",
      icon: "fas fa-image",
      color: "bg-gradient-to-r from-purple-500 to-pink-500",
      tag: "New"
    },
    {
      name: "Video",
      description: "Generate videos with unique, fine, flavored, unlike, and more.",
      icon: "fas fa-video",
      color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      tag: "New"
    },
    {
      name: "Realtime Enhancer",
      description: "Modern feedback tools for real-time enhancement.",
      icon: "fas fa-bolt",
      color: "bg-gradient-to-r from-yellow-500 to-orange-500",
      tag: null
    },
    {
      name: "Edit",
      description: "Add features change made or changed prior to the generation.",
      icon: "fas fa-edit",
      color: "bg-gradient-to-r from-green-500 to-teal-500",
      tag: "New"
    },
    {
      name: "Video Lip Sync",
      description: "Let you be my video to any audio with perfect sync.",
      icon: "fas fa-microphone",
      color: "bg-gradient-to-r from-red-500 to-pink-500",
      tag: null
    },
    {
      name: "Motion Transfer",
      description: "Interactive images and animals characters motion transfer.",
      icon: "fas fa-exchange-alt",
      color: "bg-gradient-to-r from-indigo-500 to-purple-500",
      tag: "New"
    },
    {
      name: "Train",
      description: "Train from animation your style, products, or branding.",
      icon: "fas fa-graduation-cap",
      color: "bg-gradient-to-r from-gray-500 to-blue-500",
      tag: "New"
    },
    {
      name: "Export",
      description: "Export your creations in multiple formats and resolutions.",
      icon: "fas fa-download",
      color: "bg-gradient-to-r from-teal-500 to-green-500",
      tag: null
    }
  ];

  return (
    <section className="py-12 px-4  bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div className="mb-3 sm:mb-0">
            <h2 className="text-xl font-bold text-[#1F1F1F] dark:text-white">Generate</h2>
          </div>
          
          <button className="flex items-center text-[#0078D4] dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors text-sm">
            <span className="mr-1">Show all</span>
            <i className="fas fa-chevron-down text-xs"></i>
          </button>
        </div>

        {/* Features grid - compact layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative bg-white dark:bg-gray-800 rounded-lg p-3 transition-all duration-200 hover:shadow-md h-28"
            >
              <div className="flex items-start h-full">
                {/* Icon container */}
                <div className={`p-2 rounded-lg ${feature.color} mr-3 flex-shrink-0`}>
                  <i className={`${feature.icon} text-white text-sm`}></i>
                </div>
                
                {/* Content area - spans across from icon */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-semibold text-[#1F1F1F] dark:text-white truncate">
                      {feature.name}
                    </h3>
                    {feature.tag && (
                      <span className="bg-[#0078D4] text-white text-xs font-bold px-1.5 py-0.5 rounded ml-2 whitespace-nowrap">
                        {feature.tag}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-xs text-[#5F5F5F] dark:text-gray-400 line-clamp-2 leading-tight mb-2">
                    {feature.description}
                  </p>
                </div>
              </div>
              
              {/* Open button - positioned at middle right */}
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-[#0078D4] dark:text-blue-400 bg-transparent hover:bg-blue-50 dark:hover:bg-gray-700 px-2 py-1 rounded transition-colors">
                Open
              </button>
            </div>
          ))}
        </div>

        {/* Mobile show all button */}
        <div className="mt-6 text-center md:hidden">
          <button className="flex items-center justify-center mx-auto text-[#0078D4] dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors text-sm">
            <span className="mr-1">Show all Features</span>
            <i className="fas fa-chevron-down text-xs"></i>
          </button>
        </div>
      </div>
    </section>
  );
}