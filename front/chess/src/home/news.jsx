import React from "react";
import { ArrowRight, Calendar } from "lucide-react";
import news from '../assets/news.jpg'

export function NewsSection({ news }) {
  // If no news data is provided, use sample data
  if (!news || !news.length) {
    return null;
  }

  const featured = news[0];
  const others = news.slice(1);

  return (
    <section className="py-16 px-4 md:px-6 lg:px-8 bg-white mx-10">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-800">Dernières Actualités</h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Restez informé avec nos dernières nouvelles, annonces et analyses
            </p>
          </div>
          <button className="mt-4 md:mt-0 px-4 py-2 border border-gray-300 rounded-md flex items-center gap-2 hover:bg-gray-50 transition-colors">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured News */}
          <div className="lg:col-span-2 group">
            <div className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md">
              <div className="aspect-[16/9] relative">
                <img
                  src={featured.photo ? `http://127.0.0.1:8000${featured.photo}` : news}
                  alt={featured.title || featured.description?.substring(0, 50)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {featured.category && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                      {featured.category}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6">
                {featured.date && (
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>{featured.date}</span>
                  </div>
                )}
                <h3 className="font-bold text-2xl mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  <a href={featured.url || "#"}>{featured.title || "Latest news"}</a>
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{featured.description}</p>
                
              </div>
            </div>
          </div>

          {/* Other News */}
          <div className="lg:col-span-1 space-y-6">
            {others.map((item, index) => (
              <div key={item.id} className="group">
                <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors">
                  <div className="sm:w-1/3 aspect-[4/3] relative rounded-md overflow-hidden">
                    <img
                      src={item.photo ? `http://127.0.0.1:8000${item.photo}` : news}
                      alt={item.title || item.description?.substring(0, 50)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:w-2/3">
                    <div className="flex items-center justify-between mb-2">
                      {item.category && (
                        <span className="px-2 py-1 border border-gray-300 text-xs rounded-full text-gray-700">
                          {item.category}
                        </span>
                      )}
                      {item.date && (
                        <span className="text-xs text-gray-500">{item.date}</span>
                      )}
                    </div>
                    <h3 className="font-medium text-base mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      <a href={item.url || "#"}>{item.title || "Actualité"}</a>
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                  </div>
                </div>
                {index < others.length - 1 && <hr className="sm:hidden mt-6 border-gray-200" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}