from rest_framework import viewsets

from .models import *
from .serializers import *
from rest_framework.views import APIView
from rest_framework.response import Response
from django.http import FileResponse
from rest_framework.views import APIView
from rest_framework.response import Response
import os
# views.py
from rest_framework.decorators import action
from rest_framework.response import Response

class LeagueViewSet(viewsets.ModelViewSet):
    queryset = League.objects.all()
    serializer_class = LeagueSerializer
    
    @action(detail=True, methods=['get'])
    def clubs(self, request, pk=None):
        league = self.get_object()
        clubs = Club.objects.filter(league=league)
        serializer = ClubSerializer(clubs, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['get'])
    def players(self, request, pk=None):
        league = self.get_object()
        # Get all clubs in this league
        clubs = Club.objects.filter(league=league)
        # Get all players from these clubs
        players = Player.objects.filter(club__in=clubs)
        serializer = PlayerSerializer(players, many=True)
        return Response(serializer.data)




class DivisionViewSet(viewsets.ModelViewSet):
    queryset = Division.objects.all()
    serializer_class = DivisionSerializer


class ClubViewSet(viewsets.ModelViewSet):
    queryset = Club.objects.select_related('league', 'division')
    serializer_class = ClubSerializer


class PlayerViewSet(viewsets.ModelViewSet):
    queryset = Player.objects.select_related('club__league')
    serializer_class = PlayerSerializer


class TournamentViewSet(viewsets.ModelViewSet):
    queryset = Tournament.objects.all()
    serializer_class = TournamentSerializer


class RefereeViewSet(viewsets.ModelViewSet):
    queryset = Referee.objects.select_related('league').prefetch_related('tournaments')
    serializer_class = RefereeSerializer


class NationalTeamViewSet(viewsets.ModelViewSet):
    queryset = NationalTeam.objects.prefetch_related('players')
    serializer_class = NationalTeamSerializer


class NewsViewSet(viewsets.ModelViewSet):
    queryset = News.objects.all().order_by('-created_at')
    serializer_class = NewsSerializer

class PuzzleViewSet(viewsets.ModelViewSet):
    queryset = Puzzle.objects.all().order_by('-created_at')
    serializer_class = PuzzleSerializer

class HomeAPIView(APIView):
    def get(self, request):
        players = Player.objects.select_related('club')[:4]  # only few players
        news = News.objects.all().order_by('-created_at')[:4]  # latest 4 news
        tournaments = Tournament.objects.all().order_by('-date_debut')[:4]  # latest tournaments
        puzzle = Puzzle.objects.filter(is_daily=True).last()
        leagues = League.objects.all()[:6]  # show some leagues with logos

        data = {
            "players": PlayerSerializer(players, many=True).data,
            "news": NewsSerializer(news, many=True).data,
            "tournaments": TournamentSerializer(tournaments, many=True).data,
            "puzzle": PuzzleSerializer(puzzle).data if puzzle else None,
            "leagues": LeagueSerializer(leagues, many=True).data,

        }

        return Response(data)
class DownloadPDFView(APIView):
    """
    Endpoint to force PDF download with proper Content-Disposition header
    Use this if the simple download attribute doesn't work
    """
    def get(self, request, file_path):
        # Remove any unsafe path components
        safe_path = os.path.normpath(file_path).lstrip('/')
        
        # Construct full file path
        full_path = os.path.join(settings.MEDIA_ROOT, safe_path)
        
        # Check if file exists
        if not os.path.exists(full_path):
            return Response({"error": "File not found"}, status=404)
        
        # Get file name from path
        filename = os.path.basename(full_path)
        
        # Open file in binary mode
        file = open(full_path, 'rb')
        
        # Create response with proper headers for download
        response = FileResponse(file)
        response['Content-Type'] = 'application/pdf'
        response['Content-Disposition'] = f'attachment; filename="{filename}"'
        
        return response
    

