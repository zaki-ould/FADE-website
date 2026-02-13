import federationImage from '../assets/images.jpeg';




const Hero = () => {
  return (
    <section className="bg-white  flex items-center mb-10 mt-10 mx-10">
      <div className="container mx-auto px-12 ">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="lg:w-1/2 w-full">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-gray-800">
              FÉDÉRATION ALGÉRIENNE DES ÉCHECS
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Promouvoir l'excellence du jeu d'échecs en Algérie à travers des compétitions, 
              des formations et le développement des jeunes talents.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#" 
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700  transition-colors"
              >
                Calendrier des Tournois
                
              </a>
              <a 
                href="#" 
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 transition-colors"
              >
                Devenir Membre
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="lg:w-1/2 w-full flex justify-center">
            <img 
              src={federationImage} 
              alt="Fédération Algérienne des Échecs" 
              className="max-w-full h-auto lg:max-w-md xl:max-w-lg 2xl:max-w-xl rounded-lg " 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;