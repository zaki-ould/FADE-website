import { useState, useEffect } from 'react';
import Navbar from '../home/navbar';
import {
  Users,
  Shield,
  Search,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  User,
  BookOpen,
  Heart,
  Award,
  Globe,
  Target,
  X,
  Crown,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';

import federationImage from '../assets/download.jfif';
import federationImage2 from '../assets/download (1).jfif';
import federationImage3 from '../assets/download (2).jfif';
import federationImage4 from '../assets/download (3).jfif';
import federationImage5 from '../assets/download (4).jfif';
import federationImage6 from '../assets/download (5).jfif';
import federationImage7 from '../assets/download (6).jfif';

const bureauMembers = [
  {
    id: 1,
    photo: federationImage,
    nom: 'Djelloul',
    prenom: 'Brahim',
    nom_ar: 'جلول',
    prenom_ar: 'براهيم',
    position: 'Président de la fédération',
    department: 'Présidence',
  },
  {
    id: 2,
    photo: federationImage2,
    nom: 'Rahmouni',
    prenom: 'Madjid',
    nom_ar: 'رحماني',
    prenom_ar: 'ماجد',
    position: '2ème Vice président',
    department: 'Vice-Présidence',
  },
  {
    id: 3,
    photo: federationImage3,
    nom: 'Mahmoudi',
    prenom: 'Abdelkader',
    nom_ar: 'محمودي',
    prenom_ar: 'عبد القادر',
    position: '1er Vice président — Commission sport scolaire et universitaire',
    department: 'Commission Sport Scolaire',
  },
  {
    id: 4,
    photo: federationImage4,
    nom: 'Ouahab',
    prenom: 'Mohamed Kamel',
    nom_ar: 'وهاب',
    prenom_ar: 'محمد كمال',
    position: 'Président commission sport féminin',
    department: 'Commission Sport Féminin',
  },
  {
    id: 5,
    photo: federationImage5,
    nom: 'Moueden',
    prenom: 'Mohamed Amine',
    nom_ar: 'معودن',
    prenom_ar: 'محمد أمين',
    position: 'Président commission médicale',
    department: 'Commission Médicale',
  },
  {
    id: 6,
    photo: federationImage6,
    nom: 'Benhellal',
    prenom: 'Mosaab',
    nom_ar: 'بن حلال',
    prenom_ar: 'مصعب',
    position: 'Président commission communication',
    department: 'Commission Communication',
  },
  {
    id: 7,
    photo: federationImage7,
    nom: 'Zerdali',
    prenom: 'Samir',
    nom_ar: 'زردالي',
    prenom_ar: 'سمير',
    position: 'Président commission arbitrage',
    department: 'Commission Arbitrage',
  },
];

const commissionDescriptions = {
  Présidence: {
    description: 'Direction générale et représentation officielle de la fédération.',
    icon: <Crown className="w-5 h-5" />,
  },
  'Vice-Présidence': {
    description: 'Appui à la présidence et coordination des commissions.',
    icon: <Shield className="w-5 h-5" />,
  },
  'Commission Sport Scolaire': {
    description: 'Développement des échecs dans les établissements scolaires et universitaires.',
    icon: <BookOpen className="w-5 h-5" />,
  },
  'Commission Sport Féminin': {
    description: 'Promotion des échecs féminins et compétitions dédiées.',
    icon: <Heart className="w-5 h-5" />,
  },
  'Commission Médicale': {
    description: 'Suivi médical des athlètes et accompagnement des équipes nationales.',
    icon: <Award className="w-5 h-5" />,
  },
  'Commission Communication': {
    description: 'Stratégie de communication, relations presse et réseaux sociaux.',
    icon: <Globe className="w-5 h-5" />,
  },
  'Commission Arbitrage': {
    description: 'Formation, certification et nomination des arbitres.',
    icon: <Target className="w-5 h-5" />,
  },
};

const departments = [...new Set(bureauMembers.map((m) => m.department))];

export default function BureauMembersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(0);
  const membersPerPage = 6;

  useEffect(() => {
    setCurrentPage(0);
  }, [searchTerm, departmentFilter]);

  const filteredMembers = bureauMembers.filter((m) => {
    const haystack = `${m.prenom} ${m.nom} ${m.prenom_ar} ${m.nom_ar} ${m.position} ${m.department}`.toLowerCase();
    const matchSearch = !searchTerm || haystack.includes(searchTerm.toLowerCase());
    const matchDept = departmentFilter === 'all' || m.department === departmentFilter;
    return matchSearch && matchDept;
  });

  const totalPages = Math.ceil(filteredMembers.length / membersPerPage);
  const currentMembers = filteredMembers.slice(
    currentPage * membersPerPage,
    (currentPage + 1) * membersPerPage
  );

  const resetFilters = () => {
    setSearchTerm('');
    setDepartmentFilter('all');
  };

  const hasFilters = searchTerm || departmentFilter !== 'all';

  return (
    <div className="min-h-screen bg-gray-50 ">
      <Navbar />

      <div className="container mx-auto py-8 px-4 md:px-6 space-y-8 px-10">
        {/* Hero Header */}
        <header className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-14 px-8 text-center rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/3 translate-y-1/3" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
              <Shield className="w-4 h-4 text-blue-200" />
              <span className="text-blue-100">Bureau Exécutif</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Bureau Fédéral
            </h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Les membres du bureau exécutif de la Fédération Algérienne des Échecs
            </p>
          </div>
        </header>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, value: bureauMembers.length, label: 'Membres', color: 'text-blue-600' },
            { icon: Briefcase, value: departments.length, label: 'Commissions', color: 'text-indigo-600' },
            { icon: Crown, value: 1, label: 'Président', color: 'text-amber-600' },
            { icon: Shield, value: 2, label: 'Vice-présidents', color: 'text-emerald-600' },
          ].map((s, index) => (
            <div key={index} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{s.value}</div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md w-full">
              <input
                type="text"
                placeholder="Rechercher un membre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2.5 pl-10 border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder:text-gray-400 text-sm"
              />
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
            {hasFilters && (
              <button onClick={resetFilters} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors">
                <X className="w-3.5 h-3.5" /> Réinitialiser
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setDepartmentFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                departmentFilter === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
              }`}
            >
              Toutes
            </button>
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setDepartmentFilter(dept)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  departmentFilter === dept
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                }`}
              >
                {dept.replace('Commission ', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between">
          <p className="text-gray-500 text-sm">
            <span className="font-semibold text-gray-900">{filteredMembers.length}</span> membre{filteredMembers.length > 1 ? 's' : ''}
            {departmentFilter !== 'all' && <span> · {departmentFilter}</span>}
          </p>
          {totalPages > 1 && (
            <span className="text-xs text-gray-400">Page {currentPage + 1} / {totalPages}</span>
          )}
        </div>

        {/* Members Grid */}
        {filteredMembers.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
            <p className="text-4xl mb-4">♟</p>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun membre trouvé</h3>
            <p className="text-gray-500 mb-6">Aucun membre ne correspond à votre recherche.</p>
            <button onClick={resetFilters} className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors">
              Réinitialiser
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentMembers.map((member, i) => (
              <div
                key={member.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md hover:border-blue-200 transition-all duration-300 group"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Photo */}
                <div className="relative h-64 bg-gray-100">
                 <img
  src={member.photo}
  className="w-full h-full object-contain bg-gray-100"
/>

                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />

                  {/* Name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {member.prenom} {member.nom}
                    </h3>
                    <p className="text-gray-200 text-sm mt-0.5 font-medium" dir="rtl">
                      {member.nom_ar} {member.prenom_ar}
                    </p>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 space-y-3">
                  <p className="text-sm font-medium text-gray-900 leading-snug">{member.position}</p>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                    <Briefcase className="w-3 h-3" />
                    {member.department}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:text-gray-900 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                  currentPage === i
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage === totalPages - 1}
              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:text-gray-900 disabled:opacity-40 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Commissions Section */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Commissions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((dept) => {
              const info = commissionDescriptions[dept] || {
                description: 'Commission spécialisée de la FAE.',
                icon: <Target className="w-5 h-5" />,
              };
              const memberCount = bureauMembers.filter((m) => m.department === dept).length;

              return (
                <div key={dept} className="bg-gray-50 rounded-xl p-5 border border-gray-200 hover:border-blue-300 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
                      {info.icon}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">{dept.replace('Commission ', '')}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed mb-3">{info.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <User className="w-3 h-3" /> {memberCount} membre{memberCount > 1 ? 's' : ''}
                        </span>
                        {departmentFilter !== dept && (
                          <button
                            onClick={() => setDepartmentFilter(dept)}
                            className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
                          >
                            Voir →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white rounded-2xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/3 translate-y-1/3" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-blue-200" />
              </div>
              <h2 className="text-xl font-bold">Siège de la Fédération</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 text-blue-100 text-sm">
                <p>Maison des Fédérations Sportives</p>
                <p>Stade du 5 Juillet</p>
                <p>16000 Alger, Algérie</p>
              </div>
              <div className="space-y-3">
                <a href="mailto:contact@fae.dz" className="flex items-center gap-2 text-blue-200 hover:text-white text-sm transition-colors">
                  <Mail className="w-4 h-4" /> contact@fae.dz
                </a>
                <div className="flex items-center gap-2 text-blue-100 text-sm">
                  <Phone className="w-4 h-4 text-blue-200" /> +213 (0)21 23 45 67
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}