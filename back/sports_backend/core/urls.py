from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()
router.register(r'leagues', LeagueViewSet)
router.register(r'divisions', DivisionViewSet)
router.register(r'clubs', ClubViewSet)
router.register(r'players', PlayerViewSet)
router.register(r'tournaments', TournamentViewSet)
router.register(r'referees', RefereeViewSet)
router.register(r'national-teams', NationalTeamViewSet)
router.register(r'news', NewsViewSet)
router.register(r'puzzles', PuzzleViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
    path('api/home/', HomeAPIView.as_view()),
    path(
        'download-pdf/<path:file_path>/',
        DownloadPDFView.as_view(),
        name='download-pdf'
    ),


]
